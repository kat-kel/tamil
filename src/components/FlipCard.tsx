import { useState, type ReactNode } from 'react'

type Props = {
  front: ReactNode
  back: ReactNode
}

export function FlipCard({ front, back }: Props) {
  const [flipped, setFlipped] = useState(false)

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
