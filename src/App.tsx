import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { CardPage } from './components/FlipCard'
import { findLetter } from './data/alphabet'
import { phrases, buildingBlocks } from './data/speaking'
import { Alphabet } from './pages/Alphabet'
import { SpeakingSection, SpeakingHome } from './pages/Speaking'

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

/** Speaking on the left and Reading on the right, as in the menu. */
const sides = ['#/speaking', '#/alphabet']

/** How far, in pixels, a finger goes across the page to swipe to the other side. */
const SWIPE = 60

/** Goes to a side of the site, with the page sliding the way the finger went. */
function slideTo(side: string, way: 'left' | 'right') {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !document.startViewTransition) return window.location.assign(side)
  const html = document.documentElement
  html.dataset.swipe = way
  const slide = document.startViewTransition(
    () =>
      new Promise<void>((done) => {
        window.addEventListener('hashchange', () => done(), { once: true })
        window.location.assign(side)
      }),
  )
  slide.finished.finally(() => delete html.dataset.swipe)
}

/**
 * Swiping left or right across a page goes to the other side of the site: a swipe to the left goes
 * from Speaking to Reading, and one to the right comes back. It goes from anywhere in Speaking to
 * the alphabet, and from the alphabet to the Speaking home page. A swipe that starts on a card or
 * the matrix is theirs, and so is one in a letter, which has swipes of its own. The listeners are
 * passive, so scrolling never waits for them.
 */
function useSwipeBetweenSides(side: number) {
  useEffect(() => {
    let start: Touch | undefined
    const onStart = (e: TouchEvent) => {
      // Zoomed in, a finger moves around the page instead.
      const zoomed = (visualViewport?.scale ?? 1) > 1.01
      const taken = (e.target as Element).closest('[data-card], #matrix, #letter-popup')
      start = e.touches.length === 1 && !zoomed && !taken ? e.touches[0] : undefined
    }
    const onEnd = (e: TouchEvent) => {
      if (!start) return
      const across = e.changedTouches[0].clientX - start.clientX
      const down = e.changedTouches[0].clientY - start.clientY
      start = undefined
      // Mostly across, so that scrolling down the page at a slant doesn't count.
      if (Math.abs(across) < SWIPE || Math.abs(across) < 2 * Math.abs(down)) return
      const to = sides[side + (across < 0 ? 1 : -1)]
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
  }, [side])
}

const navLink =
  'rounded-full px-3.5 py-1.5 no-underline aria-[current=page]:bg-accent aria-[current=page]:text-on-accent'

export function App() {
  const path = useRoute()
  const [side, id] = path
  // Kept here so the choices are still made after leaving the alphabet and coming back.
  const [showLatin, setShowLatin] = useState(true)
  const [showHeat, setShowHeat] = useState(true)
  // The last letter opened, which stays lit in the matrix once its popup closes.
  const open = letterIn(path)
  const [last, setLast] = useState<string>()
  if (open && open.letter !== last) setLast(open.letter)
  const alphabet = side === 'alphabet'
  useSwipeBetweenSides(alphabet ? 1 : 0)
  const section = [...phrases, ...buildingBlocks].find((s) => s.id === id)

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
      <CardPage key={section.id}>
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
    </>
  )
}
