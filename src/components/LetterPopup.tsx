import { useEffect, useRef } from 'react'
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

/**
 * One letter of the matrix. On a small screen it fills the screen. On a larger one it sits beside the
 * matrix, which still works, so picking another letter shows that one instead.
 */
export function LetterPopup({ letter, onClose }: { letter: Parts; onClose: () => void }) {
  const popup = useRef<HTMLElement>(null)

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
      className="overflow-y-auto rounded-xl border border-line bg-surface px-4 pb-4 focus:outline-none compact:visible compact:fixed compact:inset-0 compact:z-4 compact:overscroll-contain compact:rounded-none compact:border-0 compact:p-4 roomy:sticky roomy:top-4 roomy:max-h-[calc(100vh-2rem)] roomy:w-68 roomy:flex-none wide:-mr-72"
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
