// Reads one YAML page from content/, checks it, and turns it into a Section.
// The messages are for people who edit the content, so they avoid technical words.

import { readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { isNode, LineCounter, parseDocument } from 'yaml'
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

type Path = (string | number)[]
type Fields = Record<string, unknown>

export const contentFile = /[\\/]content[\\/](lessons|patterns)[\\/][^\\/]+\.yaml$/
const fileName = /^\d+-([a-z][a-z-]*)\.yaml$/

/** “3-wanting.yaml” is the page “wanting”. */
export const pageId = (file: string) => basename(file).match(fileName)?.[1]

const patternIds = (file: string) =>
  readdirSync(join(dirname(dirname(file)), 'patterns')).flatMap((name) => pageId(name) ?? [])

/** Explains the most likely reason that a line breaks the layout of the file. */
function unreadable(line: string): string {
  const start = `the layout goes wrong at “${line.trim()}”. `
  if (line.includes('\t')) return `${start}It has a tab in it. Use spaces instead.`
  if (/^[\s-]*[a-z ]+: [^"'].*: /.test(line)) {
    return `${start}Text with a colon in it needs straight quotes "…" around all of it.`
  }
  if (/^[\s-]*[a-z ]+: "/.test(line)) return `${start}Check that the quotes "…" open and close.`
  return (
    `${start}Check this line and the one above it: lines that belong together start with the same ` +
    'number of spaces, and each label has a colon and a space after it.'
  )
}

export function readPage(file: string, text: string): { section?: Section; problems: string[] } {
  const lines = new LineCounter()
  const doc = parseDocument(text, { lineCounter: lines })
  if (doc.errors.length > 0) {
    // One slip often causes many errors further down, so only the first is useful.
    const { line } = lines.linePos(Math.min(...doc.errors.map((error) => error.pos[0])))
    return { problems: [`Line ${line}: ${unreadable(text.split('\n')[line - 1] ?? '')}`] }
  }

  const found: { line: number; message: string }[] = []

  function problem(path: Path, message: string) {
    // If the label itself is missing, point to whatever it should be in.
    let node: unknown
    for (let end = path.length; end >= 0 && !isNode(node); end--) {
      node = end > 0 ? doc.getIn(path.slice(0, end), true) : doc.contents
    }
    const start = isNode(node) ? (node.range?.[0] ?? 0) : 0
    found.push({ line: lines.linePos(start).line, message })
  }

  /** Checks that `value` has only these labels, and all of the required ones. */
  function fields(value: unknown, path: Path, required: string[], optional: string[] = []): Fields {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      problem(path, `expected labels here, such as “${required[0]}:”.`)
      return {}
    }
    const known = [...required, ...optional]
    for (const label of Object.keys(value)) {
      if (!known.includes(label)) {
        problem([...path, label], `“${label}:” isn’t a label I know here. Use: ${known.join(', ')}.`)
      }
    }
    for (const label of required) {
      if (!(label in value)) problem(path, `“${label}:” is missing.`)
    }
    return value as Fields
  }

  function words(from: Fields, label: string, path: Path): string {
    const value = from[label]
    if (value === undefined) return ''
    if (typeof value === 'string' && value.trim()) return value.normalize('NFC')
    if (typeof value === 'number') return String(value)
    problem([...path, label], `“${label}:” needs some text after it.`)
    return ''
  }

  const maybe = (from: Fields, label: string, path: Path) =>
    label in from ? words(from, label, path) : undefined

  function list<T>(from: Fields, label: string, path: Path, read: (item: unknown, at: Path) => T) {
    const value = from[label]
    if (value === undefined) return []
    if (Array.isArray(value) && value.length > 0) {
      return value.map((item, i) => read(item, [...path, label, i]))
    }
    problem([...path, label], `“${label}:” needs a list under it, with a dash before each item.`)
    return []
  }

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
    const from = fields(doc.toJS(), [], ['title', 'summary', 'parts'], ['replies'])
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
    const from = fields(doc.toJS(), [], ['title', 'summary', 'how it works', 'tables'])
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
  if (found.length === 0) return { section, problems: [] }
  return {
    problems: found
      .sort((a, b) => a.line - b.line)
      .map(({ line, message }) => `Line ${line}: ${message}`),
  }
}
