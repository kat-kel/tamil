// Loads the example words for each letter from content/alphabet.yaml. To change one, edit that file.
// tools/alphabet.ts checks the file and turns it into this shape.

import type { DotUse } from './alphabet'

/** A word that has the letter in it, and how to say it. A root with the dot also says how the word uses it. */
export type Example = { word: string; said: string; english: string; use?: DotUse }

export type Examples = Record<string, Example[]>

const [examples] = Object.values(
  import.meta.glob<Examples>('/content/alphabet.yaml', { eager: true, import: 'default' }),
)

export const examplesOf = (letter: string): Example[] => examples[letter] ?? []
