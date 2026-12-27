// The shape of a Speaking page. The words themselves are in the YAML files in content/.

export type Card = {
  en: string
  /** The Tamil in Latin letters. */
  ta: string
  /** The same Tamil in Tamil script. */
  script?: string
  /** The same Tamil split into words and endings, with the meaning of each word. */
  gloss?: { ta: string; lit: string }
  /** A small tip under the English. */
  enNote?: string
  /** A small tip under the Tamil. */
  taNote?: string
}

/** A Tamil question to answer, with one or more natural replies. */
export type Reply = {
  ask: Card
  answers: Card[]
}

/** Lays cards out in labelled rows and columns. Cards fill it left to right, row by row. */
export type Table = {
  columns: { title: string; hint?: string }[]
  /** `group` puts a heading above the row, for it and the rows after it. */
  rows: { title?: string; hint?: string; group?: string }[]
  /** Puts row titles in a column at the left instead of above each row. */
  sideTitles?: boolean
}

/** One step in building up a sentence. `change` says what is new in this step. */
export type Step = Card & { change: string }

/** Part of a lesson: one rule, with the words and sentences that use it. */
export type Part = {
  title: string
  rule: string
  /** New words that form a set, shown as a table. */
  set?: Table & { cards: Card[] }
  /** Other new words. */
  words?: Card[]
  build: Step[]
  cards: Card[]
  /** The id of the Building Blocks page that shows this rule in full. */
  seeAlso?: string
}

/** One of several tables on a Building Blocks page. */
export type TitledTable = Table & { title: string; rule: string; cards: Card[] }

export type Section = {
  id: string
  title: string
  /** Says what the section practises. Shown on its tile. */
  subtitle: string
  /** Building Blocks only. */
  table?: Table & { cards: Card[] }
  /** Building Blocks only: several tables, instead of one. */
  sets?: TitledTable[]
  /** Building Blocks only: paragraphs under the last table. */
  notes?: string[]
  /** Phrases only: the lesson, split up by rule. */
  parts?: Part[]
  /** Phrases only: question-and-reply cards, at the end. */
  replies?: Reply[]
}

/** Whether any card in a section has its Tamil in Tamil script too. */
export const hasScript = ({ table, sets = [], parts = [] }: Section) =>
  [
    ...(table?.cards ?? []),
    ...sets.flatMap((set) => set.cards),
    ...parts.flatMap((part) => [
      ...(part.set?.cards ?? []),
      ...(part.words ?? []),
      ...part.build,
      ...part.cards,
    ]),
  ].some((card) => card.script)

export const cardKey = (card: Card) => `${card.en}|${card.ta}`
