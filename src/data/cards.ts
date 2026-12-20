// The shape of a Phrases page. The words themselves are in the YAML files in content/.

export type Card = {
  en: string
  ta: string
  /** The same Tamil split into words and endings, with the meaning of each word. */
  gloss?: { ta: string; lit: string }
  note?: string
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
  /** The id of the Patterns page that shows this rule in full. */
  seeAlso?: string
}

/** One of several tables on a Patterns page. */
export type PatternSet = Table & { title: string; rule: string; cards: Card[] }

export type Section = {
  id: string
  title: string
  /** Short summary of what the section practises, shown on its tile. */
  pattern: string
  /** Every card in the section. Lessons fill this in from their parts. */
  cards: Card[]
  /** Patterns only: shown under "How it works" at the top. */
  help?: string[]
  /** Patterns only. */
  table?: Table
  /** Patterns only: several tables, instead of one. */
  sets?: PatternSet[]
  /** Lessons only: the lesson, split up by rule. */
  parts?: Part[]
  /** Lessons only: question-and-reply cards, at the end. */
  replies?: Reply[]
}

export const cardKey = (card: Card) => `${card.en}|${card.ta}`

/** Drops repeats, such as a build step that carries over from one part to the next. */
export const unique = (cards: Card[]): Card[] => [
  ...new Map(cards.map((card) => [cardKey(card), card])).values(),
]
