// Reads one YAML page from content/, checks it, and turns it into a Section.
// The messages are for people who edit the content, so they avoid technical words.

import { readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import {
  cardKey,
  type Card,
  type Part,
  type Reply,
  type Section,
  type Step,
  type Table,
} from '../src/data/cards.ts'
import { openYaml, type Fields, type Path } from './reader.ts'

export const contentFile = /[\\/]content[\\/](building_blocks|phrases)[\\/][^\\/]+\.yaml$/
const fileName = /^\d+-([a-z][a-z-]*)\.yaml$/

/** “3-wanting.yaml” is the page “wanting”. */
export const pageId = (file: string) => basename(file).match(fileName)?.[1]

/** The most letters that fit on a card in a table of three columns or more. */
const LONGEST = 22

const buildingBlockIds = (file: string) =>
  readdirSync(join(dirname(dirname(file)), 'building_blocks')).flatMap((name) => pageId(name) ?? [])

export function readPage(file: string, text: string): { section?: Section; problems: string[] } {
  const yaml = openYaml(text)
  if (yaml.unreadable) return { problems: yaml.unreadable }
  const { contents, problem, fields, words, maybe, list } = yaml

  /** One side of a card: its text, or a “text:” and a “note:” under its label. */
  function side(from: Fields, label: string, path: Path): { text: string; note?: string } {
    const value = from[label]
    if (typeof value !== 'object' || value === null) return { text: words(from, label, path) }
    const at = [...path, label]
    const inside = fields(value, at, ['text'], ['note'])
    return { text: words(inside, 'text', at), note: maybe(inside, 'note', at) }
  }

  /** Checks Tamil in Latin letters. */
  function latin(text: string, path: Path): string {
    const odd = [...new Set(text.match(/[^a-zA-ZāēīōūḍṭĀĒĪŌŪḌṬ _.,!?-]/g) ?? [])]
    if (odd.length > 0) {
      problem(
        path,
        `“${text}” has ${odd.map((letter) => `“${letter}”`).join(' and ')}, which this app doesn’t use in Tamil. ` +
          'Use plain letters, ā ē ī ō ū, ḍ and ṭ.',
      )
    }
    return text
  }

  /** Checks Tamil in Tamil script. */
  function tamilScript(text: string, path: Path): string {
    if (text && !/^[\u0B80-\u0BFF _.,!?]*[\u0B80-\u0BFF][\u0B80-\u0BFF _.,!?]*$/.test(text)) {
      problem(path, `“${text}” should be in Tamil script only, such as இங்க.`)
    }
    return text
  }

  function card(value: unknown, path: Path, extra: string[] = []): Card {
    const from = fields(value, path, [...extra, 'english', 'tamil'], ['script', 'meaning'])
    const { text: en, note: enNote } = side(from, 'english', path)
    const { text: ta, note: taNote } = side(from, 'tamil', path)
    latin(ta, [...path, 'tamil'])
    const script = tamilScript(maybe(from, 'script', path) ?? '', [...path, 'script'])
    const count = (text: string) => text.trim().split(/\s+/).length
    if (script && ta && count(script) !== count(ta)) {
      problem(
        [...path, 'script'],
        `“${ta}” and “${script}” need the same number of words, because each word of script goes above its own Tamil word.`,
      )
    }
    const lit = maybe(from, 'meaning', path)
    if (lit) {
      const [taCount, litCount] = [count(ta), count(lit)]
      if (ta && taCount !== litCount) {
        problem(
          [...path, 'meaning'],
          `“${en}” has ${taCount} Tamil ${taCount === 1 ? 'word' : 'words'} but ${litCount} in its meaning. ` +
            'They must match. For a meaning of two words, join them with _ as in there_is.',
        )
      }
    } else if (ta.includes('-')) {
      problem([...path, 'tamil'], `“${ta}” has a hyphen, which only works on a card with a “meaning:”.`)
    }
    return {
      en,
      ta: ta.replaceAll('-', ''),
      ...(script && { script }),
      ...(lit && { gloss: { ta, lit } }),
      ...(enNote && { enNote }),
      ...(taNote && { taNote }),
    }
  }

  function step(value: unknown, path: Path): Step {
    const from = card(value, path, ['change'])
    return { change: words((value ?? {}) as Fields, 'change', path), ...from }
  }

  function noRepeats(cards: Card[], path: Path) {
    const seen = new Set<string>()
    for (const item of cards) {
      if (item.en && seen.has(cardKey(item))) problem(path, `“${item.en}” is in this set of cards twice.`)
      seen.add(cardKey(item))
    }
    return cards
  }

  function cards(from: Fields, label: string, path: Path): Card[] {
    return noRepeats(list(from, label, path, (item, at) => card(item, at)), [...path, label])
  }

  function table(from: Fields, path: Path): Table & { cards: Card[] } {
    const columns = list(from, 'columns', path, (item, at) => {
      const column = fields(item, at, ['title'], ['hint'])
      const hint = maybe(column, 'hint', at)
      return { title: words(column, 'title', at), ...(hint && { hint }) }
    })
    const all: Card[] = []
    const rows = list(from, 'rows', path, (item, at) => {
      const row = fields(item, at, ['cards'], ['heading', 'label', 'hint'])
      const inRow = list(row, 'cards', at, (value, cardAt) => {
        const item = card(value, cardAt)
        if (columns.length < 3) return item
        for (const [label, text] of [
          ['english', item.en],
          ['tamil', item.ta],
        ]) {
          if (text.length <= LONGEST) continue
          problem(
            [...cardAt, label],
            `“${text}” is too long for a table with ${columns.length} columns. ` +
              `Keep it to ${LONGEST} letters and spaces, and move any extra words to a note.`,
          )
        }
        return item
      })
      if (inRow.length !== columns.length) {
        problem(at, `this row has ${inRow.length} cards, but the table has ${columns.length} columns.`)
      }
      all.push(...inRow)
      const group = maybe(row, 'heading', at)
      const title = maybe(row, 'label', at)
      const hint = maybe(row, 'hint', at)
      return { ...(group && { group }), ...(title && { title }), ...(hint && { hint }) }
    })
    const labels = maybe(from, 'row labels', path)
    if (labels && labels !== 'left' && labels !== 'above') {
      problem([...path, 'row labels'], '“row labels:” can be left or above.')
    }
    return {
      columns,
      rows,
      ...(labels === 'left' && { sideTitles: true }),
      cards: noRepeats(all, [...path, 'rows']),
    }
  }

  const tableLabels = ['columns', 'rows']

  function part(value: unknown, path: Path): Part {
    const from = fields(
      value,
      path,
      ['title', 'rule', 'build', 'sentences'],
      ['see also', 'table of new words', 'new words'],
    )
    const setPath = [...path, 'table of new words']
    const set = from['table of new words']
    const seeAlso = maybe(from, 'see also', path)
    if (seeAlso && !buildingBlockIds(file).includes(seeAlso)) {
      problem(
        [...path, 'see also'],
        `there is no building block called “${seeAlso}”. Use one of: ${buildingBlockIds(file).join(', ')}.`,
      )
    }
    return {
      title: words(from, 'title', path),
      rule: words(from, 'rule', path),
      ...(set !== undefined && {
        set: table(fields(set, setPath, tableLabels, ['row labels']), setPath),
      }),
      ...('new words' in from && { words: cards(from, 'new words', path) }),
      build: list(from, 'build', path, step),
      cards: cards(from, 'sentences', path),
      ...(seeAlso && { seeAlso }),
    }
  }

  function reply(value: unknown, path: Path): Reply {
    const plain = (from: Fields, at: Path): Card => ({
      en: words(from, 'english', at),
      ta: latin(words(from, 'tamil', at), [...at, 'tamil']),
    })
    const from = fields(value, path, ['tamil', 'english', 'answers'])
    return {
      ask: plain(from, path),
      answers: list(from, 'answers', path, (item, at) =>
        plain(fields(item, at, ['tamil', 'english']), at),
      ),
    }
  }

  function lesson(id: string): Section {
    const from = fields(contents, [], ['title', 'subtitle', 'parts'], ['replies'])
    const parts = list(from, 'parts', [], part)
    return {
      id,
      title: words(from, 'title', []),
      subtitle: words(from, 'subtitle', []),
      parts,
      ...('replies' in from && { replies: list(from, 'replies', [], reply) }),
    }
  }

  function buildingBlock(id: string): Section {
    const from = fields(contents, [], ['title', 'subtitle', 'tables'], ['notes'])
    const count = Array.isArray(from.tables) ? from.tables.length : 0
    const named = count > 1 ? ['title', 'rule'] : []
    const sets = list(from, 'tables', [], (value, at) => {
      const item = fields(value, at, [...named, ...tableLabels], ['row labels'])
      return { title: words(item, 'title', at), rule: words(item, 'rule', at), ...table(item, at) }
    })
    const notes = list(from, 'notes', [], (item, at) => {
      if (typeof item === 'string' && item.trim()) return item.normalize('NFC')
      problem(at, 'each note needs text after its dash. If the text has a colon, put >- after the dash and the text below it.')
      return ''
    })
    const page = {
      id,
      title: words(from, 'title', []),
      subtitle: words(from, 'subtitle', []),
      ...(notes.length > 0 && { notes }),
    }
    if (sets.length !== 1) return { ...page, sets }
    const { title: _title, rule: _rule, ...only } = sets[0]
    return { ...page, table: only }
  }

  const id = pageId(file)
  if (!id) {
    return {
      problems: ['The file name should be a number, a dash and a name in small letters, such as 3-wanting.yaml.'],
    }
  }
  const section = basename(dirname(file)) === 'phrases' ? lesson(id) : buildingBlock(id)
  const problems = yaml.problems()
  return problems.length > 0 ? { problems } : { section, problems }
}
