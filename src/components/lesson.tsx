// What the pages in src/building_blocks/ are made of. Lay these out with plain HTML and Tailwind.

import type { ReactNode } from 'react'
import { FlipCard, useShowScript } from './FlipCard'

/** Colours part of a Tamil word. */
export const Hl = ({ children }: { children: ReactNode }) => (
  <span className="text-sign">{children}</span>
)

type CardProps = {
  en: ReactNode
  /** The Tamil in Tamil script, which the Script button shows above the Latin letters. */
  script?: ReactNode
  /** The Tamil in Latin letters. */
  children: ReactNode
  size?: 'table' | 'sentence'
}

/** A flip card: English on the front, and Tamil on the back. */
export function Card({ en, script, children, size = 'table' }: CardProps) {
  const showScript = useShowScript()
  return (
    <FlipCard
      size={size}
      front={<span className="font-semibold">{en}</span>}
      back={
        <>
          {showScript && script && <span lang="ta">{script}</span>}
          <span className="font-semibold" lang="ta-Latn">
            {children}
          </span>
        </>
      }
    />
  )
}

/**
 * A row of sentences, one for each column of the grid it is in. On a phone, where a column is too
 * narrow for a sentence, each has a line to itself.
 */
export const Sentences = ({ children }: { children: ReactNode }) => (
  <div className="col-span-full grid gap-2 sm:grid-cols-subgrid">{children}</div>
)

/** A card in a row of sentences. */
export const Sentence = (props: Omit<CardProps, 'size'>) => <Card size="sentence" {...props} />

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

type TitleProps = { hint?: ReactNode; children: ReactNode }

export const ColumnTitle = ({ hint, children }: TitleProps) => (
  <div className="flex flex-col items-center">
    <span className="text-lg font-semibold text-primary">{children}</span>
    {hint && <span className="text-sm text-muted">{hint}</span>}
  </div>
)

/** The heading of a section of a grid, with a line and a wide space between it and the last one. */
export const SectionHeading = ({ hint, children }: TitleProps) => (
  <h2 className="col-span-full mt-8 mb-1 border-t-2 border-line pt-5 text-xl first-of-type:mt-0 first-of-type:border-0 first-of-type:pt-2">
    {children}
    {hint && <span className="block text-sm font-normal text-muted">{hint}</span>}
  </h2>
)

/** The label at the left of a row. */
export const RowLabel = ({ hint, children }: TitleProps) => (
  <div className="flex flex-col justify-center">
    <span className="font-semibold">{children}</span>
    {/* A long hint wraps, so that it doesn't take width from the cards on a phone. */}
    {hint && <span className="max-w-24 text-sm text-muted">{hint}</span>}
  </div>
)
