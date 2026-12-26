import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import {
  findLetter,
  letterLink,
  rows,
  columns,
  PULLI,
  signs,
  vowels,
  type Form,
  type Letter,
  type Parts,
} from '../data/alphabet'
import { examplesOf, type Example } from '../data/examples'
import { oneIn, tierOf } from '../data/frequency'
import { fused, TamilLetter } from './TamilLetter'
import { roughly } from './ui'

/**
 * A vowel sign or dot by itself, with a circle where its root goes. It is kept apart from the
 * English around it, or else browsers draw a second circle.
 */
const Sign = ({ sign }: { sign: string }) => (
  <span className="inline-block" lang="ta">
    {'◌' + sign}
  </span>
)

const para = 'my-2.5'
const heading = 'mt-4 mb-0 text-base font-bold'

/** The root and the sign, as they are written. This is about spelling, not sound. */
function Written({ form, vowel }: { form: Form; vowel?: Letter }) {
  const plain = <span lang="ta">{form.base}</span>
  if (!form.sign)
    return <p className="m-0">{plain} by itself. The a is built in, so it needs no sign.</p>
  return (
    <p className="m-0 **:[[lang=ta]]:text-3xl">
      <a className="no-underline" href={letterLink(form.base)}>
        {plain}
      </a>{' '}
      +{' '}
      {vowel ? (
        <>
          <a className="no-underline" href={letterLink(vowel.letter)}>
            {fused(form) ? <span lang="ta">{vowel.letter}</span> : <Sign sign={form.sign} />}
          </a>
          {fused(form) ? (
            ', joined in a new shape'
          ) : (
            <>
              , the sign for <span lang="ta">{vowel.letter}</span>
            </>
          )}
        </>
      ) : (
        <>
          <Sign sign={form.sign} />, the dot (puḷḷi) that removes the vowel
        </>
      )}
    </p>
  )
}

function VowelHelp({ letter }: { letter: Letter }) {
  // The signs are in the same order as the vowels. ஃ, the last, has none.
  const [sign] = signs[vowels.findIndex((v) => v.letter === letter.letter)] ?? []
  return (
    <>
      {sign !== undefined && (
        <p className={para}>
          This is the shape at the start of a word. After a root, it{' '}
          {sign ? (
            <>
              is written <Sign sign={sign} />
            </>
          ) : (
            'needs no sign'
          )}
          .
        </p>
      )}
    </>
  )
}

/** A word, how to say it, and what it means. A root with the dot also says how the word uses it. */
function Word({ word, said, english, use }: Example) {
  return (
    <div className="mt-1">
      {use && <p className="m-0 text-sm text-muted first-letter:uppercase">{use}</p>}
      <p className="m-0 flex flex-wrap items-baseline gap-x-4">
        <span className="text-3xl" lang="ta">
          {word}
        </span>
        <strong lang="ta-Latn">{said}</strong>
        <span>{english}</span>
      </p>
    </div>
  )
}

/** How often the letter is written, words that have it, and how it is written. */
function About({ letter }: { letter: Parts }) {
  const { root, vowel, form } = letter
  const examples = examplesOf(letter.letter)
  return (
    <>
      <p className={`${para} text-sm text-muted first-letter:uppercase`}>
        {tierOf(letter.letter)}: 1 in every {roughly(oneIn(letter.letter))} words.
      </p>
      {!root && <VowelHelp letter={letter} />}

      {examples.length > 0 && (
        <>
          <h3 className={heading}>{examples.length > 1 ? 'Examples' : 'Example'}</h3>
          {examples.map((example) => (
            <Word key={example.word} {...example} />
          ))}
        </>
      )}

      {form && (
        <>
          <h3 className={heading}>Written with</h3>
          <Written form={form} vowel={vowel} />
        </>
      )}
    </>
  )
}

/** The same screens as `compact` in the styles, where the popup covers the matrix. */
export const compact = '(max-width: 47.99rem), (max-height: 30rem)'

/** How far a finger moves, in pixels, before it is a swipe and not a tap, and before it closes. */
const SWIPE = 8
const CLOSE = 100

/**
 * Swiping down closes the popup where it fills the screen. It follows the finger, and springs back
 * if let go too soon. A swipe that starts partway down a long letter scrolls it as usual, and one
 * across is the browser's own, from one letter to the next.
 */
function useSwipeDown(popup: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    const box = popup.current!
    let start: Touch | undefined
    let fromTop = false
    let pulled = 0

    const onStart = (e: TouchEvent) => {
      // A second finger clears the start, so the popup springs back when they let go.
      if (pulled) return void (start = undefined)
      // Zoomed in, a finger moves around the letter instead.
      const zoomed = (visualViewport?.scale ?? 1) > 1.01
      const ours = e.touches.length === 1 && !zoomed && matchMedia(compact).matches
      start = ours ? e.touches[0] : undefined
      // Each letter scrolls by itself.
      const page = (e.target as Element).closest('[data-page]')
      fromTop = (page?.scrollTop ?? 0) <= 0
    }
    const onMove = (e: TouchEvent) => {
      if (!start) return
      const across = Math.abs(e.touches[0].clientX - start.clientX)
      const down = e.touches[0].clientY - start.clientY
      if (!pulled) {
        if (Math.max(across, Math.abs(down)) < SWIPE) return
        // Up, sideways or down a scrolled letter is not ours, so leave the rest to the browser.
        if (down <= across || !fromTop) return void (start = undefined)
      }
      if (e.cancelable) e.preventDefault()
      pulled = Math.max(down, 1)
      box.style.translate = `0 ${pulled}px`
    }
    const letGo = (e: TouchEvent) => {
      if (start && pulled > CLOSE && e.type === 'touchend') onClose()
      else if (pulled) {
        box.style.translate = ''
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!still) box.animate({ translate: [`0 ${pulled}px`, '0 0'] }, 200)
      }
      start = undefined
      pulled = 0
    }

    box.addEventListener('touchstart', onStart, { passive: true })
    // React's own onTouchMove can't stop the browser from scrolling as well.
    box.addEventListener('touchmove', onMove, { passive: false })
    box.addEventListener('touchend', letGo)
    box.addEventListener('touchcancel', letGo)
    return () => {
      box.removeEventListener('touchstart', onStart)
      box.removeEventListener('touchmove', onMove)
      box.removeEventListener('touchend', letGo)
      box.removeEventListener('touchcancel', letGo)
    }
  }, [popup, onClose])
}

/** The letters a swipe across goes through: the row of the matrix that the letter is in. */
function rowOf(letter: Parts): Parts[] {
  const has = (row: Letter[]) => row.some((l) => l.letter === letter.letter)
  const row = rows.find(has) ?? (has(columns) ? columns : undefined)
  // The āytham is in no row, so it is by itself.
  return row ? row.map((l) => findLetter(l.letter)!) : [letter]
}

/**
 * The columns of the matrix, small: the dot, then the vowels. The one the letter is in is lit, as
 * in the matrix, to show where a swipe across has got to. It is only a map: some of it is too
 * narrow to tap.
 */
function ColumnMap({ letter }: { letter: Parts }) {
  const marks = [`◌${PULLI}`, ...columns.map((vowel) => vowel.letter)]
  // The column the letter is in. A root with the dot has no vowel, and the āytham is in no column.
  const vowel = letter.vowel ? columns.indexOf(letter.vowel) : -1
  const at = letter.form?.sign === PULLI ? 0 : vowel >= 0 ? vowel + 1 : undefined
  return (
    <div className="hidden flex-none border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] compact:block">
      {at !== undefined && (
        <p className="sr-only">
          {at ? `Vowel ${at} of ${columns.length}` : 'With the dot, before the vowels'}
        </p>
      )}
      <div className="flex" aria-hidden>
        {marks.map((mark, i) => (
          <span
            key={mark}
            className="flex h-11 flex-auto items-center justify-center text-sm data-here:bg-accent data-here:text-on-accent max-xs:text-xs"
            data-here={i === at || undefined}
            lang="ta"
          >
            {mark}
          </span>
        ))}
      </div>
    </div>
  )
}

/** One letter, with its close button only if it is the one open. */
function Page({ letter, here, onClose }: { letter: Parts; here: boolean; onClose: () => void }) {
  return (
    <div
      data-page
      // The letters either side are only there to swipe to.
      inert={!here}
      className={`${here ? '' : 'hidden'} compact:block compact:w-full compact:flex-none compact:snap-center compact:snap-always compact:overflow-y-auto compact:overscroll-y-contain compact:p-4`}
    >
      <div className="sticky top-0 z-1 flex items-center justify-between bg-surface compact:static">
        <h2
          id={here ? 'letter-title' : undefined}
          className="m-0 flex flex-wrap items-center gap-x-4 compact:pr-12"
        >
          <span className="text-5xl leading-normal font-normal compact:text-letter" lang="ta">
            {letter.form ? <TamilLetter form={letter.form} /> : letter.letter}
          </span>
          <span className="text-3xl text-primary compact:text-5xl" lang="ta-Latn">
            {letter.sound}
          </span>
        </h2>
        {/* On a small screen it stays put while the letters slide under it. */}
        {here && (
          <button
            type="button"
            className="-mr-3 h-11 w-11 self-start text-xl compact:fixed compact:top-3 compact:right-3 compact:z-1 compact:m-0 compact:rounded-full compact:bg-back"
            aria-label="Close"
            onClick={onClose}
          >
            ✕
          </button>
        )}
      </div>
      <About letter={letter} />
    </div>
  )
}

/**
 * One letter of the matrix. On a small screen it fills the screen, and the rest of its row is lined
 * up either side of it, to swipe through as the browser scrolls: it follows the finger, keeps going
 * after a flick, and stops at each letter. At either end of the row it bounces, as a phone does at
 * the end of anything. On a larger screen it sits beside the matrix, which still works, so picking
 * another letter shows that one instead.
 */
export function LetterPopup({ letter, onClose }: { letter: Parts; onClose: () => void }) {
  const popup = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useSwipeDown(popup, onClose)
  const row = rowOf(letter)
  const at = row.findIndex((l) => l.letter === letter.letter)

  // A letter opened from elsewhere is brought into view at once. One swiped to is already there.
  useLayoutEffect(() => {
    const box = track.current!
    if (Math.round(box.scrollLeft / box.clientWidth) !== at) box.scrollLeft = at * box.clientWidth
    // Beside the matrix, the popup itself scrolls, back to the top for each letter.
    popup.current!.scrollTop = 0
    popup.current!.focus({ preventScroll: true })
  }, [letter.letter, at])

  // The letter more than halfway in is the open one, so the map and the address follow the finger.
  function onScroll() {
    const box = track.current!
    const shown = row[Math.round(box.scrollLeft / box.clientWidth)]
    if (shown && shown.letter !== letter.letter) window.location.replace(letterLink(shown.letter))
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <aside
      ref={popup}
      id="letter-popup"
      className="overflow-y-auto rounded-xl border border-line bg-surface px-4 pb-4 focus:outline-none compact:visible compact:fixed compact:inset-0 compact:z-4 compact:flex compact:flex-col compact:overflow-hidden compact:rounded-none compact:border-0 compact:p-0 roomy:sticky roomy:top-[calc(var(--spacing-title)+--spacing(4))] roomy:max-h-[calc(100vh-var(--spacing-title)-2rem)] roomy:w-68 roomy:flex-none wide:-mr-72"
      role="dialog"
      aria-labelledby="letter-title"
      tabIndex={-1}
    >
      <div
        ref={track}
        className="compact:flex compact:min-h-0 compact:flex-1 compact:snap-x compact:snap-mandatory compact:[scrollbar-width:none] compact:overflow-x-auto compact:overscroll-x-contain"
        onScroll={onScroll}
      >
        {row.map((l) => (
          <Page key={l.letter} letter={l} here={l.letter === letter.letter} onClose={onClose} />
        ))}
      </div>
      <ColumnMap letter={letter} />
    </aside>
  )
}
