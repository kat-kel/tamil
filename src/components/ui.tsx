import { clsx, type ClassValue } from 'clsx'
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ElementType,
  type ReactNode,
} from 'react'
import { twMerge } from 'tailwind-merge'

/**
 * A big number, rounded for people to read: 24.4 is “24”, 276,576 is “280,000” and 4.6 is “5”.
 * Two significant figures are plenty, and below ten it is a whole number.
 */
export const roughly = (n: number) =>
  (n < 10 ? Math.round(n) : Number(n.toPrecision(2))).toLocaleString('en')

/** Joins class names, and lets a later one win over an earlier one that sets the same thing. */
export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes))

const looks = {
  /** A small bordered button, which turns yellow when it is the one picked. */
  chip: 'rounded-lg border border-line bg-surface px-3 py-1.5 aria-[current=page]:border-primary aria-[current=page]:bg-accent aria-[current=page]:text-on-accent aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-on-accent',
  /** The main thing to do on a page. */
  accent:
    'inline-block rounded-lg border border-transparent bg-accent px-5 py-2.5 font-semibold text-on-accent hover:border-primary',
}

type Look = { look?: keyof typeof looks }

export function Button({
  look = 'chip',
  type = 'button',
  className,
  ...props
}: ComponentProps<'button'> & Look) {
  return <button type={type} className={cn(looks[look], className)} {...props} />
}

/** As many columns of the same width as fit. */
export function CardGrid({
  as: Tag = 'div',
  className,
  ...props
}: ComponentProps<'div'> & { as?: ElementType }) {
  return (
    <Tag
      className={cn(
        'grid grid-cols-[repeat(auto-fill,minmax(min(14rem,100%),1fr))] gap-3',
        className,
      )}
      {...props}
    />
  )
}

/**
 * Whether a sticky element is stuck to the top of the screen. It counts as stuck once its top edge
 * is above the line one pixel down, which it only gets to by scrolling.
 */
function useStuck<T extends Element>() {
  const ref = useRef<T>(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(entry.intersectionRatio < 1 && entry.boundingClientRect.top < 1),
      // Both, so that a jump straight from off the screen to stuck counts too.
      { rootMargin: '-1px 0px 0px 0px', threshold: [0, 1] },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return [ref, stuck] as const
}

/**
 * A tall band at the top of a home page, from one side of the screen to the other, that fades in
 * and out above and below. In it is a sketch of the Kaveri, from Talakaveri in the Western Ghats
 * to the Bay of Bengal, with the Kollidam branching off it at Srirangam. It goes first in an
 * element that is `relative`, before the page's title, and makes room above the title for itself.
 */
export function RiverBanner() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 left-1/2 -z-1 h-48 w-[calc(100vw+2rem)] -translate-x-1/2 bg-muted/8 mask-[linear-gradient(transparent,black_30%,black_70%,transparent)] text-muted"
      >
        <svg
          className="size-full"
          viewBox="-40 -60 1080 620"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path vectorEffect="non-scaling-stroke" strokeWidth={2} d={KAVERI} />
          <path vectorEffect="non-scaling-stroke" strokeWidth={1.25} d={KOLLIDAM} />
        </svg>
      </div>
      <div className="h-16" />
    </>
  )
}

// Traced from the map, west to east: 1000 across is 4.55° of longitude, 400 down is 1.85° of latitude.
const KAVERI =
  'M20 45C21 46 22 51 29 50C35 49 47 41 57 39C68 37 81 39 92 37C103 35 113 31 123 28C133 25 141 17 154 17C166 17 181 25 198 28C215 31 243 35 257 37C271 39 271 37 281 41C292 45 306 50 319 58C332 66 347 87 358 89C370 90 379 69 389 67C399 65 408 77 418 78C427 79 435 69 446 71C457 74 471 88 484 93C496 98 516 96 523 104C530 112 527 129 527 141C528 152 530 160 527 173C525 186 519 204 514 216C510 229 501 239 501 249C501 258 505 262 514 275C523 287 541 314 554 324C566 335 575 335 589 339C603 344 624 350 637 352C651 355 656 353 668 357C680 360 695 370 708 374C721 378 730 379 747 378C765 378 792 376 813 372C834 368 855 363 875 355C895 347 917 331 934 324C951 318 971 317 978 316'
const KOLLIDAM =
  'M708 374C711 373 718 371 730 368C742 364 763 360 780 352C798 345 815 334 835 324C855 314 878 302 901 292C924 282 962 268 974 264'

/**
 * A page title that stays at the top of the screen for as long as its parent element does, and
 * shrinks while it is there. Clicking it then goes back to the top of the page. It is as tall
 * either way, so nothing under it moves, as long as it fits on one line, as each title does.
 */
export function StickyTitle({ children }: { children: ReactNode }) {
  const [ref, stuck] = useStuck<HTMLHeadingElement>()
  function toTop() {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' })
    // The button goes once the title is back in place, so the title keeps the keyboard focus.
    ref.current!.focus({ preventScroll: true })
  }

  return (
    <h1
      ref={ref}
      tabIndex={-1}
      data-stuck={stuck || undefined}
      className="sticky top-0 z-2 my-4 flex min-h-title items-center transition-[font-size] focus:outline-none data-stuck:h-title data-stuck:bg-page data-stuck:text-xl motion-reduce:transition-none"
    >
      {stuck ? (
        <button type="button" className="min-w-0 truncate text-left" onClick={toTop}>
          {children}
          <span className="sr-only">, back to the top</span>
        </button>
      ) : (
        children
      )}
    </h1>
  )
}
