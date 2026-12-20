import { consonants, grantha, signs, vowels } from './alphabet'

/** One square in a word: a vowel, or a consonant with its vowel sign. */
export type Syllable = {
  letter: string
  /** '' is the built-in "a"; PULLI removes the vowel. Unused for vowels. */
  sign: string
}

export const PULLI = '்'

const consonantSounds = new Map([...consonants, ...grantha].map((c) => [c.letter, c.sound]))
const vowelSounds = new Map(vowels.map((v) => [v.letter, v.sound]))
const signSounds = new Map([...signs, [PULLI, ''] as const])

export const isConsonant = (letter: string) => consonantSounds.has(letter)

const nasals = 'ஙஞணநமன'
const afterNasal: Record<string, string> = { க: 'g', ச: 'j', ட: 'ḍ', த: 'd', ப: 'b' }
const betweenVowels: Record<string, string> = { க: 'g', ச: 's', ட: 'ḍ', த: 'd', ப: 'b' }

/** Letter-by-letter romanisation, matching the alphabet cards. */
export function spelled(word: Syllable[]): string {
  return word
    .map(({ letter, sign }) => {
      const consonant = consonantSounds.get(letter)
      if (consonant) return consonant.slice(0, -1) + signSounds.get(sign)
      return letter === 'ஃ' ? 'ḵ' : vowelSounds.get(letter)
    })
    .join('')
}

/**
 * Roughly how the word is said: Tamil writes one letter for sounds such as
 * k and g, and the neighbouring letters decide which you hear.
 */
export function said(word: Syllable[]): string {
  return word
    .map((syllable, i) => {
      const { letter, sign } = syllable
      const prev = word[i - 1]
      const next = word[i + 1]

      if (letter === 'ஃ') return next?.letter === 'ப' ? '' : 'ḵ'
      if (!isConsonant(letter)) return vowelSounds.get(letter)

      const vowel = signSounds.get(sign)
      const doubled =
        (sign === PULLI && next?.letter === letter) ||
        (prev?.sign === PULLI && prev.letter === letter)
      const followsNasal = prev?.sign === PULLI && nasals.includes(prev.letter)
      const followsVowel =
        prev !== undefined &&
        prev.letter !== 'ஃ' &&
        (!isConsonant(prev.letter) || prev.sign !== PULLI)

      let sound = consonantSounds.get(letter)!.slice(0, -1)
      if (letter === 'ப' && prev?.letter === 'ஃ') sound = 'f'
      else if (letter === 'ற') {
        if (doubled) sound = sign === PULLI ? 'ṭ' : 'r'
        else sound = prev?.letter === 'ன' && prev.sign === PULLI ? 'dr' : 'r'
      } else if (nasals.includes(letter)) {
        // ṇ is the only nasal that sounds different enough to keep its mark.
        if (letter !== 'ண' && letter !== 'ம') sound = 'n'
      } else if (!doubled && letter in afterNasal) {
        if (followsNasal) sound = afterNasal[letter]
        else if (followsVowel && sign !== PULLI) sound = betweenVowels[letter]
        else if (!prev && letter === 'ச') sound = 's'
      }
      return sound + vowel
    })
    .join('')
}
