// Checks content/alphabet.yaml. Run it with: npm run check

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readAlphabet } from './alphabet.ts'

const file = join(import.meta.dirname, '..', 'content', 'alphabet.yaml')
const { problems } = readAlphabet(readFileSync(file, 'utf8'))

if (problems.length > 0) {
  console.error('\ncontent/alphabet.yaml')
  for (const problem of problems) console.error(`  ${problem}`)
  console.error(
    `\n${problems.length} ${problems.length === 1 ? 'problem' : 'problems'} to fix. Nothing was published.`,
  )
  process.exit(1)
}
console.log('The alphabet looks good.')
