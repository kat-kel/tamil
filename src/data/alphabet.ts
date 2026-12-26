// Tamil letters. `sound` is the romanisation. The example word for each is in content/alphabet.yaml.

export type Letter = {
  letter: string
  sound: string
}

const l = (letter: string, sound: string): Letter => ({ letter, sound })

export const vowels: Letter[] = [
  l('அ', 'a'),
  l('ஆ', 'ā'),
  l('இ', 'i'),
  l('ஈ', 'ī'),
  l('உ', 'u'),
  l('ஊ', 'ū'),
  l('எ', 'e'),
  l('ஏ', 'ē'),
  l('ஐ', 'ai'),
  l('ஒ', 'o'),
  l('ஓ', 'ō'),
  l('ஔ', 'au'),
  l('ஃ', 'ak'),
]

// The usual Tamil order. Up to ம, each hard sound is followed by its nasal, moving from the back of
// the mouth to the lips. Then come the sounds in between, and last the letters special to Tamil.
export const consonants: Letter[] = [
  l('க', 'ka'),
  l('ங', 'ṅa'),
  // Usually said s in Tamil Nadu, as in சாப்பாடு, and ch only in ச்ச or after another dot.
  l('ச', 'sa'),
  l('ஞ', 'ña'),
  l('ட', 'ṭa'),
  l('ண', 'ṇa'),
  l('த', 'ta'),
  l('ந', 'na'),
  l('ப', 'pa'),
  l('ம', 'ma'),
  l('ய', 'ya'),
  l('ர', 'ra'),
  l('ல', 'la'),
  l('வ', 'va'),
  l('ழ', 'zha'),
  l('ள', 'ḷa'),
  l('ற', 'ṟa'),
  l('ன', 'ṉa'),
]

const grantha: Letter[] = [l('ஜ', 'ja'), l('ஷ', 'ṣa'), l('ஸ', 'sa'), l('ஹ', 'ha')]

/** Vowel signs attached to a consonant. The empty sign is the built-in "a". */
export const signs: [sign: string, vowel: string][] = [
  ['', 'a'],
  ['ா', 'ā'],
  ['ி', 'i'],
  ['ீ', 'ī'],
  ['ு', 'u'],
  ['ூ', 'ū'],
  ['ெ', 'e'],
  ['ே', 'ē'],
  ['ை', 'ai'],
  ['ொ', 'o'],
  ['ோ', 'ō'],
  ['ௌ', 'au'],
]

/** The letters that change shape to show which vowel follows them. */
export const roots: Letter[] = [...consonants, ...grantha]

export const PULLI = '்'

/** The ways a root with the dot turns up in a word: மீன், அம்மா, நன்றி. */
export const dotUses = ['at the end of a word', 'doubled', 'before another letter'] as const
export type DotUse = (typeof dotUses)[number]

/** Listed with the vowels, but a letter of its own kind. */
export const AYTHAM = 'ஃ'

/** A letter as written, with the parts it is made of. */
export type Form = Letter & { base: string; sign: string }

const letterPath = '#/alphabet/letter/'

/** The address that opens a letter over the matrix. */
export const letterLink = (letter: string) => letterPath + encodeURIComponent(letter)

export const isLetterLink = (hash: string) => hash.startsWith(letterPath)

/** All the forms built on one root: க் க கா கி … */
export function family(root: Letter): Form[] {
  const stem = root.sound.slice(0, -1)
  const form = (sign: string, vowel: string): Form => ({
    ...l(root.letter + sign, stem + vowel),
    base: root.letter,
    sign,
  })
  return [form(PULLI, ''), ...signs.map(([sign, vowel]) => form(sign, vowel))]
}

/** The vowels across the top of the matrix. ஃ never combines with a root, so it has no column. */
export const columns = vowels.slice(0, signs.length)

/** The matrix below the vowels: each root with its dot, then with every vowel. */
export const rows = roots.map(family)

/** The letter so many steps across and down the matrix from another, if there is one. */
export function neighbour(letter: string, [across, down]: [across: number, down: number]) {
  const grid: (Letter | undefined)[][] = [[undefined, ...columns], ...rows]
  const at = (row: (Letter | undefined)[]) => row.findIndex((l) => l?.letter === letter)
  const row = grid.findIndex((r) => at(r) >= 0)
  // The āytham is not in the matrix, so there is nowhere to step from.
  return row < 0 ? undefined : grid[row + down]?.[at(grid[row]) + across]
}

/** Any letter, with the root and the vowel it is made of. A vowel by itself has no root. */
export type Parts = Letter & { root?: Letter; vowel?: Letter; form?: Form }

export function findLetter(letter: string): Parts | undefined {
  const alone = vowels.find((v) => v.letter === letter)
  if (alone) return { ...alone, vowel: alone }
  for (const root of roots) {
    const form = family(root).find((f) => f.letter === letter)
    // The signs are in the same order as the vowels they stand for.
    if (form) {
      const vowel = vowels[signs.findIndex(([sign]) => sign === form.sign)]
      return { ...form, root, vowel, form }
    }
  }
}
