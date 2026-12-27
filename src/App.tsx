import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { CardPage } from './components/FlipCard'
import { findLetter } from './data/alphabet'
import { phrases, buildingBlocks, hasScript, type Section } from './data/speaking'
import { Alphabet } from './pages/Alphabet'
import { besideOf, SpeakingSection, SpeakingHome } from './pages/Speaking'

const parts = (hash: string) => hash.replace(/^#\/?/, '').split('/')

/** The letter that is open over the matrix, if one is. */
function letterIn([side, page, letter]: string[]) {
  if (side !== 'alphabet' || page !== 'letter' || !letter) return undefined
  try {
    return findLetter(decodeURIComponent(letter))
  } catch {
    return undefined // A mistyped address.
  }
}

/** The matrix, with or without a letter open. Going between them shouldn't move the page. */
const isMatrix = ([side, page = '']: string[]) =>
  side === 'alphabet' && (page === '' || page === 'letter')

/** Hash routing, because GitHub Pages cannot serve deep links to a single-page app. */
function useRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = (e: HashChangeEvent) => {
      const { hash } = window.location
      // At once, so that a swipe's slide can show the page it goes to.
      flushSync(() => setHash(hash))
      if (!isMatrix(parts(hash)) || !isMatrix(parts(new URL(e.oldURL).hash))) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return parts(hash)
}

/**
 * The pages a swipe goes to, either side of this one. Speaking is on the left of Reading, as in the
 * menu. Each lesson or building block has the one before it on its left and the one after it on its
 * right, as its Next link goes, and the Speaking home page beyond the first and the last.
 */
function besidePage(alphabet: boolean, section?: Section): { left?: string; right?: string } {
  if (alphabet) return { left: '#/speaking' }
  if (!section) return { right: '#/alphabet' }
  const { previous, next } = besideOf(section)
  return {
    left: previous ? `#/speaking/${previous.id}` : '#/speaking',
    right: next ? `#/speaking/${next.id}` : '#/speaking',
  }
}

/** How far, in pixels, a finger goes across the page to swipe to the page beside it. */
const SWIPE = 60

/** Goes to another page, with the page sliding the way the finger went. */
function slideTo(page: string, way: 'left' | 'right') {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !document.startViewTransition) return window.location.assign(page)
  const html = document.documentElement
  html.dataset.swipe = way
  const slide = document.startViewTransition(
    () =>
      new Promise<void>((done) => {
        window.addEventListener('hashchange', () => done(), { once: true })
        window.location.assign(page)
      }),
  )
  slide.finished.finally(() => delete html.dataset.swipe)
}

/**
 * Swiping across a page goes to the page beside it, as a finger moves a page in a book: a finger
 * going left brings in the page on the right. Where there is no page that way, nothing happens. It
 * works anywhere on the page, cards too, as a swipe that goes across doesn't turn a card. What
 * slides across by itself has the swipe first, as on a phone: the matrix, and a letter open over
 * it. The listeners are passive, so scrolling never waits for them.
 */
function useSwipeBetweenPages({ left, right }: { left?: string; right?: string }) {
  useEffect(() => {
    let start: Touch | undefined
    const onStart = (e: TouchEvent) => {
      // Zoomed in, a finger moves around the page instead.
      const zoomed = (visualViewport?.scale ?? 1) > 1.01
      const taken = (e.target as Element).closest('#matrix, #letter-popup')
      start = e.touches.length === 1 && !zoomed && !taken ? e.touches[0] : undefined
    }
    const onEnd = (e: TouchEvent) => {
      if (!start) return
      const across = e.changedTouches[0].clientX - start.clientX
      const down = e.changedTouches[0].clientY - start.clientY
      start = undefined
      // Mostly across, so that scrolling down the page at a slant doesn't count.
      if (Math.abs(across) < SWIPE || Math.abs(across) < 2 * Math.abs(down)) return
      const to = across < 0 ? right : left
      if (to) slideTo(to, across < 0 ? 'left' : 'right')
    }
    const onCancel = () => (start = undefined)
    document.addEventListener('touchstart', onStart, { passive: true })
    document.addEventListener('touchend', onEnd, { passive: true })
    document.addEventListener('touchcancel', onCancel, { passive: true })
    return () => {
      document.removeEventListener('touchstart', onStart)
      document.removeEventListener('touchend', onEnd)
      document.removeEventListener('touchcancel', onCancel)
    }
  }, [left, right])
}

const navLink =
  'rounded-full px-3.5 py-1.5 no-underline aria-[current=page]:bg-accent aria-[current=page]:text-on-accent'

export function App() {
  const path = useRoute()
  const [side, id] = path
  // Kept here so the choices are still made after leaving a page and coming back.
  const [showLatin, setShowLatin] = useState(true)
  const [showScript, setShowScript] = useState(false)
  const [showHeat, setShowHeat] = useState(true)
  // The last letter opened, which stays lit in the matrix once its popup closes.
  const open = letterIn(path)
  const [last, setLast] = useState<string>()
  if (open && open.letter !== last) setLast(open.letter)
  const alphabet = side === 'alphabet'
  const section = [...phrases, ...buildingBlocks].find((s) => s.id === id)
  useSwipeBetweenPages(besidePage(alphabet, section))

  let page
  if (alphabet)
    page = (
      <Alphabet
        open={open}
        last={last}
        showLatin={showLatin}
        onShowLatin={setShowLatin}
        showHeat={showHeat}
        onShowHeat={setShowHeat}
      />
    )
  else if (section)
    page = (
      // The key starts each section afresh, with its cards on the front.
      <CardPage
        key={section.id}
        showScript={showScript}
        onShowScript={hasScript(section) ? setShowScript : undefined}
      >
        <SpeakingSection section={section} />
      </CardPage>
    )
  else page = <SpeakingHome />

  return (
    <>
      <header className="mx-auto flex max-w-208 flex-wrap items-center justify-between gap-2 border-b-4 border-accent p-4">
        <a className="text-xl font-bold no-underline" href="#/">
          Learn Tamil
        </a>
        <nav className="flex gap-2">
          <a className={navLink} href="#/speaking" aria-current={alphabet ? undefined : 'page'}>
            Speaking
          </a>
          <a className={navLink} href="#/alphabet" aria-current={alphabet ? 'page' : undefined}>
            Reading
          </a>
        </nav>
      </header>
      <main className="mx-auto max-w-208 p-4">{page}</main>
      <footer className="mx-auto flex max-w-208 flex-col gap-2 border-t border-line p-4 text-sm text-muted">
        <span>
          © 2026 Kelly Christensen. The code is under the{' '}
          <a href="https://github.com/kat-kel/tamil/blob/main/LICENSE">GNU GPL v3</a>. The sketch of
          the Kaveri river is from{' '}
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>.
        </span>
        <span>
          Built with open-source tools and AI-assisted coding. The Tamil-language content and
          teaching philosophy are human made and reviewed by native speakers.
        </span>
        <span className="self-center">Have fun learning!</span>
      </footer>
    </>
  )
}
