// Reads content/alphabet.yaml, checks it, and turns it into the help shown with each letter.
// The file is a form to fill in: every label is already there, and any of them can be blank.

import { family, roots, vowels, type Letter } from '../src/data/alphabet.ts'
import type { AlphabetHelp } from '../src/data/help.ts'
import { lettersOf } from '../src/data/translit.ts'
import { openYaml, type Fields, type Path } from './reader.ts'

export const alphabetFile = /[\\/]content[\\/]alphabet\.yaml$/

/** A letter is labelled with its sound too: “கீ kī”. */
const label = ({ letter, sound }: Letter) => `${letter} ${sound}`

/** A root’s heading names its row as the table in the app does, with the dot: “row க் k”. */
const rowLabel = (root: Letter) => `row ${label(family(root)[0])}`

export function readAlphabet(text: string): { help?: AlphabetHelp; problems: string[] } {
  const yaml = openYaml(text)
  if (yaml.unreadable) return { problems: yaml.unreadable }
  const { contents, problem, fields, words } = yaml
  const help: AlphabetHelp = { letters: {}, examples: {} }

  /** The labels under one heading. They can all be left out or left blank. */
  function form(value: unknown, path: Path, labels: string[]): Fields {
    if (value === undefined || value === null) return {}
    const filled = Object.entries(fields(value, path, [], labels)).filter(([, v]) => v !== null)
    return Object.fromEntries(filled)
  }

  const maybe = (from: Fields, name: string, path: Path) =>
    name in from ? words(from, name, path) : undefined

  /** “g or h” is two sounds. */
  function soundsIn(from: Fields, name: string, path: Path): string[] | undefined {
    const found = maybe(from, name, path)?.split(' or ')
    if (found?.some((sound) => !/^[a-zāēīōūñṅṇṉṟṭḍḷṣ]+$/.test(sound))) {
      problem([...path, name], `“${name}:” should only have sounds after it, such as g or h.`)
    }
    return found
  }

  /** “கீழே = below” is a word and its meaning. */
  function example(letter: string, from: Fields, name: string, path: Path) {
    const line = maybe(from, name, path)
    if (!line) return
    const [word, ...rest] = line.split('=').map((side) => side.trim())
    const english = rest.join('=')
    const inWord = lettersOf(word)
    const wrong = (message: string) => problem([...path, name], message)
    if (!word || !english) {
      wrong(`“${line}” should be a word, an equals sign and its meaning, such as கீழே = below.`)
    } else if (!inWord) {
      wrong(`“${word}” should only have Tamil letters in it.`)
    } else if (!inWord.some((part) => part.letter + part.sign === letter)) {
      wrong(`“${word}” doesn’t have “${letter}” in it.`)
    }
    help.examples[letter] = { word, english }
  }

  const file = form(contents, [], [...vowels.map(label), ...roots.map(rowLabel)])

  for (const vowel of vowels) {
    const path = [label(vowel)]
    const from = form(file[path[0]], path, ['how to say it', 'a word that uses it'])
    const hint = maybe(from, 'how to say it', path)
    help.letters[vowel.letter] = { ...(hint && { hint }) }
    example(vowel.letter, from, 'a word that uses it', path)
  }

  for (const root of roots) {
    const path = [rowLabel(root)]
    const forms = family(root)
    const from = form(file[path[0]], path, [
      'how to say it',
      'at the start of a word',
      'inside a word',
      'a word that uses',
    ])
    const hint = maybe(from, 'how to say it', path)
    const start = soundsIn(from, 'at the start of a word', path)
    const inside = soundsIn(from, 'inside a word', path)
    help.letters[root.letter] = {
      ...(hint && { hint }),
      ...(start && { start }),
      ...(inside && { inside }),
    }

    const under = [...path, 'a word that uses']
    const examples = form(from['a word that uses'], under, forms.map(label))
    for (const each of forms) example(each.letter, examples, label(each), under)
  }

  const problems = yaml.problems()
  return problems.length > 0 ? { problems } : { help, problems }
}
