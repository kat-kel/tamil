import { useState } from 'react'
import { Deck, shuffled, type DeckCard } from '../components/Deck'
import { FlipCard } from '../components/FlipCard'
import { Gloss } from '../components/Gloss'
import {
  cardKey,
  lessons,
  patterns,
  unique,
  type Card,
  type Part,
  type Reply,
  type Section,
} from '../data/phrases'

const MIX_SIZE = 12

const Tamil = ({ children }: { children: string }) => (
  <span className="main" lang="ta-Latn">
    {children}
  </span>
)

function toDeck(cards: Card[], reversed: boolean): DeckCard[] {
  return cards.map((card) => {
    const en = <span className="main">{card.en}</span>
    const ta = <Tamil>{card.ta}</Tamil>
    const gloss = card.gloss && <Gloss {...card.gloss} />
    return {
      key: cardKey(card),
      front: reversed ? ta : en,
      back: (
        <>
          {reversed && en}
          {gloss ?? (!reversed && ta)}
          {card.note && <span className="note">{card.note}</span>}
        </>
      ),
    }
  })
}

function toReplyDeck(replies: Reply[]): DeckCard[] {
  return replies.map(({ ask, answers }) => ({
    key: ask.ta,
    front: <Tamil>{ask.ta}</Tamil>,
    back: (
      <>
        <span className="note">{ask.en}</span>
        {answers.map((answer) => (
          <span key={answer.ta} className="reply">
            <Tamil>{answer.ta}</Tamil>
            <span className="note">{answer.en}</span>
          </span>
        ))}
      </>
    ),
  }))
}

function Direction({ reversed, onToggle }: { reversed: boolean; onToggle: () => void }) {
  return (
    <div className="toolbar">
      <button type="button" onClick={onToggle}>
        {reversed ? 'Showing: Tamil → English' : 'Showing: English → Tamil'}
      </button>
    </div>
  )
}

function Tiles({ sections, numbered }: { sections: Section[]; numbered?: boolean }) {
  return (
    <ul className="tiles">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#/phrases/${s.id}`}>
            <span className="main">{numbered ? `${i + 1}. ${s.title}` : s.title}</span>
            <span className="muted">{s.pattern}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function PhrasesHome() {
  return (
    <>
      <h1>Phrases</h1>
      <p>
        Click a card to turn it over. A bar over a vowel (ā ē ī ō ū) means hold it longer. A dot
        under ḍ or ṭ means curl your tongue back; plain d and t touch the teeth.
      </p>
      <h2>Patterns</h2>
      <p className="muted">Whole sets side by side, to look something up.</p>
      <Tiles sections={patterns} />
      <h2>Lessons</h2>
      <p className="muted">In order. Each one builds on the lessons before it.</p>
      <Tiles sections={lessons} numbered />
      <h2>Mixed review</h2>
      <p className="muted">A random handful of cards from the lessons you have done.</p>
      <ul className="tiles">
        <li>
          <a href={`#/phrases/mix/${lessons.length}`}>
            <span className="main">Mix the lessons</span>
            <span className="muted">{MIX_SIZE} cards at a time</span>
          </a>
        </li>
      </ul>
    </>
  )
}

function LessonPart({ part, reversed }: { part: Part; reversed: boolean }) {
  const pattern = patterns.find((p) => p.id === part.seeAlso)
  const steps = toDeck(part.build, reversed)

  return (
    <section className="part">
      <h2>{part.title}</h2>
      <p>{part.rule}</p>
      {pattern && (
        <p>
          <a href={`#/phrases/${pattern.id}`}>See the whole pattern: {pattern.title}</a>
        </p>
      )}
      {(part.set || part.words) && <h3>New words</h3>}
      {part.set && <Deck cards={toDeck(part.set.cards, reversed)} table={part.set} />}
      {part.words && <Deck cards={toDeck(part.words, reversed)} />}
      <h3>Build it up</h3>
      <ol className="build">
        {steps.map((step, i) => (
          <li key={step.key}>
            <span className="muted">{part.build[i].change}</span>
            <FlipCard front={step.front} back={step.back} />
          </li>
        ))}
      </ol>
      <h3>Sentences</h3>
      <Deck cards={toDeck(part.cards, reversed)} />
    </section>
  )
}

export function PhraseSection({ section }: { section: Section }) {
  const [reversed, setReversed] = useState(false)
  const lesson = lessons.indexOf(section) + 1 // 0 for a pattern
  const siblings = lesson ? lessons : patterns
  const next = siblings[siblings.indexOf(section) + 1]

  return (
    <>
      <a href="#/phrases">← All sections</a>
      <h1>{lesson ? `${lesson}. ${section.title}` : section.title}</h1>
      {section.help && (
        <details>
          <summary>How it works</summary>
          {section.help.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </details>
      )}
      <Direction reversed={reversed} onToggle={() => setReversed(!reversed)} />
      {section.parts?.map((part) => (
        <LessonPart key={`${part.title}-${reversed}`} part={part} reversed={reversed} />
      ))}
      {section.sets?.map((set) => (
        <section key={set.title} className="part">
          <h2>{set.title}</h2>
          <p>{set.rule}</p>
          <Deck key={`${reversed}`} cards={toDeck(set.cards, reversed)} table={set} />
        </section>
      ))}
      {!section.parts && !section.sets && (
        <Deck
          key={`cards-${reversed}`}
          cards={toDeck(section.cards, reversed)}
          table={section.table}
        />
      )}
      {section.replies && (
        <>
          <h2>Your turn to answer</h2>
          <p className="muted">
            Someone asks you this. Reply out loud, then turn the card over to see natural answers.
          </p>
          <Deck cards={toReplyDeck(section.replies)} />
        </>
      )}
      {lesson > 1 && (
        <p className="next">
          <a href={`#/phrases/mix/${lesson}`}>Mix lessons 1–{lesson}</a>
        </p>
      )}
      {next && (
        <p className="next">
          <a href={`#/phrases/${next.id}`}>Next: {next.title} →</a>
        </p>
      )}
    </>
  )
}

const draw = (upTo: number) =>
  shuffled(unique(lessons.slice(0, upTo).flatMap((l) => l.cards))).slice(0, MIX_SIZE)

/** Cards drawn at random from lessons 1 to `upTo`. Nothing is scored or saved. */
export function MixedReview({ upTo }: { upTo: number }) {
  const [cards, setCards] = useState(() => draw(upTo))
  const [round, setRound] = useState(0)
  const [reversed, setReversed] = useState(false)

  return (
    <>
      <a href="#/phrases">← All sections</a>
      <h1>Mixed review</h1>
      <p>Choose the last lesson you have done.</p>
      <nav className="picker" aria-label="Last lesson to include">
        {lessons.map((l, i) => (
          <a
            key={l.id}
            href={`#/phrases/mix/${i + 1}`}
            aria-label={`Lesson ${i + 1}, ${l.title}`}
            aria-current={i + 1 === upTo ? 'page' : undefined}
          >
            {i + 1}
          </a>
        ))}
      </nav>
      <Direction reversed={reversed} onToggle={() => setReversed(!reversed)} />
      <Deck key={`${round}-${reversed}`} cards={toDeck(cards, reversed)} />
      <div className="toolbar next">
        <button
          type="button"
          onClick={() => {
            setCards(draw(upTo))
            setRound(round + 1)
            window.scrollTo(0, 0)
          }}
        >
          Deal {MIX_SIZE} more
        </button>
      </div>
    </>
  )
}
