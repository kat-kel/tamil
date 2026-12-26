// Checks every file in content/. Run it with: npm run check

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readAlphabet } from './alphabet.ts'
import { pageId, readPage } from './content.ts'

const root = join(import.meta.dirname, '..', 'content')
const ids = new Map<string, string>()
let pages = 0
let problems = 0

function report(name: string, messages: string[]) {
  if (messages.length === 0) return
  problems += messages.length
  console.error(`\n${name}`)
  for (const message of messages) console.error(`  ${message}`)
}

for (const folder of ['building_blocks', 'phrases']) {
  for (const name of readdirSync(join(root, folder)).sort()) {
    if (name.startsWith('.')) continue
    const label = `content/${folder}/${name}`
    if (!name.endsWith('.yaml')) {
      report(label, ['This file is ignored, because its name doesn’t end in .yaml.'])
      continue
    }
    pages++
    const file = join(root, folder, name)
    const messages = readPage(file, readFileSync(file, 'utf8')).problems
    const id = pageId(name)
    const other = id && ids.get(id)
    if (other) messages.push(`${other} has the same name after its number. Each page needs its own.`)
    if (id) ids.set(id, label)
    report(label, messages)
  }
}

report(
  'content/alphabet.yaml',
  readAlphabet(readFileSync(join(root, 'alphabet.yaml'), 'utf8')).problems,
)

if (problems > 0) {
  console.error(`\n${problems} ${problems === 1 ? 'problem' : 'problems'} to fix. Nothing was published.`)
  process.exit(1)
}
console.log(`All ${pages} pages and the alphabet look good.`)
