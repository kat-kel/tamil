// Tamil letters. `sound` is the romanisation. Help with saying them is in content/alphabet.yaml.
// Dots and lines tell similar letters apart. The phrase cards use only two of them, ḍ and ṭ.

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
  l('ச', 'cha'),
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

export const grantha: Letter[] = [
  l('ஜ', 'ja'),
  l('ஷ', 'ṣa'),
  l('ஸ', 'sa'),
  l('ஹ', 'ha'),
]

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

/** Every letter in the usual Tamil order, with the borrowed letters last. */
export const alphabet: Letter[] = [...vowels, ...consonants, ...grantha]

/** The letters that change shape to show which vowel follows them. */
export const roots: Letter[] = [...consonants, ...grantha]

export type RootGroup = {
  name: string
  /** What the name means, and what it tells you when reading a word. */
  note: string
  /** A page in English that explains the group. */
  more: string
  roots: Letter[]
}

// Basic Tamil, a textbook from Michigan State University.
const threeGroups = 'https://openbooks.lib.msu.edu/basictamil/chapter/chapter-1-1/'

const among = (letters: string) => roots.filter(({ letter }) => letters.includes(letter))

/** The three groups that Tamil grammar sorts the roots into, and the letters added later. */
export const rootGroups: RootGroup[] = [
  {
    name: 'Hard',
    note: 'The air is blocked, and the sound can change inside a word, as when k becomes g.',
    more: threeGroups,
    roots: among('கசடதபற'),
  },
  {
    name: 'Soft',
    note: 'Said through the nose. These often change the next letter: த is d after ந்.',
    more: threeGroups,
    roots: among('ஙஞணநமன'),
  },
  {
    name: 'Medium',
    note: 'The air flows, and the sound is usually the same all through a word.',
    more: threeGroups,
    roots: among('யரலவழள'),
  },
  {
    name: 'Sanskrit',
    note: 'Added to write Sanskrit words, for sounds Tamil had no letter for, such as j and sh.',
    // The University of Chicago's Tamil course.
    more: 'https://tamilcourse.uchicago.edu/node/7',
    roots: grantha,
  },
]

export const PULLI = '்'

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
