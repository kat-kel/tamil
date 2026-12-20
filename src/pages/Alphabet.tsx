import { useState } from 'react'
import { Deck, type DeckCard } from '../components/Deck'
import { WordBuilder } from '../components/WordBuilder'
import { combinations, consonants, grantha, vowels, type Letter } from '../data/alphabet'

const sections = [
  { id: 'vowels', title: 'Vowels', sample: 'அ ஆ இ' },
  { id: 'consonants', title: 'Consonants', sample: 'க ங ச' },
  { id: 'combinations', title: 'Consonant + vowel', sample: 'கா கி கு' },
  { id: 'grantha', title: 'Borrowed letters', sample: 'ஜ ஸ ஹ' },
  { id: 'builder', title: 'Word builder', sample: 'அம்மா' },
] as const

export function AlphabetHome() {
  return (
    <>
      <h1>Alphabet</h1>
      <p>
        Pick a set of letters. Dots and lines under or over the romanised letters tell apart sounds
        that English spells the same way.
      </p>
      <ul className="tiles">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#/alphabet/${s.id}`}>
              <span className="main">{s.title}</span>
              <span className="muted" lang="ta">
                {s.sample}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

function toDeck(letters: Letter[], reversed: boolean): DeckCard[] {
  return letters.map((item) => {
    const letter = (
      <span className="letter" lang="ta">
        {item.letter}
      </span>
    )
    const sound = (
      <>
        <span className="main">{item.sound}</span>
        {item.hint && <span className="note">{item.hint}</span>}
      </>
    )
    return {
      key: `${reversed}-${item.letter}`,
      front: reversed ? sound : letter,
      back: reversed ? letter : sound,
    }
  })
}

export function AlphabetSection({ id }: { id: string }) {
  const [reversed, setReversed] = useState(false)
  const [base, setBase] = useState(consonants[0])
  const section = sections.find((s) => s.id === id)
  if (!section) return <AlphabetHome />
  if (section.id === 'builder') return <WordBuilder />

  const letters = {
    vowels,
    consonants,
    grantha,
    combinations: combinations(base),
  }[section.id]

  return (
    <>
      <a href="#/alphabet">← All letter sets</a>
      <h1>{section.title}</h1>
      <div className="toolbar">
        <button type="button" onClick={() => setReversed(!reversed)}>
          {reversed ? 'Showing: sound → letter' : 'Showing: letter → sound'}
        </button>
      </div>
      {section.id === 'combinations' && (
        <div className="picker" role="group" aria-label="Choose a consonant">
          {consonants.map((item) => (
            <button
              key={item.letter}
              type="button"
              lang="ta"
              aria-pressed={item === base}
              onClick={() => setBase(item)}
            >
              {item.letter}
            </button>
          ))}
        </div>
      )}
      <Deck key={`${section.id}-${base.letter}-${reversed}`} cards={toDeck(letters, reversed)} small />
    </>
  )
}
