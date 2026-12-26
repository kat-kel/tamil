import { clsx, type ClassValue } from 'clsx'
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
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
 * A page title that stays at the top of the screen for as long as its parent element does, and
 * shrinks to one line while it is there. Clicking it then goes back to the top of the page.
 */
export function StickyTitle({ children }: { children: ReactNode }) {
  const [ref, stuck] = useStuck<HTMLHeadingElement>()
  // How far the title reaches down the page before it shrinks: its own height, which can be more
  // than one line, and the gap after it. While it is stuck, its bottom margin keeps it reaching as
  // far, so the page under it doesn't move.
  const [room, setRoom] = useState<number>()
  useEffect(() => {
    const title = ref.current!
    const observer = new ResizeObserver(() => {
      if (title.dataset.stuck) return
      const next = title.nextElementSibling
      const end = next ? next.getBoundingClientRect().top : title.getBoundingClientRect().bottom
      setRoom(end - title.getBoundingClientRect().top)
    })
    observer.observe(title)
    return () => observer.disconnect()
  }, [ref])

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
      style={{ '--title-room': room && `${room}px` } as CSSProperties}
      className="sticky top-0 z-2 my-4 flex min-h-title items-center bg-page transition-[font-size] focus:outline-none data-stuck:mb-[calc(var(--title-room)-var(--spacing-title))] data-stuck:h-title data-stuck:text-xl motion-reduce:transition-none"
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
