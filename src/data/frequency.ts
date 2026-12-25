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

/** One in how many words has the letter: 24.4 means 1 in 24.4. Infinity if none do. */
export const oneIn = (letter: string) => 1 / shareOf(letter)

export const articles = counted.articles
export const words = counted.words
