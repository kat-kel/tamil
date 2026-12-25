import { Fragment, useState, type ReactNode } from 'react'
import type { Table } from '../data/phrases'
import { FlipCard } from './FlipCard'
import { Button, CardGrid } from './ui'

export type DeckCard = {
  key: string
  front: ReactNode
  back: ReactNode
}

export function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

type Props = {
  cards: DeckCard[]
  /** Arranges the cards in a table until they are shuffled. */
  table?: Table
}

/** A grid of flip cards. Nothing is scored or saved. */
export function Deck({ cards, table }: Props) {
  const [order, setOrder] = useState<string[] | null>(null)
  // Changing the round remounts every card, which turns them all face up again.
  const [round, setRound] = useState(0)

  const visible = order
    ? order.flatMap((key) => cards.find((card) => card.key === key) ?? [])
    : cards

  const grouped = table?.rows.some((row) => row.group)

  const flipCard = (card: DeckCard) => (
    <FlipCard
      key={`${round}-${card.key}`}
      front={card.front}
      back={card.back}
      size={table && !order ? 'table' : 'card'}
    />
  )

  return (
    <>
      {cards.length > 3 && (
        <div className="mb-3 flex flex-wrap gap-2">
          <Button
            onClick={() => {
              setOrder(shuffled(cards.map((card) => card.key)))
              setRound(round + 1)
            }}
          >
            Shuffle
          </Button>
          <Button
            onClick={() => {
              setOrder(null)
              setRound(round + 1)
            }}
          >
            Reset
          </Button>
        </div>
      )}
      {table && !order ? (
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `${table.sideTitles ? 'max-content ' : ''}repeat(${table.columns.length}, minmax(0, 1fr))`,
          }}
        >
          {table.sideTitles && <span />}
          {table.columns.map((column) => (
            <div key={column.title} className="flex flex-col items-center">
              <span className="text-lg font-semibold text-primary">{column.title}</span>
              {column.hint && <span className="text-sm text-muted">{column.hint}</span>}
            </div>
          ))}
          {table.rows.map((row, i) => (
            <Fragment key={i}>
              {row.group && <h2 className="col-span-full mt-3 mb-0 text-base">{row.group}</h2>}
              {table.sideTitles ? (
                <div className="flex flex-col justify-center">
                  <span className="text-base font-semibold" lang="ta-Latn">
                    {row.title}
                  </span>
                  <span className="text-sm text-muted">{row.hint}</span>
                </div>
              ) : (
                row.title &&
                (grouped ? (
                  <h3 className="col-span-full mt-1 mb-0 text-base font-bold text-muted">
                    {row.title}
                  </h3>
                ) : (
                  <h2 className="col-span-full mt-3 mb-0 text-base">{row.title}</h2>
                ))
              )}
              {cards.slice(i * table.columns.length, (i + 1) * table.columns.length).map(flipCard)}
            </Fragment>
          ))}
        </div>
      ) : (
        <CardGrid>{visible.map(flipCard)}</CardGrid>
      )}
    </>
  )
}
