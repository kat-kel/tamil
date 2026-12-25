// Counts how often each letter of the matrix is written in a Wikipedia dump, and how many words have it.
// Run it with: node tools/count-letters.ts <dump.xml.bz2> [output.json]
// The dump comes from https://dumps.wikimedia.org/tawiki/latest/ (tawiki-latest-pages-articles.xml.bz2).

import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { family, roots, signs, vowels, PULLI } from '../src/data/alphabet.ts'

const [dump, out = join(import.meta.dirname, '..', 'src', 'data', 'frequency.json')] = process.argv.slice(2)
if (!dump) {
  console.error('Usage: node tools/count-letters.ts <dump.xml.bz2> [output.json]')
  process.exit(1)
}

// Every letter that has a cell in the app, in the order of the matrix, each starting at zero.
const letters = [...vowels, ...roots.flatMap(family)].map(({ letter }) => letter)
/** How many times each letter is written. */
const written = new Map(letters.map((letter) => [letter, 0]))
/** How many words have each letter in them, however many times. */
const inWords = new Map(letters.map((letter) => [letter, 0]))
let words = 0

const rootLetters = new Set(roots.map(({ letter }) => letter))
// The empty sign is the built-in “a”, which is a root with nothing after it.
const signMarks = new Set(signs.map(([sign]) => sign).filter(Boolean))
/** Anything Tamil that has no cell: stray marks, ஶ, digits and so on. */
const unplaced = new Map<string, number>()

function bump(map: Map<string, number>, letter: string) {
  map.set(letter, (map.get(letter) ?? 0) + 1)
}

/** Counts the letters in one word. A root and what follows it make one letter. */
function countWord(word: string) {
  const marks = [...word]
  const found = new Set<string>()
  for (let i = 0; i < marks.length; i++) {
    const mark = marks[i]
    if (rootLetters.has(mark)) {
      const next = marks[i + 1]
      if (next === PULLI || signMarks.has(next)) {
        found.add(mark + next)
        bump(written, mark + next)
        i++
      } else {
        found.add(mark)
        bump(written, mark)
      }
    } else if (written.has(mark)) {
      found.add(mark)
      bump(written, mark)
    } else bump(unplaced, mark)
  }
  // A run of Tamil digits or stray marks isn't a word.
  if (!found.size) return
  words++
  for (const letter of found) bump(inWords, letter)
}

/** Counts every word in a stretch of text: each run of Tamil marks is one word. */
function count(text: string) {
  // Some texts keep ொ as two marks and some as one. NFC makes them one.
  for (const word of text.normalize('NFC').match(/[\u0B80-\u0BFF]+/g) ?? []) countWord(word)
}

/** Takes out the wiki markup that would put words in the count that nobody reads as text. */
function clean(wikitext: string) {
  let text = wikitext
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(ref|gallery|math|syntaxhighlight|source|code|nowiki|timeline)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, '')
  // Templates and tables hold settings and file names. Take out the innermost first.
  for (let before = ''; before !== text; ) {
    before = text
    text = text.replace(/\{\{[^{}]*\}\}/g, '')
  }
  return text
    .replace(/\[\[(?:file|image|படிமம்|படம்|category|பகுப்பு|[a-z-]{2,12}):[^\]]*\]\]/gi, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/^[{|!].*$/gm, '')
}

const entities: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&amp;': '&' }
const decode = (text: string) => text.replace(/&(?:lt|gt|quot|apos|amp);/g, (found) => entities[found])

let articles = 0
let redirects = 0
let buffer = ''

function page(xml: string) {
  if (!xml.includes('<ns>0</ns>')) return
  if (xml.includes('<redirect')) return redirects++
  const text = /<text[^>]*>([\s\S]*?)<\/text>/.exec(xml)?.[1]
  if (!text) return
  articles++
  count(clean(decode(text)))
}

// bzip2 is on macOS and most Linux systems, and it keeps the whole dump out of memory.
const bunzip = spawn('bzip2', ['-dc', dump], { stdio: ['ignore', 'pipe', 'inherit'] })
bunzip.stdout.setEncoding('utf8')
bunzip.stdout.on('data', (chunk: string) => {
  buffer += chunk
  for (let end; (end = buffer.indexOf('</page>')) !== -1; ) {
    page(buffer.slice(0, end))
    buffer = buffer.slice(end + 7)
    if (articles % 20000 === 0 && articles) process.stderr.write(`${articles} articles\r`)
  }
})
bunzip.on('close', (code) => {
  if (code !== 0) {
    console.error(`bzip2 stopped with code ${code}.`)
    process.exit(1)
  }
  const total = [...written.values()].reduce((sum, n) => sum + n, 0)
  const result = {
    source: 'Tamil Wikipedia, articles only',
    dump: dump.split('/').at(-1),
    articles,
    /** All the words counted. A letter's share is how many of them have it. */
    words,
    letters: total,
    inWords: Object.fromEntries(inWords),
    written: Object.fromEntries(written),
  }
  writeFileSync(out, JSON.stringify(result, null, 1) + '\n')
  console.error(
    `\n${articles} articles, ${redirects} redirects skipped, ${words} words, ${total} letters. Written to ${out}`,
  )
  const left = [...unplaced].sort((a, b) => b[1] - a[1])
  console.error(`Tamil marks with no cell (${left.length}):`, left.map(([m, n]) => `${m} ${n}`).join(', '))
})
