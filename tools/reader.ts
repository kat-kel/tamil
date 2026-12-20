// Reads a YAML file from content/ and keeps a list of its mistakes, with their line numbers.
// The messages are for people who edit the content, so they avoid technical words.

import { isNode, LineCounter, parseDocument } from 'yaml'

export type Path = (string | number)[]
export type Fields = Record<string, unknown>

/** Explains the most likely reason that a line breaks the layout of the file. */
function unreadable(line: string): string {
  const start = `the layout goes wrong at “${line.trim()}”. `
  if (line.includes('\t')) return `${start}It has a tab in it. Use spaces instead.`
  if (/^[\s-]*[\p{L}\p{M} ]+: [^"'].*: /u.test(line)) {
    return `${start}Text with a colon in it needs straight quotes "…" around all of it.`
  }
  if (/^[\s-]*[\p{L}\p{M} ]+: "/u.test(line)) return `${start}Check that the quotes "…" open and close.`
  return (
    `${start}Check this line and the one above it: lines that belong together start with the same ` +
    'number of spaces, and each label has a colon and a space after it.'
  )
}

/** Explains a label that is used twice in one place. In a list, that often means a lost dash. */
function repeated(line: string, text: string): string {
  const label = line.trim().replace(/^- /, '').split(':')[0]
  const dash = /^\s*- /m.test(text) ? ' If this starts a new item, put a dash before its first label.' : ''
  return `“${label}:” is here twice. Keep only one of them.${dash}`
}

/** Opens a file. If its layout is too broken to read, `unreadable` says why. */
export function openYaml(text: string) {
  const lines = new LineCounter()
  const doc = parseDocument(text, { lineCounter: lines })
  if (doc.errors.length > 0) {
    // One slip often causes many errors further down, so only the first is useful.
    const first = doc.errors.reduce((a, b) => (b.pos[0] < a.pos[0] ? b : a))
    const { line } = lines.linePos(first.pos[0])
    const row = text.split('\n')[line - 1] ?? ''
    const why =
      first.code === 'DUPLICATE_KEY'
        ? repeated(row, text)
        : unreadable(row)
    return { unreadable: [`Line ${line}: ${why}`] }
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
    const known = [...required, ...optional]
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      problem(path, `expected labels here, such as “${known[0]}:”.`)
      return {}
    }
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

  /** Every mistake so far, from the top of the file down. */
  const problems = () =>
    found
      .sort((a, b) => a.line - b.line)
      .map(({ line, message }) => `Line ${line}: ${message}`)

  return { contents: doc.toJS() as unknown, problem, fields, words, maybe, list, problems }
}
