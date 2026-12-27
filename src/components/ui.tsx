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
import * as kaveri from '../data/kaveri'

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

/** On a button that shows something. */
export const openEye = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="size-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
)

/** On a button that hides something. */
export const closedEye = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="size-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
    />
  </svg>
)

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
 * A tall band at the top of a home page, from one side of the screen to just beyond the other, that
 * fades in and out above and below. Under it, faded, is the Kaveri with every river that flows
 * into it, from the Western Ghats to its delta on the Bay of Bengal, as OpenStreetMap has them. It
 * goes first in an element that is `relative`, before the page's title, and makes room for itself.
 */
export function RiverBanner() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 left-1/2 -z-1 h-72 w-[calc(100vw+2rem)] -translate-x-1/2 overflow-hidden mask-[linear-gradient(transparent,black_15%,black_75%,transparent)]"
      >
        {/* The middle of the river, near Mettur, a little above the middle of the band. */}
        <svg
          className="absolute top-[44%] left-1/2 w-[min(100vw,40rem)] -translate-x-1/2 translate-y-[-57%] text-river-banner"
          viewBox={kaveri.viewBox}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            vectorEffect="non-scaling-stroke"
            strokeWidth={2}
            className="dark:stroke-3"
            d={kaveri.main}
          />
          <path
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.25}
            className="dark:stroke-2"
            d={kaveri.named}
          />
          <path
            vectorEffect="non-scaling-stroke"
            strokeWidth={0.75}
            className="dark:stroke-1"
            d={kaveri.minor}
          />
        </svg>
        <div className="absolute inset-0 bg-surface/55" />
      </div>
      <div className="h-36" />
    </>
  )
}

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
