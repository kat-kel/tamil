import { useEffect, useRef, type ReactNode } from 'react'
import { family, groupStarts, letterLink, roots, signs, vowels, type Letter } from '../data/alphabet'
import { TamilLetter } from './TamilLetter'

// ஃ never combines with a root, so it has no column.
const columns = vowels.slice(0, signs.length)

// The first form has the dot, which is the root with no vowel. It names the row.
const rows = roots.map((root) => family(root))

type Props = {
  showLatin: boolean
  /** The letter that is open in the popup. */
  open?: string
}

/**
 * Roots down the side, vowels across the top, and every combination where they meet.
 * Each one opens in a popup, and stays lit and in view while it is open.
 */
export function AlphabetMatrix({ showLatin, open }: Props) {
  const lit = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    lit.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [open])

  function cell({ letter, sound }: Letter, drawn: ReactNode = letter) {
    const here = letter === open
    return (
      <a
        ref={here ? lit : undefined}
        className={here ? 'lit' : undefined}
        aria-current={here || undefined}
        href={letterLink(letter)}
      >
        <span className="matrix-letter" lang="ta">
          {drawn}
        </span>
        <span className={showLatin || here ? 'latin' : 'latin hidden'} lang="ta-Latn">
          {sound}
        </span>
      </a>
    )
  }

  return (
    <div className="matrix" role="region" aria-label="Roots and vowels" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <td />
            {columns.map((vowel) => (
              <th key={vowel.letter} scope="col">
                {cell(vowel)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([root, ...forms]) => (
            <tr
              key={root.letter}
              className={groupStarts.includes(root.base) ? 'new-group' : undefined}
            >
              <th scope="row">{cell(root, <TamilLetter form={root} />)}</th>
              {forms.map((form) => (
                <td key={form.letter}>{cell(form, <TamilLetter form={form} />)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
