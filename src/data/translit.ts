import { AYTHAM, PULLI, roots, signs, vowels } from './alphabet.ts'

/** One letter in a word: a vowel, or a root with its vowel sign. */
export type Syllable = {
  letter: string
  /** '' is the built-in "a"; PULLI removes the vowel. Unused for vowels. */
  sign: string
}

/** How a letter is said, and why, when its neighbours or its place in the word matter. */
export type Sound = { said: string; why?: string }

export const SPACE = ' '

const rootSounds = new Map(roots.map((r) => [r.letter, r.sound.slice(0, -1)]))
const vowelSounds = new Map(vowels.map((v) => [v.letter, v.sound]))
const signSounds = new Map([...signs, [PULLI, ''] as const])

export const isRoot = (letter: string) => rootSounds.has(letter)

/** Splits a word into its letters, or returns nothing if part of it isn't a Tamil letter. */
export function lettersOf(word: string): Syllable[] | undefined {
  const found: Syllable[] = []
  for (const char of word.normalize('NFC')) {
    const last = found.at(-1)
    if (isRoot(char) || vowelSounds.has(char) || char === SPACE) found.push({ letter: char, sign: '' })
    else if (signSounds.has(char) && last && isRoot(last.letter) && !last.sign) last.sign = char
    else return undefined
  }
  return found
}

const nasals = 'ஙஞணநமன'
// Tamil writes one letter for both sounds of each pair, such as k and g.
const softened: Record<string, string> = { க: 'g', ச: 'j', ட: 'ḍ', த: 'd', ப: 'b' }

/** Letter-by-letter romanisation, matching the alphabet cards. */
export function spelled({ letter, sign }: Syllable): string {
  const root = rootSounds.get(letter)
  if (root !== undefined) return root + signSounds.get(sign)
  return letter === AYTHAM ? 'ḵ' : (vowelSounds.get(letter) ?? '')
}

/** Roughly how one letter of a word is said: the letters beside it decide which sound you hear. */
function soundAt(word: Syllable[], i: number): Sound {
  const { letter, sign } = word[i]
  const prev = word[i - 1]
  const next = word[i + 1]

  if (letter === AYTHAM)
    return next?.letter === 'ப' ? { said: '', why: 'ஃ before ப makes an f.' } : { said: 'ḵ' }
  if (!isRoot(letter)) return { said: spelled(word[i]) }

  const dotted = sign === PULLI
  const followsDot = prev !== undefined && isRoot(prev.letter) && prev.sign === PULLI
  const doubled = (dotted && next?.letter === letter) || (followsDot && prev.letter === letter)
  const followsVowel = prev !== undefined && prev.letter !== AYTHAM && !followsDot

  let sound = rootSounds.get(letter)!
  let why: string | undefined
  if (letter === 'ப' && prev?.letter === AYTHAM) {
    sound = 'f'
    why = 'ஃ before ப makes an f.'
  } else if (letter === 'ற') {
    if (doubled) {
      sound = dotted ? 'ṭ' : 'r'
      why = 'Double ற is said ṭr.'
    } else if (followsDot && prev.letter === 'ன') {
      sound = 'dr'
      why = 'ற is said dr after ன்.'
    } else sound = 'r'
  } else if (nasals.includes(letter)) {
    // ṇ is the only nasal that sounds different enough to keep its mark.
    if (letter !== 'ண' && letter !== 'ம') sound = 'n'
  } else if (!doubled && letter in softened) {
    if (followsDot && nasals.includes(prev.letter)) {
      sound = softened[letter]
      why = `${letter} is said ${sound} after ${prev.letter}${PULLI}.`
    } else if (followsVowel && !dotted) {
      sound = letter === 'ச' ? 's' : softened[letter]
      why = `${letter} is said ${sound} between two vowels.`
    } else if (!prev && letter === 'ச') {
      sound = 's'
      why = 'ச is usually said s at the start of a word.'
    } else if (!prev) why = `In a borrowed word, this can also start with ${softened[letter]}.`
  }
  return { said: sound + signSounds.get(sign), why }
}

/** How every letter is said. Each space starts a new word. */
export function sounds(letters: Syllable[]): Sound[] {
  return letters.map(({ letter }, i) => {
    if (letter === SPACE) return { said: SPACE }
    const from = letters.findLastIndex((l, j) => j < i && l.letter === SPACE) + 1
    const end = letters.findIndex((l, j) => j > i && l.letter === SPACE)
    return soundAt(letters.slice(from, end < 0 ? undefined : end), i - from)
  })
}
