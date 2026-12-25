import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { Button } from './ui'

type TurnBack = () => void

/** Lists a card as turned over. Returns a function that takes it off the list. */
const TurnedCards = createContext<(turnBack: TurnBack) => () => void>(() => () => {})

/** A page of flip cards, with a floating button that turns them all back, in every deck at once. */
export function CardPage({ children }: { children: ReactNode }) {
  const [turned, setTurned] = useState<TurnBack[]>([])
  const addTurned = useCallback((turnBack: TurnBack) => {
    setTurned((all) => [...all, turnBack])
    return () => setTurned((all) => all.filter((other) => other !== turnBack))
  }, [])

  return (
    <TurnedCards value={addTurned}>
      {/* Room to scroll the last link clear of the floating button. */}
      <div className="pb-16">{children}</div>
      {turned.length > 0 && (
        <Button
          look="accent"
          className="fixed right-4 bottom-4 z-2 min-h-11 rounded-full shadow-md"
          onClick={() => turned.forEach((turnBack) => turnBack())}
        >
          Turn all cards back
        </Button>
      )}
    </TurnedCards>
  )
}

type Size = 'card' | 'table' | 'build'

// A card in a table is smaller, and one in a list of steps is as wide as the list.
const sizes: Record<Size, { card: string; face: string }> = {
  card: { card: '', face: 'min-h-28 p-3 text-lg' },
  table: {
    card: '',
    face: 'min-h-22 px-1 py-2 text-base max-xs:text-xs',
  },
  build: { card: 'mt-1 w-full', face: 'min-h-20 p-3 text-lg' },
}

type Props = {
  front: ReactNode
  back: ReactNode
  size?: Size
}

const face =
  'col-start-1 row-start-1 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-surface backface-hidden'

export function FlipCard({ front, back, size = 'card' }: Props) {
  const [flipped, setFlipped] = useState(false)
  const addTurned = useContext(TurnedCards)

  // Also takes the card off the list when it leaves the page, such as when its deck is shuffled.
  useEffect(() => {
    if (flipped) return addTurned(() => setFlipped(false))
  }, [flipped, addTurned])

  return (
    <button
      type="button"
      className={`group perspective-midrange ${sizes[size].card}`}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Both faces share one grid cell, so the card is as tall as the taller face. */}
      <span className="grid h-full transition-transform duration-400 ease-in-out transform-3d group-aria-pressed:rotate-y-180 motion-reduce:transition-none">
        <span className={`${face} ${sizes[size].face}`} aria-hidden={flipped}>
          {front}
        </span>
        <span className={`${face} ${sizes[size].face} rotate-y-180 bg-back`} aria-hidden={!flipped}>
          {back}
        </span>
      </span>
    </button>
  )
}
