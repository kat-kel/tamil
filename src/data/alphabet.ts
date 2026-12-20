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

export function combinations(consonant: Letter): Letter[] {
  const stem = consonant.sound.slice(0, -1)
  return [
    l(`${consonant.letter}்`, stem, 'the dot (puḷḷi) removes the vowel'),
    ...signs.map(([sign, vowel]) => l(consonant.letter + sign, stem + vowel)),
  ]
}
