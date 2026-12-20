// Copying a printed word shape by shape, from left to right.

import { isRoot, SPACE, type Syllable } from './translit'

export type Reading = {
  letters: Syllable[]
  /** The current letter: fixes change it, and new letters go after it. -1 is before the first. */
  at: number
  /** A mark that is written before its root, waiting for that root. Otherwise ''. */
  held: string
}

export const blank: Reading = { letters: [], at: -1, held: '' }

/** Marks written before the root, and every vowel sign that starts with each of them. */
const leading: Record<string, string[]> = {
  'ெ': ['ெ', 'ொ', 'ௌ'],
  'ே': ['ே', 'ோ'],
  'ை': ['ை'],
}

export const leadingMarks = Object.keys(leading)

/** Whether a letter with this sign could also have the other one, going by the mark before it. */
export function agrees(sign: string, other: string): boolean {
  const mark = leadingMarks.find((m) => leading[m].includes(sign))
  return !mark || leading[mark].includes(other)
}

export const current = ({ letters, at }: Reading): Syllable | undefined => letters[at]

export const atWordStart = (r: Reading) => r.at < 0 || current(r)?.letter === SPACE

const add = (r: Reading, letter: string, sign = ''): Reading => ({
  letters: r.letters.toSpliced(r.at + 1, 0, { letter, sign }),
  at: r.at + 1,
  held: '',
})

/** A root takes the mark that was waiting for it. */
export const addRoot = (r: Reading, root: string) => add(r, root, r.held)

export const addVowel = (r: Reading, vowel: string) => add(r, vowel)

/** Holds a mark until its root is tapped. The same mark again lets go of it. */
export const hold = (r: Reading, mark: string): Reading => ({
  ...r,
  held: r.held === mark ? '' : mark,
})

export const canAddSpace = (r: Reading) =>
  !r.held && !atWordStart(r) && r.letters[r.at + 1]?.letter !== SPACE

export const addSpace = (r: Reading) => add(r, SPACE)

export const goTo = (r: Reading, at: number): Reading => ({ ...r, at, held: '' })

export const setSign = (r: Reading, sign: string): Reading => ({
  ...r,
  letters: r.letters.map((l, i) => (i === r.at ? { ...l, sign } : l)),
})

export const canRemove = (r: Reading) => r.held !== '' || r.at >= 0

/** Lets go of a waiting mark, or else deletes the current letter. */
export function remove(r: Reading): Reading {
  if (r.held) return { ...r, held: '' }
  let letters = r.letters.toSpliced(r.at, 1)
  let at = r.at - 1
  // A word that is now empty leaves a space with nothing before it.
  if (letters[at + 1]?.letter === SPACE && (at < 0 || letters[at].letter === SPACE))
    letters = letters.toSpliced(at + 1, 1)
  return { letters, at, held: '' }
}

/** Letters that are easy to mistake for each other in print. */
const lookalikes = ['னண', 'நத', 'லவ', 'சக', 'பய', 'ழம', 'ஜஐ', 'எஏ', 'ஒஓஔ', 'அஆ', 'உஊ']

/** Signs whose last part looks like a letter of its own: கா and கர. */
const splits = [
  { whole: 'ா', sign: '', letter: 'ர' },
  { whole: 'ொ', sign: 'ெ', letter: 'ர' },
  { whole: 'ோ', sign: 'ே', letter: 'ர' },
  { whole: 'ௌ', sign: 'ெ', letter: 'ள' },
]

/** What the current letter might be instead, each with the reading it leads to. */
export function alternatives(r: Reading): { text: string; reading: Reading }[] {
  const now = current(r)
  if (!now || r.held) return []
  const { letters, at } = r
  const found: { text: string; reading: Reading }[] = []

  for (const letter of lookalikes.find((set) => set.includes(now.letter)) ?? '') {
    // A vowel has no sign, so it can only be mistaken for a root without one.
    if (letter === now.letter || (!isRoot(letter) && now.sign)) continue
    const swapped = { letter, sign: now.sign }
    found.push({
      text: letter + now.sign,
      reading: { ...r, letters: letters.with(at, swapped) },
    })
  }

  const prev = letters[at - 1]
  for (const { whole, sign, letter } of splits) {
    if (now.sign === whole)
      found.push({
        text: now.letter + sign + letter,
        reading: {
          letters: letters.toSpliced(at, 1, { letter: now.letter, sign }, { letter, sign: '' }),
          at: at + 1,
          held: '',
        },
      })
    if (now.letter === letter && !now.sign && prev && isRoot(prev.letter) && prev.sign === sign)
      found.push({
        text: prev.letter + whole,
        reading: {
          letters: letters.toSpliced(at - 1, 2, { letter: prev.letter, sign: whole }),
          at: at - 1,
          held: '',
        },
      })
  }
  return found
}
