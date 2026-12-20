import { useEffect, useRef, useState } from 'react'
import { TamilLetter } from '../components/TamilLetter'
import { AYTHAM, family, roots, vowels, type Form } from '../data/alphabet'
import {
  addRoot,
  addSpace,
  addVowel,
  agrees,
  alternatives,
  atWordStart,
  blank,
  canAddSpace,
  canRemove,
  current,
  goTo,
  hold,
  leadingMarks,
  remove,
  setSign,
  type Reading,
} from '../data/reading'
import { sounds, SPACE, spelled } from '../data/translit'

const standalone = vowels.filter((v) => v.letter !== AYTHAM)

/** A mark by itself, with a circle where its root goes. */
const alone = (mark: string) => '◌' + mark

/** Copy a printed word shape by shape, from left to right, to find out how it is said. */
export function ReadWord() {
  const [reading, setReading] = useState<Reading>(blank)
  // Vowels show by themselves at the start of a word. Inside one they are rare, so they wait.
  const [vowelsOpen, setVowelsOpen] = useState(false)
  const currentTile = useRef<HTMLButtonElement>(null)

  const { letters, at, held } = reading
  useEffect(() => {
    currentTile.current?.scrollIntoView({ block: 'nearest' })
  }, [letters, at, held])

  function change(next: Reading) {
    setReading(next)
    setVowelsOpen(false)
  }

  const heard = sounds(letters)
  const spoken = heard.map((s) => s.said).join('')
  const now = current(reading)
  const root = roots.find((r) => r.letter === now?.letter)
  const start = atWordStart(reading)
  const showVowels = !held && (start || vowelsOpen)
  const others = alternatives(reading)

  let prompt = 'This letter takes no marks. Carry on.'
  if (held) prompt = `${alone(held)} is said after the letter on its right. Tap that letter.`
  else if (start) prompt = 'It could be one of these vowels'
  else if (vowelsOpen) prompt = 'A vowel inside a word is rare'
  else if (root) prompt = 'Any mark or dot? Tap the match'

  const waiting = held && (
    <button
      key="held"
      ref={currentTile}
      type="button"
      className="lit waiting"
      onClick={() => change(hold(reading, held))}
    >
      <span lang="ta">{alone(held)}</span>
      <span className="latin">?</span>
    </button>
  )

  const tiles = letters.map((letter, i) => {
    const here = i === at && !held
    const { said } = heard[i]
    const changed = letter.letter !== SPACE && said !== spelled(letter)
    return (
      <button
        key={i}
        ref={here ? currentTile : undefined}
        type="button"
        className={here ? 'lit' : undefined}
        aria-pressed={here}
        aria-label={letter.letter === SPACE ? 'Space' : undefined}
        onClick={() => change(goTo(reading, i))}
      >
        <span lang="ta">{letter.letter === SPACE ? '␣' : letter.letter + letter.sign}</span>
        <span className={changed ? 'latin changed' : 'latin'} lang="ta-Latn">
          {said}
        </span>
      </button>
    )
  })

  function formKey(form: Form) {
    const here = form.sign === now?.sign
    const classes = [here && 'lit', !agrees(now?.sign ?? '', form.sign) && 'unlikely']
    return (
      <button
        key={form.letter}
        type="button"
        lang="ta"
        className={classes.filter(Boolean).join(' ') || undefined}
        aria-pressed={here}
        onClick={() => change(setSign(reading, form.sign))}
      >
        <TamilLetter form={form} />
      </button>
    )
  }

  const forms = root ? family(root) : []

  return (
    <div className="word-reader">
      <a href="#/alphabet">← Alphabet</a>
      <div className="title-row">
        <h1>Read a word</h1>
        <button
          type="button"
          className="start-over"
          disabled={!letters.length && !held}
          onClick={() => change(blank)}
        >
          Start over
        </button>
      </div>

      <div className="result">
        <div
          className={spoken.length > 16 ? 'spoken long' : 'spoken'}
          lang="ta-Latn"
          aria-live="polite"
        >
          {spoken}
        </div>
        <div className="word">
          {!letters.length && !held && (
            <span className="muted">
              Copy the word you see from left to right. Tap each shape as you see it, and how to say it
              appears above.
            </span>
          )}
          {tiles.slice(0, at + 1)}
          {waiting}
          {tiles.slice(at + 1)}
        </div>
        <p className="why" role="status">
          {!held && heard[at]?.why}
        </p>
      </div>

      {/* A word's first letter has nothing to look similar to yet, so the question goes here. */}
      {start && !held ? (
        <div className="first-shape">
          <p>
            {letters.length
              ? 'What’s the first shape of this word?'
              : 'What’s the first shape you see?'}
          </p>
          <p className="muted">Vowels look different at the start of a word.</p>
        </div>
      ) : (
        <div className="lookalikes">
          <span className="muted">Looks similar:</span>
          {others.map(({ text, reading: other }) => (
            <button key={text} type="button" lang="ta" onClick={() => change(other)}>
              {text}
            </button>
          ))}
          {!others.length && <span className="muted">none</span>}
        </div>
      )}

      <div className="slot">
        <p className="muted">{prompt}</p>
        {showVowels && (
          <div className="keys six">
            {standalone.map(({ letter }) => (
              <button
                key={letter}
                type="button"
                lang="ta"
                onClick={() => change(addVowel(reading, letter))}
              >
                {letter}
              </button>
            ))}
          </div>
        )}
        {!held && !showVowels && root && (
          <>
            <div className="keys forms">{forms.slice(0, 7).map(formKey)}</div>
            <div className="keys forms wide">{forms.slice(7).map(formKey)}</div>
          </>
        )}
      </div>

      <div>
        <p className="muted">
          {start && !held ? 'Or one of these other letters' : 'Next shape you see'}
        </p>
        <div className="keys">
          {roots.map(({ letter }) => (
            <button
              key={letter}
              type="button"
              lang="ta"
              onClick={() => change(addRoot(reading, letter))}
            >
              {letter}
            </button>
          ))}
          <button
            type="button"
            lang="ta"
            disabled={!!held}
            onClick={() => change(addVowel(reading, AYTHAM))}
          >
            {AYTHAM}
          </button>
          <button
            type="button"
            lang="ta"
            className={vowelsOpen ? 'vowels lit' : 'vowels'}
            aria-label="Show the vowels"
            aria-pressed={vowelsOpen}
            disabled={!!held || start}
            onClick={() => setVowelsOpen(!vowelsOpen)}
          >
            அ ஆ இ…
          </button>
          {leadingMarks.map((mark) => (
            <button
              key={mark}
              type="button"
              lang="ta"
              className={held === mark ? 'mark lit' : 'mark'}
              aria-pressed={held === mark}
              onClick={() => change(hold(reading, mark))}
            >
              {alone(mark)}
            </button>
          ))}
        </div>
      </div>

      <div className="keys two">
        <button
          type="button"
          disabled={!canAddSpace(reading)}
          onClick={() => change(addSpace(reading))}
        >
          Space
        </button>
        <button
          type="button"
          disabled={!canRemove(reading)}
          onClick={() => change(remove(reading))}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
