// Loads the help with saying each letter from content/alphabet.yaml. To change it, edit that file.
// tools/alphabet.ts checks the file and turns it into this shape.

export type Help = {
  hint?: string
  /** How a root usually sounds at the start of a word, if that isn't its own sound. */
  start?: string[]
  /** How else a root can sound inside a word. */
  inside?: string[]
}

export type Example = { word: string; english: string }

export type AlphabetHelp = {
  letters: Record<string, Help>
  examples: Record<string, Example>
}

const [content] = Object.values(
  import.meta.glob<AlphabetHelp>('/content/alphabet.yaml', { eager: true, import: 'default' }),
)

export const helpWith = (letter: string): Help => content.letters[letter] ?? {}

export const exampleOf = (letter: string): Example | undefined => content.examples[letter]
