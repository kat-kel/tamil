// What the pages in src/building_blocks/ are made of. Lay these out with plain HTML and Tailwind.

import type { ReactNode } from 'react'
export { Card, English, Script, StaticCard, Tamil } from './FlipCard'

type HighlightProps = { className?: string; children: ReactNode }

/** Colours part of a word. For another colour, give it a text colour from styles.css. */
export const Highlight = ({ className = 'text-sign', children }: HighlightProps) => (
  <span className={className}>{children}</span>
)

/**
 * Draws a box around a whole word, to pick it out of a sentence. It can have a `Highlight` in it. It
 * stays inline, so that a question mark after it can't drop to the next line.
 */
export const Box = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md border border-primary/40 bg-surface px-1 py-0.5 leading-loose shadow-sm">
    {children}
  </span>
)

/**
 * The titles of a grid's columns. They stay above their columns while the grid is on the screen, so
 * the pattern is in sight however far down it goes. They share the grid's columns, so each stays
 * over its own, and the cards slide under them.
 */
export const ColumnTitles = ({ children }: { children: ReactNode }) => (
  <div className="sticky top-0 z-1 col-span-full grid grid-cols-subgrid bg-page py-1">
    {children}
  </div>
)

type TitleProps = { children: ReactNode }

/** Small words under a column title, a section heading or a row label. Put it last inside one. */
export const Hint = ({ children }: TitleProps) => (
  <span className="block text-sm font-normal text-muted">{children}</span>
)

export const ColumnTitle = ({ children }: TitleProps) => (
  <div className="text-center text-lg font-semibold text-primary">{children}</div>
)

/** The heading of a section of a grid, with a line and a wide space between it and the last one. */
export const SectionHeading = ({ children }: TitleProps) => (
  <h2 className="col-span-full mt-8 mb-1 border-t-2 border-line pt-5 text-xl first-of-type:mt-0 first-of-type:border-0 first-of-type:pt-2">
    {children}
  </h2>
)

/**
 * The label at the left of a row. A long hint in it wraps, so that it doesn't take width from the
 * cards on a phone.
 */
export const RowLabel = ({ children }: TitleProps) => (
  <div className="flex flex-col justify-center font-semibold *:max-w-24">{children}</div>
)
