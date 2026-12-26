import { useEffect, useRef, type ReactNode } from 'react'
import { family, letterLink, roots, signs, vowels, type Letter } from '../data/alphabet'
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

// Fixed widths, so the vowels line up with the letters, which are in a table of their own.
const tableBox = 'w-full min-w-196 table-fixed border-separate border-spacing-0'
const widths = (
  <colgroup>
    <col className="w-14" />
    <col span={columns.length - 1} />
    {/* The au letters are the widest. */}
    <col className="w-19" />
  </colgroup>
)

// A cell is 1px tall, which lets the link in it fill the cell.
const cellBox = 'h-px border-r border-b border-line p-0 font-normal'

/**
 * Slides the matrix sideways so that a letter is in the middle of it, or as near as it gets. The
 * page stays where it is, which `scrollIntoView` would not do. The frozen roots never move.
 */
export function centreOn(link: Element, behavior: ScrollBehavior = 'instant') {
  const box = document.querySelector('#matrix-letters')
  const cell = link.closest<HTMLElement>('th, td')
  if (!box || !cell || cell.closest('tbody th')) return
  // The roots cover the left edge, so the middle is of what is left.
  const left = parseFloat(getComputedStyle(box).scrollPaddingLeft) || 0
  const right = parseFloat(getComputedStyle(box).scrollPaddingRight) || 0
  const room = box.clientWidth - left - right
  box.scrollTo({ left: cell.offsetLeft - left - (room - cell.offsetWidth) / 2, behavior })
}

type Props = {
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
export function AlphabetMatrix({ showLatin, heat, open }: Props) {
  const lit = useRef<HTMLAnchorElement>(null)
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (lit.current) centreOn(lit.current, still ? 'instant' : 'smooth')
  }, [open])

  function cell(
    { letter, sound }: Letter,
    drawn: ReactNode = letter,
    scrollMargin = 'scroll-mt-16',
  ) {
    const here = letter === open
    const tier = heat ? tierOf(letter) : undefined
    const colour = here ? 'bg-accent text-on-accent' : `text-inherit ${tier ? heatLook[tier] : ''}`
    return (
      <a
        ref={here ? lit : undefined}
        className={`group flex h-full w-full flex-col items-center py-1 whitespace-nowrap no-underline focus-visible:-outline-offset-2 ${scrollMargin} ${colour}`}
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

  // The vowels freeze against the page, which they can't do inside a box that scrolls sideways. So
  // they have a table of their own, which slides along with the letters.
  return (
    <div
      id="matrix"
      className="overflow-clip rounded-xl border border-line bg-surface roomy:min-w-0 roomy:flex-1"
      role="region"
      aria-label="Roots and vowels"
    >
      <div
        ref={top}
        className="sticky top-0 z-2 overflow-x-hidden"
        onFocus={(e) => e.target.matches(':focus-visible') && centreOn(e.target)}
      >
        <table className={tableBox}>
          {widths}
          <thead>
            <tr>
              <td className={`${cellBox} sticky left-0 z-1 bg-back`} />
              {columns.map((vowel) => (
                <th key={vowel.letter} scope="col" className={`${cellBox} bg-back`}>
                  {cell(vowel, vowel.letter, '')}
                </th>
              ))}
            </tr>
          </thead>
        </table>
      </div>
      <div
        id="matrix-letters"
        className="scroll-pr-4 scroll-pl-14 overflow-x-auto overscroll-x-contain"
        tabIndex={0}
        onScroll={(e) => {
          top.current!.scrollLeft = e.currentTarget.scrollLeft
        }}
      >
        <table className={tableBox}>
          {widths}
          <tbody>
            {/* The first form has the dot, which is the root with no vowel. It names the row. */}
            {roots.map(family).map(([root, ...forms]) => (
              <tr key={root.letter}>
                <th scope="row" className={`${cellBox} sticky left-0 z-1 bg-back`}>
                  {cell(root, <TamilLetter form={root} />, 'scroll-mt-16 -scroll-ml-14')}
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
    </div>
  )
}
