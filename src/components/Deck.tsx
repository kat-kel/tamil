import { Fragment, type ReactNode } from 'react'
import type { Table } from '../data/speaking'
import { FlipCard } from './FlipCard'
import { CardGrid } from './ui'

export type DeckCard = {
  key: string
  front: ReactNode
  back: ReactNode
}

type Props = {
  cards: DeckCard[]
  /** Arranges the cards in a table. */
  table?: Table
  /** Fits at most two cards in a row, so that a sentence stays on one line. */
  wide?: boolean
  /** Leaves the cards out of the buttons that turn them all. */
  apart?: boolean
}

/** The heading of a section of a table, with a line and a wide space between it and the last one. */
const sectionHeading =
  'col-span-full mt-8 mb-1 border-t-2 border-line pt-5 text-xl first-of-type:mt-0 first-of-type:border-0 first-of-type:pt-2'

/** A grid of flip cards. Nothing is scored or saved. */
export function Deck({ cards, table, wide, apart }: Props) {
  const grouped = table?.rows.some((row) => row.group)

  const flipCard = (card: DeckCard) => (
    <FlipCard
      key={card.key}
      front={card.front}
      back={card.back}
      size={table ? 'table' : 'card'}
      apart={apart}
    />
  )

  if (!table)
    return (
      <CardGrid
        className={wide ? 'grid-cols-[repeat(auto-fill,minmax(min(18rem,100%),1fr))]' : undefined}
      >
        {cards.map(flipCard)}
      </CardGrid>
    )

  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: `${table.sideTitles ? 'max-content ' : ''}repeat(${table.columns.length}, minmax(0, 1fr))`,
      }}
    >
      {/* The column titles stay above their columns while the table is on the screen, so the
          pattern is in sight however far down it goes. They share the table's columns, so each
          stays over its own, and the cards slide under them. */}
      <div className="sticky top-0 z-1 col-span-full grid grid-cols-subgrid bg-page py-1">
        {table.sideTitles && <span />}
        {table.columns.map((column) => (
          <div key={column.title} className="flex flex-col items-center">
            <span className="text-lg font-semibold text-primary">{column.title}</span>
            {column.hint && <span className="text-sm text-muted">{column.hint}</span>}
          </div>
        ))}
      </div>
      {table.rows.map((row, i) => (
        <Fragment key={i}>
          {row.group && <h2 className={sectionHeading}>{row.group}</h2>}
          {table.sideTitles ? (
            <div className="flex flex-col justify-center">
              <span className="text-base font-semibold" lang="ta-Latn">
                {row.title}
              </span>
              {/* A long hint wraps, so that it doesn't take width from the cards on a phone. */}
              <span className="max-w-24 text-sm text-muted">{row.hint}</span>
            </div>
          ) : (
            row.title &&
            (grouped ? (
              <h3 className="col-span-full mt-1 mb-0 text-base font-bold text-muted">
                {row.title}
                {row.hint && (
                  <span className="block text-sm font-normal text-muted">{row.hint}</span>
                )}
              </h3>
            ) : (
              <h2 className={sectionHeading}>
                {row.title}
                {row.hint && (
                  <span className="block text-sm font-normal text-muted">{row.hint}</span>
                )}
              </h2>
            ))
          )}
          {cards.slice(i * table.columns.length, (i + 1) * table.columns.length).map(flipCard)}
        </Fragment>
      ))}
    </div>
  )
}
