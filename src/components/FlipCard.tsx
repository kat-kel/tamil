import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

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
      <div className="card-page">{children}</div>
      {turned.length > 0 && (
        <button
          type="button"
          className="button turn-back"
          onClick={() => turned.forEach((turnBack) => turnBack())}
        >
          Turn all cards back
        </button>
      )}
    </TurnedCards>
  )
}

type Props = {
  front: ReactNode
  back: ReactNode
}

export function FlipCard({ front, back }: Props) {
  const [flipped, setFlipped] = useState(false)
  const addTurned = useContext(TurnedCards)

  // Also takes the card off the list when it leaves the page, such as when its deck is shuffled.
  useEffect(() => {
    if (flipped) return addTurned(() => setFlipped(false))
  }, [flipped, addTurned])

  return (
    <button
      type="button"
      className={flipped ? 'card flipped' : 'card'}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="card-inner">
        <span className="face front" aria-hidden={flipped}>
          {front}
        </span>
        <span className="face back" aria-hidden={!flipped}>
          {back}
        </span>
      </span>
    </button>
  )
}
