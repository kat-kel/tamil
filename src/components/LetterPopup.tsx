import { useEffect, useRef, type RefObject } from 'react'
import {
  letterLink,
  neighbour,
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
 * A swipe across goes to the next letter once it has gone this share of the way across the screen,
 * or if it is a flick, as fast as this in pixels a millisecond.
 */
const STEP = 0.25
const FLICK = 0.4

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * How far something moves when pulled past its end, as on a phone: less and less, the further the
 * finger goes, and never more than the length it is pulled against.
 */
const rubberBand = (pull: number, length: number) =>
  Math.sign(pull) * (1 - 1 / ((Math.abs(pull) * 0.55) / length + 1)) * length

/**
 * Where the popup fills the screen, a finger moves it about. Swiping down closes it. Swiping left or
 * right goes to the next letter along the row, as in a photo gallery: a swipe to the left brings in
 * the letter to its right. At either end of the row there is no letter to bring in, so the popup
 * holds back and shakes. Each follows the finger, and springs back if let go too soon. A swipe up,
 * or down partway down a long letter, scrolls it as usual.
 *
 * Swiping down moves the whole popup, and swiping across only the letter in it, so the map of the
 * columns stays where it is.
 */
function useSwipe(
  popup: RefObject<HTMLElement | null>,
  slide: RefObject<HTMLElement | null>,
  letter: string,
  onClose: () => void,
) {
  // Read when a finger lets go, so the listeners don't need adding again for every letter.
  const current = useRef(letter)
  current.current = letter
  // The letter that slid away, and which way the next one comes in from, once a swipe goes to it.
  const leaving = useRef<{ animation?: Animation; from: number }>(undefined)

  useEffect(() => {
    if (!leaving.current) return
    const { animation, from } = leaving.current
    leaving.current = undefined
    animation?.cancel()
    if (!still())
      slide.current!.animate(
        { translate: [`${from * 100}% 0`, '0 0'] },
        { duration: 200, easing: 'ease-out' },
      )
  }, [slide, letter])

  useEffect(() => {
    const box = popup.current!
    const card = slide.current!
    let start: Touch | undefined
    let fromTop = false
    let way: 'down' | 'across' | undefined
    let moved = 0
    let shown = 0
    // How fast the finger was going across, in pixels a millisecond, when it last moved.
    let speed = 0
    let last = { x: 0, time: 0 }

    const onStart = (e: TouchEvent) => {
      // A second finger clears the start, so the popup springs back when they let go.
      if (way) return void (start = undefined)
      // Zoomed in, a finger moves around the letter instead.
      const zoomed = (visualViewport?.scale ?? 1) > 1.01
      const ours = e.touches.length === 1 && !zoomed && matchMedia(compact).matches
      start = ours ? e.touches[0] : undefined
      fromTop = box.scrollTop <= 0
      speed = 0
      last = { x: start?.clientX ?? 0, time: e.timeStamp }
    }

    const onMove = (e: TouchEvent) => {
      if (!start) return
      const { clientX, clientY } = e.touches[0]
      const across = clientX - start.clientX
      const down = clientY - start.clientY
      if (!way) {
        if (Math.max(Math.abs(across), Math.abs(down)) < SWIPE) return
        if (Math.abs(across) > Math.abs(down)) way = 'across'
        else if (down > 0 && fromTop) way = 'down'
        // Scrolling is not ours, so leave the rest of this touch to the browser.
        else return void (start = undefined)
      }
      if (e.cancelable) e.preventDefault()
      if (way === 'down') {
        moved = shown = Math.max(down, 1)
        box.style.translate = `0 ${shown}px`
        return
      }
      if (e.timeStamp > last.time) speed = (clientX - last.x) / (e.timeStamp - last.time)
      last = { x: clientX, time: e.timeStamp }
      moved = across
      shown = nextTo(across) ? across : rubberBand(across, box.clientWidth)
      card.style.translate = `${shown}px 0`
    }

    /** The letter that a swipe this way brings in, if there is one. */
    const nextTo = (across: number) => neighbour(current.current, [across < 0 ? 1 : -1, 0])

    const springBack = (moving: HTMLElement, from: string) => {
      if (!still()) moving.animate({ translate: [from, '0 0'] }, 200)
    }

    const letGo = (e: TouchEvent) => {
      const done = start && e.type === 'touchend'
      box.style.translate = card.style.translate = ''
      if (way === 'down') {
        if (done && moved > CLOSE) onClose()
        else springBack(box, `0 ${shown}px`)
      } else if (way === 'across') {
        const far =
          Math.abs(moved) > box.clientWidth * STEP ||
          (Math.abs(speed) > FLICK && Math.sign(speed) === Math.sign(moved))
        const next = nextTo(moved)
        const step = moved < 0 ? 1 : -1
        if (done && far && next) {
          // The letter slides off the way the finger went, and the next one comes in behind it.
          const animation = still()
            ? undefined
            : card.animate(
                { translate: [`${shown}px 0`, `${-step * 100}% 0`] },
                { duration: 150, easing: 'ease-in', fill: 'forwards' },
              )
          leaving.current = { animation, from: step }
          // Unless the popup was closed, or another letter opened, while it slid.
          const from = current.current
          const go = () => {
            if (box.isConnected && current.current === from)
              window.location.replace(letterLink(next.letter))
          }
          if (animation) animation.finished.then(go, go)
          else go()
        } else if (done && far && !still()) {
          // The end of the row: a shake, as a phone gives a wrong passcode.
          card.animate(
            { translate: [`${shown}px 0`, '-12px 0', '10px 0', '-6px 0', '3px 0', '0 0'] },
            { duration: 400, easing: 'ease-out' },
          )
        } else springBack(card, `${shown}px 0`)
      }
      start = undefined
      way = undefined
      moved = shown = 0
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
  }, [popup, slide, onClose])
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
    <div className="sticky bottom-0 z-1 -mx-4 mt-auto hidden border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] compact:block">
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

/**
 * One letter of the matrix. On a small screen it fills the screen. On a larger one it sits beside the
 * matrix, which still works, so picking another letter shows that one instead.
 */
export function LetterPopup({ letter, onClose }: { letter: Parts; onClose: () => void }) {
  const popup = useRef<HTMLElement>(null)
  const slide = useRef<HTMLDivElement>(null)
  useSwipe(popup, slide, letter.letter, onClose)

  useEffect(() => {
    popup.current!.scrollTop = 0
    popup.current!.focus({ preventScroll: true })
  }, [letter.letter])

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
      className="overflow-y-auto rounded-xl border border-line bg-surface px-4 pb-4 focus:outline-none compact:visible compact:fixed compact:inset-0 compact:z-4 compact:flex compact:flex-col compact:overscroll-none compact:rounded-none compact:border-0 compact:px-4 compact:pt-4 compact:pb-0 roomy:sticky roomy:top-[calc(var(--spacing-title)+--spacing(4))] roomy:max-h-[calc(100vh-var(--spacing-title)-2rem)] roomy:w-68 roomy:flex-none wide:-mr-72"
      role="dialog"
      aria-labelledby="letter-title"
      tabIndex={-1}
    >
      {/* What a swipe across slides away. */}
      <div ref={slide} className="compact:pb-4">
        <div className="sticky top-0 z-1 flex items-center justify-between bg-surface compact:static">
          <h2 id="letter-title" className="m-0 flex flex-wrap items-center gap-x-4 compact:pr-12">
            <span className="text-5xl leading-normal font-normal compact:text-letter" lang="ta">
              {letter.form ? <TamilLetter form={letter.form} /> : letter.letter}
            </span>
            <span className="text-3xl text-primary compact:text-5xl" lang="ta-Latn">
              {letter.sound}
            </span>
          </h2>
          <button
            type="button"
            className="-mr-3 h-11 w-11 self-start text-xl compact:fixed compact:top-3 compact:right-3 compact:m-0 compact:rounded-full compact:bg-back"
            aria-label="Close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <About letter={letter} />
      </div>
      <ColumnMap letter={letter} />
    </aside>
  )
}
