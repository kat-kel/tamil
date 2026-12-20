// Reads one YAML page from content/, checks it, and turns it into a Section.
// The messages are for people who edit the content, so they avoid technical words.

import { readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import {
  cardKey,
  unique,
  type Card,
  type Part,
  type Reply,
  type Section,
  type Step,
  type Table,
} from '../src/data/cards.ts'
import { openYaml, type Fields, type Path } from './reader.ts'

export const contentFile = /[\\/]content[\\/](lessons|patterns)[\\/][^\\/]+\.yaml$/
const fileName = /^\d+-([a-z][a-z-]*)\.yaml$/

/** “3-wanting.yaml” is the page “wanting”. */
export const pageId = (file: string) => basename(file).match(fileName)?.[1]

const patternIds = (file: string) =>
  readdirSync(join(dirname(dirname(file)), 'patterns')).flatMap((name) => pageId(name) ?? [])

export function readPage(file: string, text: string): { section?: Section; problems: string[] } {
  const yaml = openYaml(text)
  if (yaml.unreadable) return { problems: yaml.unreadable }
  const { contents, problem, fields, words, maybe, list } = yaml

  function tamil(from: Fields, path: Path): string {
    const text = words(from, 'tamil', path)
    const odd = [...new Set(text.match(/[^a-zA-ZāēīōūḍṭĀĒĪŌŪḌṬ .,!?-]/g) ?? [])]
    if (odd.length > 0) {
      problem(
        [...path, 'tamil'],
        `“${text}” has ${odd.map((letter) => `“${letter}”`).join(' and ')}, which this app doesn’t use in Tamil. ` +
          'Use plain letters, ā ē ī ō ū, ḍ and ṭ.',
      )
    }
    return text
  }

  function card(value: unknown, path: Path, extra: string[] = []): Card {
    const from = fields(value, path, [...extra, 'english', 'tamil'], ['meaning', 'note'])
    const en = words(from, 'english', path)
    const ta = tamil(from, path)
    const lit = maybe(from, 'meaning', path)
    const note = maybe(from, 'note', path)
    if (lit) {
      const [taCount, litCount] = [ta, lit].map((t) => t.trim().split(/\s+/).length)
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
      ...(lit && { gloss: { ta, lit } }),
      ...(note && { note }),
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
      const inRow = list(row, 'cards', at, (value, cardAt) => card(value, cardAt))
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
    if (seeAlso && !patternIds(file).includes(seeAlso)) {
      problem(
        [...path, 'see also'],
        `there is no pattern called “${seeAlso}”. Use one of: ${patternIds(file).join(', ')}.`,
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
    const side = (from: Fields, at: Path): Card => ({
      en: words(from, 'english', at),
      ta: tamil(from, at),
    })
    const from = fields(value, path, ['tamil', 'english', 'answers'])
    return {
      ask: side(from, path),
      answers: list(from, 'answers', path, (item, at) =>
        side(fields(item, at, ['tamil', 'english']), at),
      ),
    }
  }

  function lesson(id: string): Section {
    const from = fields(contents, [], ['title', 'summary', 'parts'], ['replies'])
    const parts = list(from, 'parts', [], part)
    return {
      id,
      title: words(from, 'title', []),
      pattern: words(from, 'summary', []),
      parts,
      ...('replies' in from && { replies: list(from, 'replies', [], reply) }),
      cards: unique(
        parts.flatMap((p) => [...(p.set?.cards ?? []), ...(p.words ?? []), ...p.build, ...p.cards]),
      ),
    }
  }

  function pattern(id: string): Section {
    const from = fields(contents, [], ['title', 'summary', 'how it works', 'tables'])
    const count = Array.isArray(from.tables) ? from.tables.length : 0
    const named = count > 1 ? ['title', 'rule'] : []
    const sets = list(from, 'tables', [], (value, at) => {
      const item = fields(value, at, [...named, ...tableLabels], ['row labels'])
      return { title: words(item, 'title', at), rule: words(item, 'rule', at), ...table(item, at) }
    })
    const page = {
      id,
      title: words(from, 'title', []),
      pattern: words(from, 'summary', []),
      help: list(from, 'how it works', [], (line, at) => words({ line }, 'line', at)),
    }
    if (sets.length !== 1) {
      return { ...page, sets, cards: unique(sets.flatMap((set) => set.cards)) }
    }
    const { title: _title, rule: _rule, cards, ...only } = sets[0]
    return { ...page, table: only, cards }
  }

  const id = pageId(file)
  if (!id) {
    return {
      problems: ['The file name should be a number, a dash and a name in small letters, such as 3-wanting.yaml.'],
    }
  }
  const section = basename(dirname(file)) === 'lessons' ? lesson(id) : pattern(id)
  const problems = yaml.problems()
  return problems.length > 0 ? { problems } : { section, problems }
}
