import { useEffect, useRef, type ReactNode } from 'react'
import { columns, letterLink, rows, type Letter } from '../data/alphabet'
import { tierOf, type Tier } from '../data/frequency'
import { TamilLetter } from './TamilLetter'

// Blue draws the eye to the letters worth learning first, and the rare ones fade back.
const heatLook: Record<Tier, string> = {
  'very common': 'bg-heat-high',
  common: 'bg-heat-mid',
  uncommon: '',
  rare: 'opacity-50',
}

// Fixed widths, so the vowels line up with the letters, which are in a table of their own.
const slidingTable = 'w-full min-w-182 table-fixed border-separate border-spacing-0'
const widths = (
  <colgroup>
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
  if (!box || !cell || cell.matches('[scope=row]')) return
  box.scrollTo({ left: cell.offsetLeft - (box.clientWidth - cell.offsetWidth) / 2, behavior })
}

type Props = {
  showLatin: boolean
  /** Colour each letter by how often it is written. */
  heat: boolean
  /** The letter that is open in the popup. */
  open?: string
  /** The last letter opened, which stays lit once its popup closes. */
  lit?: string
}

/**
 * Roots down the side, vowels across the top, and every combination where they meet.
 * Each one opens in a popup, and stays in the middle while it is open. It stays lit after, to show
 * where the reader was.
 */
export function AlphabetMatrix({ showLatin, heat, open, lit }: Props) {
  const litCell = useRef<HTMLAnchorElement>(null)
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open && litCell.current) centreOn(litCell.current, still ? 'instant' : 'smooth')
  }, [open])

  function cell({ letter, sound }: Letter, drawn: ReactNode = letter) {
    const here = letter === lit
    const tier = heat ? tierOf(letter) : undefined
    const colour = here ? 'bg-accent text-on-accent' : `text-inherit ${tier ? heatLook[tier] : ''}`
    return (
      <a
        ref={here ? litCell : undefined}
        className={`group relative flex h-full w-full flex-col items-center py-1 whitespace-nowrap no-underline focus-visible:-outline-offset-2 ${colour}`}
        aria-current={letter === open || undefined}
        href={letterLink(letter)}
        title={heat ? `${letter}` : undefined}
      >
        <span className="text-xl" lang="ta">
          {drawn}
        </span>
        <span className={showLatin || here ? 'text-sm' : 'invisible text-sm'} lang="ta-Latn">
          {sound}
        </span>
        {/* Told to screen readers too, so the colour isn't the only way to know. The link is
            `relative` to hold this in, or else it makes the page wider than a phone. */}
        {tier && <span className="sr-only">, {tier}</span>}
      </a>
    )
  }

  // The vowels and the roots each have a table of their own, so that only the letters slide sideways.
  // The vowels slide along with them, and freeze under the page title with the roots behind them.
  return (
    <div
      id="matrix"
      className="overflow-clip rounded-xl border border-line bg-surface roomy:min-w-0 roomy:flex-1"
      role="region"
      aria-label="Roots and vowels"
    >
      <div className="sticky top-title z-1 flex bg-back">
        <div className="w-14 flex-none border-r border-b border-line" />
        <div
          ref={top}
          className="min-w-0 flex-1 overflow-x-hidden"
          onFocus={(e) => e.target.matches(':focus-visible') && centreOn(e.target)}
        >
          <table className={slidingTable}>
            {widths}
            <thead>
              <tr>
                {columns.map((vowel) => (
                  <th key={vowel.letter} scope="col" className={cellBox}>
                    {cell(vowel)}
                  </th>
                ))}
              </tr>
            </thead>
          </table>
        </div>
      </div>
      {/* The scroll margin keeps a letter clear of the title and vowels when the page scrolls to it. */}
      <div className="flex items-start [&_a]:scroll-mt-[calc(var(--spacing-title)+--spacing(16))]">
        <table className="w-14 flex-none table-fixed border-separate border-spacing-0 bg-back">
          <tbody>
            {/* The root with the dot, which is the root with no vowel. It names the row. */}
            {rows.map(([root]) => (
              <tr key={root.letter}>
                <th scope="row" className={cellBox}>
                  {cell(root, <TamilLetter form={root} />)}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
        <div
          id="matrix-letters"
          className="min-w-0 flex-1 scroll-px-4 overflow-x-auto overscroll-x-contain"
          tabIndex={0}
          onScroll={(e) => {
            top.current!.scrollLeft = e.currentTarget.scrollLeft
          }}
        >
          <table className={slidingTable}>
            {widths}
            <tbody>
              {rows.map(([root, ...forms]) => (
                <tr key={root.letter}>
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
    </div>
  )
}
