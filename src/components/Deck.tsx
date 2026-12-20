import { Fragment, useState, type ReactNode } from 'react'
import type { Table } from '../data/phrases'
import { FlipCard } from './FlipCard'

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
  small?: boolean
  /** Arranges the cards in a table until they are shuffled. */
  table?: Table
  /** For cards whose order is part of the lesson: leaves out the Shuffle button. */
  fixedOrder?: boolean
}

/** A grid of flip cards. Nothing is scored or saved. */
export function Deck({ cards, small, table, fixedOrder }: Props) {
  const [order, setOrder] = useState<string[] | null>(null)
  // Changing the round remounts every card, which turns them all face up again.
  const [round, setRound] = useState(0)

  const visible = order
    ? order.flatMap((key) => cards.find((card) => card.key === key) ?? [])
    : cards

  const grouped = table?.rows.some((row) => row.group)

  const flipCard = (card: DeckCard) => (
    <FlipCard key={`${round}-${card.key}`} front={card.front} back={card.back} />
  )

  return (
    <>
      {cards.length > 3 && (
        <div className="toolbar">
          {!fixedOrder && (
            <button
              type="button"
              onClick={() => {
                setOrder(shuffled(cards.map((card) => card.key)))
                setRound(round + 1)
              }}
            >
              Shuffle
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setOrder(null)
              setRound(round + 1)
            }}
          >
            Reset
          </button>
        </div>
      )}
      {table && !order ? (
        <div
          className="table"
          style={{
            gridTemplateColumns: `${table.sideTitles ? 'max-content ' : ''}repeat(${table.columns.length}, minmax(0, 1fr))`,
          }}
        >
          {table.sideTitles && <span />}
          {table.columns.map((column) => (
            <div key={column.title} className="column-title">
              <span className="main">{column.title}</span>
              {column.hint && <span className="muted">{column.hint}</span>}
            </div>
          ))}
          {table.rows.map((row, i) => (
            <Fragment key={i}>
              {row.group && <h2>{row.group}</h2>}
              {table.sideTitles ? (
                <div className="row-title">
                  <span className="main" lang="ta-Latn">
                    {row.title}
                  </span>
                  <span className="muted">{row.hint}</span>
                </div>
              ) : (
                row.title && (grouped ? <h3>{row.title}</h3> : <h2>{row.title}</h2>)
              )}
              {cards.slice(i * table.columns.length, (i + 1) * table.columns.length).map(flipCard)}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className={small ? 'deck small' : 'deck'}>{visible.map(flipCard)}</div>
      )}
    </>
  )
}
