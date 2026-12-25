import { clsx, type ClassValue } from 'clsx'
import type { ComponentProps, ElementType } from 'react'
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
    'inline-block rounded-lg border border-transparent bg-accent px-5 py-2.5 font-semibold text-on-accent no-underline hover:border-primary',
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

/** A link that looks like a button. */
export function ButtonLink({ look = 'accent', className, ...props }: ComponentProps<'a'> & Look) {
  return <a className={cn(looks[look], className)} {...props} />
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
