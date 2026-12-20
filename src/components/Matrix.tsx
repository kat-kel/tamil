import { useState, type ReactNode } from 'react'
import { family, roots, signs, vowels } from '../data/alphabet'
import { Joined } from './Joined'

// ஃ never combines with a root, so it has no column.
const columns = vowels.slice(0, signs.length)

// The first form has the dot, which is the root with no vowel. It names the row.
const rows = roots.map((root) => family(root))

/**
 * Roots down the side, vowels across the top, and every combination where they meet.
 * Picking a cell lights up the root and the vowel it is made of.
 */
export function Matrix({ showLatin }: { showLatin: boolean }) {
  // Row -1 holds the vowels, and column -1 the roots.
  const [picked, setPicked] = useState<{ row: number; col: number } | null>(null)

  function cell(letter: ReactNode, sound: string, row: number, col: number) {
    const here = picked?.row === row && picked.col === col
    const part =
      picked !== null &&
      ((row === -1 && col === picked.col) || (col === -1 && row === picked.row))
    return (
      <button
        type="button"
        className={here || part ? 'lit' : undefined}
        aria-pressed={here}
        onClick={() => setPicked(here ? null : { row, col })}
      >
        <span className="matrix-letter" lang="ta">
          {letter}
        </span>
        <span className={showLatin || here || part ? 'latin' : 'latin hidden'} lang="ta-Latn">
          {sound}
        </span>
      </button>
    )
  }

  return (
    <div className="matrix" role="region" aria-label="Roots and vowels" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <td />
            {columns.map((vowel, col) => (
              <th key={vowel.letter} scope="col">
                {cell(vowel.letter, vowel.sound, -1, col)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([root, ...forms], row) => (
            <tr key={root.letter}>
              <th scope="row">{cell(<Joined form={root} />, root.sound, row, -1)}</th>
              {forms.map((form, col) => (
                <td key={form.letter}>{cell(<Joined form={form} />, form.sound, row, col)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
