import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Button, closedEye, openEye } from './ui'

type TurnAllValue = {
  /** The last button pressed, which every card on the page follows. */
  turn?: { flipped: boolean }
  /** Adds to the number of cards showing one side. */
  count: (flipped: boolean, change: number) => void
}

const TurnAll = createContext<TurnAllValue | undefined>(undefined)

const Script = createContext(false)

/** Whether the cards on this page show the Tamil script above the Latin letters. */
export const useShowScript = () => useContext(Script)

type TurnButtonProps = {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}

/** A floating button, with a tooltip above it that shows on hover or keyboard focus. */
const TurnButton = ({ label, disabled, onClick, children }: TurnButtonProps) => (
  <Button
    look="accent"
    className="group relative min-h-11 rounded-full shadow-md disabled:cursor-default disabled:border-line disabled:bg-surface disabled:text-muted disabled:shadow-none"
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
  >
    {children}
    <span className="pointer-events-none absolute right-0 bottom-full mb-2 hidden rounded-md bg-ink px-2 py-1 text-sm font-normal whitespace-nowrap text-page group-hover:block group-focus-visible:block">
      {label}
    </span>
  </Button>
)

type ScriptToggleProps = {
  showScript: boolean
  onShowScript: (show: boolean) => void
}

/** A floating button that shows or hides the Tamil script on every card. */
const ScriptToggle = ({ showScript, onShowScript }: ScriptToggleProps) => (
  <Button
    className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 shadow-md"
    onClick={() => onShowScript(!showScript)}
  >
    {showScript ? closedEye : openEye} Script
  </Button>
)

type CardPageProps = Partial<ScriptToggleProps> & { children: ReactNode }

/**
 * A page of flip cards, with floating buttons that turn them all to one language, in every deck.
 * With `onShowScript`, it also has a button for the Tamil script.
 */
export function CardPage({ showScript = false, onShowScript, children }: CardPageProps) {
  // A new object for each press, so that pressing the same button again still turns the cards.
  const [turn, setTurn] = useState<{ flipped: boolean }>()
  // How many cards show each side, so that a button with nothing left to turn is greyed out.
  const [english, setEnglish] = useState(0)
  const [tamil, setTamil] = useState(0)

  const value = useMemo<TurnAllValue>(
    () => ({
      turn,
      count: (flipped, change) => (flipped ? setTamil : setEnglish)((n) => n + change),
    }),
    [turn],
  )

  return (
    <TurnAll value={value}>
      {/* Room to scroll the last link clear of the floating buttons. */}
      <div className="pb-16">
        <Script value={showScript}>{children}</Script>
      </div>
      {onShowScript && (
        <div className="fixed bottom-4 left-4 z-2">
          <ScriptToggle showScript={showScript} onShowScript={onShowScript} />
        </div>
      )}
      <div className="fixed right-4 bottom-4 z-2 flex gap-2">
        <TurnButton
          label="All to English"
          disabled={tamil === 0}
          onClick={() => setTurn({ flipped: false })}
        >
          <span lang="en">A</span>
        </TurnButton>
        <TurnButton
          label="All to Tamil"
          disabled={english === 0}
          onClick={() => setTurn({ flipped: true })}
        >
          <span lang="ta">அ</span>
        </TurnButton>
      </div>
    </TurnAll>
  )
}

type Size = 'table' | 'sentence'

// A card in a column is taller, so that it is easy to tap, and its words are smaller on a phone.
const sizes: Record<Size, string> = {
  table: 'min-h-22 px-1 py-2 text-base max-xs:text-xs',
  sentence: 'min-h-16 px-3 py-2 text-base',
}

type Props = {
  front: ReactNode
  back: ReactNode
  size: Size
}

// The side turned away is also made invisible, halfway through the turn, when the card is edge-on.
// Hiding its back face alone isn't enough: the picture of the page that a swipe slides away, in
// Safari, doesn't hide it, and shows that side through the other one, back to front.
const face =
  'col-start-1 row-start-1 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-line backface-hidden transition-[visibility] delay-200 duration-0 motion-reduce:delay-0'

export function FlipCard({ front, back, size }: Props) {
  // Each card starts on its Tamil side, which is its back.
  const [flipped, setFlipped] = useState(true)
  const { turn, count } = useContext(TurnAll) ?? {}

  useEffect(() => {
    if (turn) setFlipped(turn.flipped)
  }, [turn])

  useEffect(() => {
    count?.(flipped, 1)
    return () => count?.(flipped, -1)
  }, [count, flipped])

  return (
    <button
      type="button"
      className="group perspective-midrange"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Both faces share one grid cell, so the card is as tall as the taller face. */}
      <span className="grid h-full transition-transform duration-400 ease-in-out transform-3d group-aria-pressed:rotate-y-180 motion-reduce:transition-none">
        <span
          className={`${face} ${sizes[size]} bg-surface group-aria-pressed:invisible`}
          aria-hidden={flipped}
        >
          {front}
        </span>
        <span
          className={`${face} ${sizes[size]} invisible rotate-y-180 bg-back group-aria-pressed:visible`}
          aria-hidden={!flipped}
        >
          {back}
        </span>
      </span>
    </button>
  )
}
