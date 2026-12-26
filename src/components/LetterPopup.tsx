import { useEffect, useRef, type RefObject } from 'react'
import { letterLink, signs, vowels, type Form, type Letter, type Parts } from '../data/alphabet'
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
 * if let go too soon. A swipe that starts partway down a long letter scrolls it as usual.
 */
function useSwipeDown(popup: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    const box = popup.current!
    let start: Touch | undefined
    let pulled = 0

    const onStart = (e: TouchEvent) => {
      // Zoomed in, a finger moves around the letter instead.
      const zoomed = (visualViewport?.scale ?? 1) > 1.01
      const canPull =
        e.touches.length === 1 && !zoomed && box.scrollTop <= 0 && matchMedia(compact).matches
      start = canPull ? e.touches[0] : undefined
    }
    const onMove = (e: TouchEvent) => {
      if (!start) return
      const across = Math.abs(e.touches[0].clientX - start.clientX)
      const down = e.touches[0].clientY - start.clientY
      if (!pulled) {
        if (Math.max(across, Math.abs(down)) < SWIPE) return
        // Up or sideways is not ours, so leave the rest of this touch to the browser.
        if (down <= across) return void (start = undefined)
      }
      if (e.cancelable) e.preventDefault()
      pulled = Math.max(down, 1)
      box.style.translate = `0 ${pulled}px`
    }
    const letGo = (e: TouchEvent) => {
      // A second finger clears the start, so the popup springs back.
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

/**
 * One letter of the matrix. On a small screen it fills the screen. On a larger one it sits beside the
 * matrix, which still works, so picking another letter shows that one instead.
 */
export function LetterPopup({ letter, onClose }: { letter: Parts; onClose: () => void }) {
  const popup = useRef<HTMLElement>(null)
  useSwipeDown(popup, onClose)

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
      className="overflow-y-auto rounded-xl border border-line bg-surface px-4 pb-4 focus:outline-none compact:visible compact:fixed compact:inset-0 compact:z-4 compact:overscroll-none compact:rounded-none compact:border-0 compact:p-4 roomy:sticky roomy:top-[calc(var(--spacing-title)+--spacing(4))] roomy:max-h-[calc(100vh-var(--spacing-title)-2rem)] roomy:w-68 roomy:flex-none wide:-mr-72"
      role="dialog"
      aria-labelledby="letter-title"
      tabIndex={-1}
    >
      <div className="sticky top-0 z-1 flex items-center justify-between bg-surface compact:static">
        <h2 id="letter-title" className="m-0 flex flex-wrap items-center gap-x-4 compact:pr-12">
          <span className="text-5xl leading-normal font-normal compact:text-8xl" lang="ta">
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
    </aside>
  )
}
