import { AYTHAM, PULLI, roots, signs, vowels } from './alphabet.ts'

/** One letter in a word: a vowel, or a root with its vowel sign. */
type Syllable = {
  letter: string
  /** '' is the built-in "a"; PULLI removes the vowel. Unused for vowels. */
  sign: string
}

const rootSounds = new Map(roots.map((r) => [r.letter, r.sound.slice(0, -1)]))
const vowelSounds = new Map(vowels.map((v) => [v.letter, v.sound]))
const signSounds = new Map([...signs, [PULLI, ''] as const])

const isRoot = (letter: string) => rootSounds.has(letter)

/** Splits a word into its letters, or returns nothing if part of it isn't a Tamil letter. */
export function lettersOf(word: string): Syllable[] | undefined {
  const found: Syllable[] = []
  for (const char of word.normalize('NFC')) {
    const last = found.at(-1)
    if (isRoot(char) || vowelSounds.has(char)) found.push({ letter: char, sign: '' })
    else if (signSounds.has(char) && last && isRoot(last.letter) && !last.sign) last.sign = char
    else return undefined
  }
  return found
}

const nasals = 'ஙஞணநமன'
// Tamil writes one letter for both sounds of each pair, such as k and g.
const softened: Record<string, string> = { க: 'g', ச: 'j', ட: 'ḍ', த: 'd', ப: 'b' }

/** Letter-by-letter romanisation, matching the alphabet table. */
function spelled({ letter, sign }: Syllable): string {
  const root = rootSounds.get(letter)
  if (root !== undefined) return root + signSounds.get(sign)
  return letter === AYTHAM ? 'ḵ' : (vowelSounds.get(letter) ?? '')
}

/** Roughly how one letter of a word is said: the letters beside it decide which sound you hear. */
function soundAt(word: Syllable[], i: number): string {
  const { letter, sign } = word[i]
  const prev = word[i - 1]
  const next = word[i + 1]

  if (letter === AYTHAM) return next?.letter === 'ப' ? '' : 'ḵ'
  if (!isRoot(letter)) return spelled(word[i])

  const dotted = sign === PULLI
  const followsDot = prev !== undefined && isRoot(prev.letter) && prev.sign === PULLI
  const doubled = (dotted && next?.letter === letter) || (followsDot && prev.letter === letter)
  const followsVowel = prev !== undefined && prev.letter !== AYTHAM && !followsDot

  let sound = rootSounds.get(letter)!
  if (letter === 'ப' && prev?.letter === AYTHAM) sound = 'f'
  else if (letter === 'ற') {
    if (doubled) sound = dotted ? 'ṭ' : 'r'
    else if (followsDot && prev.letter === 'ன') sound = 'dr'
    else sound = 'r'
  } else if (letter === 'ச' && (doubled || (followsDot && !nasals.includes(prev.letter)))) {
    sound = 'ch'
  } else if (nasals.includes(letter)) {
    // ṇ is the only nasal that sounds different enough to keep its mark.
    if (letter !== 'ண' && letter !== 'ம') sound = 'n'
  } else if (!doubled && letter in softened) {
    if (followsDot && nasals.includes(prev.letter)) sound = softened[letter]
    // ச is s between two vowels, which is already how it is spelled.
    else if (followsVowel && !dotted && letter !== 'ச') sound = softened[letter]
  }
  return sound + signSounds.get(sign)
}

/** How every letter of a word is said. */
export const sounds = (word: Syllable[]) => word.map((_, i) => soundAt(word, i))
