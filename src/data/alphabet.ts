// Tamil letters. `sound` is the romanisation; `hint` helps with pronunciation.
// Dots and lines tell similar letters apart. The phrase cards use only two of them, ḍ and ṭ.

export type Letter = {
  letter: string
  sound: string
  hint?: string
}

const l = (letter: string, sound: string, hint?: string): Letter => ({ letter, sound, hint })

export const vowels: Letter[] = [
  l('அ', 'a', 'as in “about”'),
  l('ஆ', 'ā', 'as in “father”'),
  l('இ', 'i', 'as in “pin”'),
  l('ஈ', 'ī', 'as in “machine”'),
  l('உ', 'u', 'as in “put”'),
  l('ஊ', 'ū', 'as in “rule”'),
  l('எ', 'e', 'as in “bet”'),
  l('ஏ', 'ē', 'like “ay” in “say”, held'),
  l('ஐ', 'ai', 'as in “aisle”'),
  l('ஒ', 'o', 'a short “o”'),
  l('ஓ', 'ō', 'as in “go”, held'),
  l('ஔ', 'au', 'as in “how”'),
  l('ஃ', 'ak', 'āytham, a special letter that is rarely used'),
]

export const consonants: Letter[] = [
  l('க', 'ka', 'also sounds like g or h inside a word'),
  l('ங', 'ṅa', 'ng as in “sing”'),
  l('ச', 'cha', 'often sounds like sa'),
  l('ஞ', 'ña', 'ny as in “canyon”'),
  l('ட', 'ṭa', 'tongue curled back; also sounds like ḍ'),
  l('ண', 'ṇa', 'n with the tongue curled back'),
  l('த', 'ta', 'tongue on the teeth; also sounds like d'),
  l('ந', 'na', 'n with the tongue on the teeth'),
  l('ப', 'pa', 'also sounds like b'),
  l('ம', 'ma'),
  l('ய', 'ya'),
  l('ர', 'ra', 'a light, tapped r'),
  l('ல', 'la'),
  l('வ', 'va'),
  l('ழ', 'zha', 'tongue curled back, close to an American r'),
  l('ள', 'ḷa', 'l with the tongue curled back'),
  l('ற', 'ṟa', 'a stronger r'),
  l('ன', 'ṉa', 'n, common at the end of words'),
]

export const grantha: Letter[] = [
  l('ஜ', 'ja'),
  l('ஷ', 'ṣa', 'like “sh”'),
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

/** Vowels said with no root before them are grouped under அ. */
export const standalone = vowels[0]

export const PULLI = '்'

/** A letter as written, with the parts it is made of. */
export type Form = Letter & { base: string; sign: string }

/** All the forms built on one root: க் க கா கி … For அ, the vowels that stand alone. */
export function family(root: Letter): Form[] {
  if (root === standalone) return vowels.map((v) => ({ ...v, base: v.letter, sign: '' }))
  const stem = root.sound.slice(0, -1)
  const form = (sign: string, vowel: string, hint?: string): Form => ({
    ...l(root.letter + sign, stem + vowel, hint),
    base: root.letter,
    sign,
  })
  return [
    form(PULLI, '', 'the dot (puḷḷi) removes the vowel'),
    ...signs.map(([sign, vowel]) => form(sign, vowel)),
  ]
}
