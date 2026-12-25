import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { family, letterLink, signs, vowels, type Letter } from '../data/alphabet'
import { tierOf, type Tier } from '../data/frequency'
import { TamilLetter } from './TamilLetter'

// ஃ never combines with a root, so it has no column.
const columns = vowels.slice(0, signs.length)

// Blue draws the eye to the letters worth learning first, and the rare ones fade back.
const heatLook: Record<Tier, string> = {
  'very common': 'bg-heat-high',
  common: 'bg-heat-mid',
  uncommon: '',
  rare: 'opacity-50',
}

// A cell is 1px tall, which lets the link in it fill the cell.
const cellBox = 'h-px border-r border-b border-line p-0 font-normal'

/**
 * Slides the matrix sideways so that a letter is in the middle of it, or as near as it gets. The
 * page stays where it is, which `scrollIntoView` would not do. The frozen roots never move.
 */
export function centreOn(cell: Element, behavior: ScrollBehavior = 'instant') {
  const box = cell.closest('#matrix')
  if (!box || cell.closest('tbody th')) return
  // The roots cover the left edge, so the middle is of what is left.
  const left = parseFloat(getComputedStyle(box).scrollPaddingLeft) || 0
  const right = parseFloat(getComputedStyle(box).scrollPaddingRight) || 0
  const room = box.clientWidth - left - right
  const from = cell.getBoundingClientRect().left - box.getBoundingClientRect().left - box.clientLeft
  box.scrollTo({
    left: box.scrollLeft + from - left - (room - cell.clientWidth) / 2,
    behavior,
  })
}

type Props = {
  /** The rows to show. */
  roots: Letter[]
  showLatin: boolean
  /** Colour each letter by how often it is written. */
  heat: boolean
  /** The letter that is open in the popup. */
  open?: string
}

/**
 * Roots down the side, vowels across the top, and every combination where they meet.
 * Each one opens in a popup, and stays lit and in the middle while it is open.
 */
export function AlphabetMatrix({ roots, showLatin, heat, open }: Props) {
  const box = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    box.current!.scrollTop = 0
  }, [roots])

  const lit = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (lit.current) centreOn(lit.current, still ? 'instant' : 'smooth')
  }, [open])

  function cell({ letter, sound }: Letter, drawn: ReactNode = letter, scrollMargin = '') {
    const here = letter === open
    const tier = heat ? tierOf(letter) : undefined
    const colour = here ? 'bg-accent text-on-accent' : `text-inherit ${tier ? heatLook[tier] : ''}`
    return (
      <a
        ref={here ? lit : undefined}
        className={`group flex h-full w-full min-w-14 flex-col items-center px-1 py-1 whitespace-nowrap no-underline focus-visible:-outline-offset-2 ${scrollMargin} ${colour}`}
        aria-current={here || undefined}
        href={letterLink(letter)}
        title={heat ? `${letter}` : undefined}
      >
        <span className="text-xl" lang="ta">
          {drawn}
        </span>
        <span className={showLatin || here ? 'text-sm' : 'invisible text-sm'} lang="ta-Latn">
          {sound}
        </span>
        {/* Told to screen readers too, so the colour isn't the only way to know. */}
        {tier && <span className="sr-only">, {tier}</span>}
      </a>
    )
  }

  // The vowels freeze against this box, not the page, so they only stay put if the box is what
  // scrolls down. That takes a height limit, which leaves some page to scroll by on a small screen.
  return (
    <div
      ref={box}
      id="matrix"
      className="scroll-pt-14 scroll-pr-4 scroll-pl-14 overflow-auto overscroll-x-contain rounded-xl border border-line bg-surface compact:max-h-[80svh] roomy:min-w-0 roomy:flex-1"
      role="region"
      aria-label="Roots and vowels"
      tabIndex={0}
    >
      <table className="w-full border-separate border-spacing-0">
        {/* Letters scroll behind the roots, the roots behind the vowels, and both behind the corner. */}
        <thead>
          <tr>
            <td className={`${cellBox} sticky top-0 left-0 z-3 bg-back`} />
            {columns.map((vowel) => (
              <th key={vowel.letter} scope="col" className={`${cellBox} sticky top-0 z-2 bg-back`}>
                {cell(vowel, vowel.letter, '-scroll-mt-14')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* The first form has the dot, which is the root with no vowel. It names the row. */}
          {roots.map(family).map(([root, ...forms]) => (
            <tr key={root.letter}>
              <th scope="row" className={`${cellBox} sticky left-0 z-1 bg-back`}>
                {cell(root, <TamilLetter form={root} />, '-scroll-ml-14')}
              </th>
              {forms.map((form) => (
                <td key={form.letter} className={cellBox}>
                  {cell(form, <TamilLetter form={form} />)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
