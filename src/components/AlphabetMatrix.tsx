import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { family, letterLink, signs, vowels, type Letter } from '../data/alphabet'
import { TamilLetter } from './TamilLetter'

// ஃ never combines with a root, so it has no column.
const columns = vowels.slice(0, signs.length)

/**
 * Moves the matrix and the page so that a letter is in the middle of the screen, or as near as it
 * gets. The frozen vowels only move sideways, and the frozen roots only up and down.
 */
export function centreOn(cell: Element, behavior: ScrollBehavior = 'instant') {
  cell.scrollIntoView({
    block: cell.closest('thead') ? 'nearest' : 'center',
    inline: cell.closest('tbody th') ? 'nearest' : 'center',
    behavior,
  })
}

type Props = {
  /** The rows to show. */
  roots: Letter[]
  showLatin: boolean
  /** The letter that is open in the popup. */
  open?: string
}

/**
 * Roots down the side, vowels across the top, and every combination where they meet.
 * Each one opens in a popup, and stays lit and in the middle while it is open.
 */
export function AlphabetMatrix({ roots, showLatin, open }: Props) {
  const box = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    box.current!.scrollTop = 0
  }, [roots])

  const lit = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (lit.current) centreOn(lit.current, still ? 'instant' : 'smooth')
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
    <div ref={box} className="matrix" role="region" aria-label="Roots and vowels" tabIndex={0}>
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
          {/* The first form has the dot, which is the root with no vowel. It names the row. */}
          {roots.map(family).map(([root, ...forms]) => (
            <tr key={root.letter}>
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
