// How many words each letter turns up in, counted in Tamil Wikipedia by tools/count-letters.ts.

import counted from './frequency.json'

const inWords: Record<string, number> = counted.inWords

/**
 * How common a letter is, in steps of ten: very common letters are in at least 1 in 10 words, common
 * ones in at least 1 in 100, and rare ones in fewer than 1 in 100,000. The counts run from 1 in 5
 * words to 1 in millions, so equal steps would leave almost every letter in the bottom one.
 */
export type Tier = 'very common' | 'common' | 'uncommon' | 'rare'

/** The share of words that have the letter in them, however many times. */
const shareOf = (letter: string) => (inWords[letter] ?? 0) / counted.words

export function tierOf(letter: string): Tier {
  const share = shareOf(letter)
  if (share >= 1e-1) return 'very common'
  if (share >= 1e-2) return 'common'
  if (share >= 1e-5) return 'uncommon'
  return 'rare'
}

/** How many words have the letter, for people to read: “1 in 24 words”. */
export function oneIn(letter: string) {
  const share = shareOf(letter)
  if (!share) return 'no words'
  // Two significant figures are plenty: 1 in 1,300, not 1 in 1,287. Under ten, whole words: 1 in 5.
  const n = share > 0.1 ? Math.round(1 / share) : Number((1 / share).toPrecision(2))
  return `1 in ${n.toLocaleString('en')} words`
}

export const articles = counted.articles
