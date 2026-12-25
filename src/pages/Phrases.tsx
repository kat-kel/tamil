import { useState } from 'react'
import { Deck, shuffled, type DeckCard } from '../components/Deck'
import { FlipCard } from '../components/FlipCard'
import { Gloss } from '../components/Gloss'
import { Button, ButtonLink, CardGrid } from '../components/ui'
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
  <span className="font-semibold" lang="ta-Latn">
    {children}
  </span>
)

function toDeck(cards: Card[], reversed: boolean): DeckCard[] {
  return cards.map((card) => {
    const en = <span className="font-semibold">{card.en}</span>
    const ta = <Tamil>{card.ta}</Tamil>
    const gloss = card.gloss && <Gloss {...card.gloss} />
    return {
      key: cardKey(card),
      front: reversed ? ta : en,
      back: (
        <>
          {reversed && en}
          {gloss ?? (!reversed && ta)}
          {card.note && <span className="text-sm text-muted">{card.note}</span>}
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
        <span className="text-sm text-muted">{ask.en}</span>
        {answers.map((answer) => (
          <span key={answer.ta} className="flex flex-col items-center">
            <Tamil>{answer.ta}</Tamil>
            <span className="text-sm text-muted">{answer.en}</span>
          </span>
        ))}
      </>
    ),
  }))
}

function Direction({ reversed, onToggle }: { reversed: boolean; onToggle: () => void }) {
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      <Button onClick={onToggle}>
        {reversed ? 'Showing: Tamil → English' : 'Showing: English → Tamil'}
      </Button>
    </div>
  )
}

const tile =
  'flex h-full flex-col rounded-xl border border-line bg-surface p-4 text-ink no-underline hover:border-primary'

function Tiles({ sections, numbered }: { sections: Section[]; numbered?: boolean }) {
  return (
    <CardGrid as="ul" className="my-4">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a className={tile} href={`#/phrases/${s.id}`}>
            <span className="text-lg font-semibold">
              {numbered ? `${i + 1}. ${s.title}` : s.title}
            </span>
            <span className="text-sm text-muted">{s.pattern}</span>
          </a>
        </li>
      ))}
    </CardGrid>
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
      <p className="mt-0 text-sm text-muted">Whole sets side by side, to look something up.</p>
      <Tiles sections={patterns} />
      <h2>Lessons</h2>
      <p className="mt-0 text-sm text-muted">In order. Each one builds on the lessons before it.</p>
      <Tiles sections={lessons} numbered />
      <h2>Mixed review</h2>
      <p className="mt-0 text-sm text-muted">
        A random handful of cards from the lessons you have done.
      </p>
      <CardGrid as="ul" className="my-4">
        <li>
          <a className={tile} href={`#/phrases/mix/${lessons.length}`}>
            <span className="text-lg font-semibold">Mix the lessons</span>
            <span className="text-sm text-muted">{MIX_SIZE} cards at a time</span>
          </a>
        </li>
      </CardGrid>
    </>
  )
}

const subheading = 'mt-6 mb-2 text-base font-bold'

function LessonPart({ part, reversed }: { part: Part; reversed: boolean }) {
  const pattern = patterns.find((p) => p.id === part.seeAlso)
  const steps = toDeck(part.build, reversed)

  return (
    <section className="mt-8 border-t border-line">
      <h2 className="mt-5 text-xl">{part.title}</h2>
      <p>{part.rule}</p>
      {pattern && (
        <p>
          <a href={`#/phrases/${pattern.id}`}>See the whole pattern: {pattern.title}</a>
        </p>
      )}
      {(part.set || part.words) && <h3 className={subheading}>New words</h3>}
      {part.set && <Deck cards={toDeck(part.set.cards, reversed)} table={part.set} />}
      {part.words && (
        <div className={part.set ? 'mt-3' : undefined}>
          <Deck cards={toDeck(part.words, reversed)} />
        </div>
      )}
      <h3 className={subheading}>Build it up</h3>
      <ol className="m-0 grid max-w-lg list-decimal gap-3 pl-6">
        {steps.map((step, i) => (
          <li key={step.key}>
            <span className="text-sm text-muted">{part.build[i].change}</span>
            <FlipCard front={step.front} back={step.back} size="build" />
          </li>
        ))}
      </ol>
      <h3 className={subheading}>Sentences</h3>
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
        <section key={set.title} className="mt-8 border-t border-line">
          <h2 className="mt-5 text-xl">{set.title}</h2>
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
          <p className="mt-0 text-sm text-muted">
            Someone asks you this. Reply out loud, then turn the card over to see natural answers.
          </p>
          <Deck cards={toReplyDeck(section.replies)} />
        </>
      )}
      {lesson > 1 && (
        <p className="mt-8 text-right">
          <a href={`#/phrases/mix/${lesson}`}>Mix lessons 1–{lesson}</a>
        </p>
      )}
      {next && (
        <p className="mt-8 text-right">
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
      <nav className="mb-3 flex flex-wrap gap-2" aria-label="Last lesson to include">
        {lessons.map((l, i) => (
          <ButtonLink
            key={l.id}
            look="chip"
            className="no-underline"
            href={`#/phrases/mix/${i + 1}`}
            aria-label={`Lesson ${i + 1}, ${l.title}`}
            aria-current={i + 1 === upTo ? 'page' : undefined}
          >
            {i + 1}
          </ButtonLink>
        ))}
      </nav>
      <Direction reversed={reversed} onToggle={() => setReversed(!reversed)} />
      <Deck key={`${round}-${reversed}`} cards={toDeck(cards, reversed)} />
      <div className="mt-8 mb-3 flex flex-wrap gap-2">
        <Button
          onClick={() => {
            setCards(draw(upTo))
            setRound(round + 1)
            window.scrollTo(0, 0)
          }}
        >
          Deal {MIX_SIZE} more
        </Button>
      </div>
    </>
  )
}
