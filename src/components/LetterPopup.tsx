import { useEffect, useRef } from 'react'
import { letterLink, PULLI, signs, vowels, type Form, type Letter, type Parts } from '../data/alphabet'
import { exampleOf, helpWith } from '../data/help'
import { lettersOf, sounds } from '../data/translit'
import { fused, TamilLetter } from './TamilLetter'

/**
 * A vowel sign or dot by itself, with a circle where its root goes. It is kept apart from the
 * English around it, or else browsers draw a second circle.
 */
const Sign = ({ sign }: { sign: string }) => (
  <span className="lone-sign" lang="ta">
    {'◌' + sign}
  </span>
)

/** How to say the root and the vowel, for those that have a hint. */
function Hints({ of }: { of: { sound: string; hint?: string }[] }) {
  const known = of.filter(({ hint }) => hint)
  if (!known.length) return null
  return (
    <dl className="hints">
      {known.map(({ sound, hint }) => (
        <div key={sound}>
          <dt lang="ta-Latn">{sound}</dt>
          <dd>{hint}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A root with a vowel, said as one sound, and how that changes with its place in a word. */
function Together({ root, vowel }: { root: Letter; vowel: Letter }) {
  const { hint, start, inside } = helpWith(root.letter)
  const sound = root.sound.slice(0, -1)
  const whole = (others: string[]) => (
    <strong lang="ta-Latn">{others.map((other) => other + vowel.sound).join(' or ')}</strong>
  )
  return (
    <>
      <p>
        Say <strong lang="ta-Latn">{sound}</strong> and{' '}
        <strong lang="ta-Latn">{vowel.sound}</strong> together, as one sound.
      </p>
      <Hints of={[{ sound, hint }, { sound: vowel.sound, hint: helpWith(vowel.letter).hint }]} />
      {start && <p>At the start of a word, it usually sounds like {whole(start)}.</p>}
      {inside && <p>Inside a word, it can also sound like {whole(inside)}.</p>}
    </>
  )
}

/** The root and the sign, as they are written. This is about spelling, not sound. */
function Written({ form, vowel }: { form: Form; vowel?: Letter }) {
  const plain = <span lang="ta">{form.base}</span>
  if (!form.sign) return <p>{plain} by itself. The a is built in, so it needs no sign.</p>
  return (
    <p className="written">
      <a href={letterLink(form.base)}>{plain}</a> +{' '}
      {vowel ? (
        <>
          <a href={letterLink(vowel.letter)}>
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
  const { hint } = helpWith(letter.letter)
  // The signs are in the same order as the vowels. ஃ, the last, has none.
  const [sign] = signs[vowels.findIndex((v) => v.letter === letter.letter)] ?? []
  return (
    <>
      {hint && <p className="hint">{hint}</p>}
      {sign !== undefined && (
        <p>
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

/** How to say a letter, a word that has it, and how it is written. */
function About({ letter }: { letter: Parts }) {
  const { root, vowel, form } = letter
  const example = exampleOf(letter.letter)
  return (
    <>
      {!root && <VowelHelp letter={letter} />}
      {root && vowel && <Together root={root} vowel={vowel} />}
      {root && form?.sign === PULLI && (
        <>
          <p>
            This is only the <strong lang="ta-Latn">{letter.sound}</strong>, with no vowel after it.
            It is always said with a vowel next to it.
          </p>
          <Hints of={[{ sound: letter.sound, hint: helpWith(root.letter).hint }]} />
        </>
      )}

      {example && (
        <>
          <h3>Example</h3>
          <p className="example">
            <span lang="ta">{example.word}</span>
            <strong lang="ta-Latn">
              {sounds(lettersOf(example.word) ?? [])
                .map(({ said }) => said)
                .join('')}
            </strong>
            <span>{example.english}</span>
          </p>
        </>
      )}

      {form && (
        <>
          <h3>Written with</h3>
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
      className="letter-popup"
      role="dialog"
      aria-labelledby="letter-title"
      tabIndex={-1}
    >
      <div className="popup-top">
        <h2 id="letter-title" className="about-letter">
          <span lang="ta">{letter.form ? <TamilLetter form={letter.form} /> : letter.letter}</span>
          <span lang="ta-Latn">{letter.sound}</span>
        </h2>
        <button type="button" aria-label="Close" onClick={onClose}>
          ✕
        </button>
      </div>
      <About letter={letter} />
    </aside>
  )
}
