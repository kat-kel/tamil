// Reads content/alphabet.yaml, checks it, and turns it into the example words shown with each letter.
// The file is a form to fill in: every letter is already there, and any of them can be blank.

import {
  dotUses,
  family,
  PULLI,
  roots,
  vowels,
  type DotUse,
} from '../src/data/alphabet.ts'
import type { Example, Examples } from '../src/data/examples.ts'
import { lettersOf } from '../src/data/translit.ts'
import { openYaml, type Path } from './reader.ts'

export const alphabetFile = /[\\/]content[\\/]alphabet\.yaml$/

/** Every letter in the matrix, in its order: the vowels, then each root with every vowel. */
const letters = [...vowels, ...roots.flatMap(family)]

type Syllable = NonNullable<ReturnType<typeof lettersOf>>[number]
const formOf = ({ letter, sign }: Syllable) => letter + sign
const isRoot = (letter = '') => roots.some((root) => root.letter === letter)

/** Whether a word uses a root with the dot in this way, and how to say what was expected. */
const usedAs: Record<DotUse, { test: (word: Syllable[], at: number) => boolean; as: string }> = {
  'at the end of a word': { test: (word, at) => at === word.length - 1, as: 'at the end' },
  doubled: {
    test: (word, at) => word[at + 1]?.letter === word[at].letter,
    as: 'with the same root after it',
  },
  'before another letter': {
    test: (word, at) => isRoot(word[at + 1]?.letter) && word[at + 1].letter !== word[at].letter,
    as: 'with a different root after it',
  },
}

export function readAlphabet(text: string): { examples?: Examples; problems: string[] } {
  const yaml = openYaml(text)
  if (yaml.unreadable) return { problems: yaml.unreadable }
  const { contents, problem, fields, words } = yaml
  const examples: Examples = {}

  if (typeof contents !== 'object' || contents === null || Array.isArray(contents)) {
    problem([], 'expected a letter on each line, such as “கா kā: காய் = vegetable”.')
    return { problems: yaml.problems() }
  }
  const file = contents as Record<string, unknown>
  const known = new Set(letters.map(({ letter }) => letter))
  for (const name of Object.keys(file)) {
    if (!known.has(name)) {
      problem([name], `“${name}:” isn’t a letter of the table. Check the letter.`)
    }
  }

  /** “காய் kāy = vegetable” is a word, how to say it, and its meaning. */
  function example(from: Record<string, unknown>, name: string, path: Path, letter: string, use?: DotUse) {
    const line = words(from, name, path)
    const [tamil, ...rest] = line.split('=').map((side) => side.trim())
    const [word, said = ''] = tamil.split(/\s+/, 2)
    const english = rest.join('=')
    const inWord = lettersOf(word)
    const wrong = (message: string) => problem([...path, name], message)
    if (!word || !said || !english) {
      wrong(
        `“${line}” should be a word, how to say it, an equals sign and its meaning, such as காய் kāy = vegetable.`,
      )
    } else if (!/^[a-zāēīōūñṅṇṉṟṭḍḷṣḵ]+$/.test(said)) {
      wrong(`“${said}” should be how to say “${word}”, in Latin letters such as kāy.`)
    } else if (!inWord) {
      wrong(`“${word}” should only have Tamil letters in it.`)
    } else if (!inWord.some((part) => formOf(part) === letter)) {
      wrong(`“${word}” doesn’t have “${letter}” in it.`)
    } else if (use && !inWord.some((part, i) => formOf(part) === letter && usedAs[use].test(inWord, i))) {
      wrong(`“${word}” doesn’t have “${letter}” ${usedAs[use].as}.`)
    }
    const found: Example = { word, said, english, ...(use && { use }) }
    ;(examples[letter] ??= []).push(found)
  }

  for (const letter of known) {
    const value = file[letter]
    if (value === undefined || value === null) continue
    if (!letter.endsWith(PULLI)) {
      example(file, letter, [], letter)
      continue
    }
    // A root with the dot has a word for each way it is used.
    const uses = fields(value, [letter], [], [...dotUses])
    for (const use of dotUses) {
      if (uses[use] !== undefined && uses[use] !== null) example(uses, use, [letter], letter, use)
    }
  }

  const problems = yaml.problems()
  return problems.length > 0 ? { problems } : { examples, problems }
}
