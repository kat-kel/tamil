import { Fragment, type ReactNode } from 'react'
import { Deck, type DeckCard } from '../components/Deck'
import { FlipCard, useShowScript } from '../components/FlipCard'
import { Gloss, Word } from '../components/Gloss'
import { CardGrid, RiverBanner, StickyTitle } from '../components/ui'
import {
  cardKey,
  phrases,
  buildingBlocks,
  type Card,
  type Part,
  type Reply,
  type Section,
  type Table,
} from '../data/speaking'

const Tamil = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold" lang="ta-Latn">
    {children}
  </span>
)

const Note = ({ children }: { children?: string }) =>
  children && <span className="text-sm text-muted">{children}</span>

/** The Tamil, with its script above each word if that is shown and the card has it. */
function TamilSide({ card, header }: { card: Card; header?: string }) {
  const script = useShowScript() ? card.script : undefined
  return (
    <>
      {script || card.gloss ? (
        <Gloss ta={card.ta} {...card.gloss} script={script} header={header} />
      ) : (
        <Tamil>
          {card.ta.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <Word word={word} header={header} />
            </Fragment>
          ))}
        </Tamil>
      )}
      <Note>{card.taNote}</Note>
    </>
  )
}

/**
 * English on the front, and Tamil on the back. With `columns`, each Tamil word has the part that
 * isn't in its column's title coloured.
 */
function toDeck(cards: Card[], columns?: Table['columns']): DeckCard[] {
  return cards.map((card, i) => ({
    key: cardKey(card),
    front: (
      <>
        <span className="font-semibold">{card.en}</span>
        <Note>{card.enNote}</Note>
      </>
    ),
    back: <TamilSide card={card} header={columns?.[i % columns.length].title} />,
  }))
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

const tile =
  'flex h-full flex-col rounded-xl border border-line bg-surface p-4 text-ink no-underline hover:border-primary'

function Tiles({ sections, numbered }: { sections: Section[]; numbered?: boolean }) {
  return (
    <CardGrid as="ul" className="my-4">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a className={tile} href={`#/speaking/${s.id}`}>
            <span className="text-lg font-semibold">
              {numbered ? `${i + 1}. ${s.title}` : s.title}
            </span>
            <span className="text-sm text-muted">{s.subtitle}</span>
          </a>
        </li>
      ))}
    </CardGrid>
  )
}

export function SpeakingHome() {
  return (
    <>
      {/* Each title stays at the top while its tiles are on screen, and the next pushes it away. */}
      <section className="relative">
        <RiverBanner />
        <StickyTitle>Building Blocks</StickyTitle>
        <Tiles sections={buildingBlocks} />
      </section>
      <section>
        <StickyTitle>Phrases</StickyTitle>
        <Tiles sections={phrases} numbered />
      </section>
    </>
  )
}

const subheading = 'mt-6 mb-2 text-base font-bold'

function LessonPart({ part }: { part: Part }) {
  const block = buildingBlocks.find((p) => p.id === part.seeAlso)
  const steps = toDeck(part.build)

  return (
    <section className="mt-8 border-t border-line">
      <h2 className="mt-5 text-xl">{part.title}</h2>
      <p>{part.rule}</p>
      {block && (
        <p>
          <a href={`#/speaking/${block.id}`}>See the whole pattern: {block.title}</a>
        </p>
      )}
      {(part.set || part.words) && <h3 className={subheading}>New words</h3>}
      {part.set && <Deck cards={toDeck(part.set.cards)} table={part.set} />}
      {part.words && (
        <div className={part.set ? 'mt-3' : undefined}>
          <Deck cards={toDeck(part.words)} />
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
      <Deck cards={toDeck(part.cards)} wide />
    </section>
  )
}

/** The lessons, or the building blocks, either side of one, in their order. */
export function besideOf(section: Section) {
  const siblings = phrases.includes(section) ? phrases : buildingBlocks
  const at = siblings.indexOf(section)
  return { previous: at > 0 ? siblings[at - 1] : undefined, next: siblings[at + 1] }
}

export function SpeakingSection({ section }: { section: Section }) {
  const lesson = phrases.indexOf(section) + 1 // 0 for a building block
  const { next } = besideOf(section)

  return (
    <>
      <a href="#/speaking">← Speaking</a>
      {/* The columns of its tables stay at the top instead. */}
      <h1>{lesson ? `${lesson}. ${section.title}` : section.title}</h1>
      {section.parts?.map((part) => (
        <LessonPart key={part.title} part={part} />
      ))}
      {section.sets?.map((set) => (
        <section key={set.title} className="mt-8 border-t border-line">
          <h2 className="mt-5 text-xl">{set.title}</h2>
          <p>{set.rule}</p>
          <Deck cards={toDeck(set.cards, set.columns)} table={set} />
        </section>
      ))}
      {section.table && (
        <Deck cards={toDeck(section.table.cards, section.table.columns)} table={section.table} />
      )}
      {section.notes && (
        <div className="mt-6 flex flex-col gap-2 text-sm text-muted">
          {section.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      )}
      {section.replies && (
        <>
          <h2>Your turn to answer</h2>
          <p className="mt-0 text-sm text-muted">
            Someone asks you this. Reply out loud, then turn the card over to see natural answers.
          </p>
          {/* These have Tamil on both sides, so turning them all to one language makes no sense. */}
          <Deck cards={toReplyDeck(section.replies)} apart />
        </>
      )}
      {next && (
        <p className="mt-8 text-right">
          <a href={`#/speaking/${next.id}`}>Next: {next.title} →</a>
        </p>
      )}
    </>
  )
}
