import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { consonants, grantha, signs, vowels } from '../data/alphabet'
import { isConsonant, PULLI, said, spelled, type Syllable } from '../data/translit'

type Tile = Syllable & { id: number }

type Item = { kind: 'letter'; letter: string } | { kind: 'sign'; sign: string }
type Source = Item | { kind: 'tile'; id: number }
type Ghost = { text: string; x: number; y: number }

const allSigns = [PULLI, ...signs.map(([sign]) => sign).filter(Boolean)]

/** Drag-and-drop built on pointer events, so it works with both mouse and touch. */
function useDrag(onDrop: (source: Source, x: number, y: number) => void) {
  const press = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const [ghost, setGhost] = useState<Ghost | null>(null)

  const end = () => {
    press.current = null
    setGhost(null)
  }

  const bind = (source: Source, text: string, onTap: () => void) => ({
    onPointerDown(e: PointerEvent<HTMLButtonElement>) {
      if (e.button !== 0) return
      dragged.current = false
      press.current = { x: e.clientX, y: e.clientY, moved: false }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove(e: PointerEvent) {
      const start = press.current
      if (!start) return
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) start.moved = true
      if (start.moved) setGhost({ text, x: e.clientX, y: e.clientY })
    },
    onPointerUp(e: PointerEvent) {
      if (press.current?.moved) {
        dragged.current = true
        onDrop(source, e.clientX, e.clientY)
      }
      end()
    },
    onPointerCancel: end,
    onClick(e: MouseEvent) {
      // detail is 0 for keyboard presses. A click that ends a drag is not a tap.
      if (e.detail === 0 || !dragged.current) onTap()
    },
  })

  return { bind, ghost }
}

export function WordBuilder() {
  const [word, setWord] = useState<Tile[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const nextId = useRef(0)

  // Vowel signs go on the selected square, or else the last one.
  const target = word.find((t) => t.id === selected) ?? word.at(-1)

  function change(next: Tile[], keepSelected: number | null = null) {
    setWord(next)
    setSelected(keepSelected)
    setRevealed(false)
  }

  function insert(letter: string, at?: number) {
    const after = word.findIndex((t) => t.id === selected)
    const index = at ?? (after < 0 ? word.length : after + 1)
    change(word.toSpliced(index, 0, { id: nextId.current++, letter, sign: '' }))
  }

  function addSign(sign: string, id = target?.id) {
    change(
      word.map((t) => (t.id === id && isConsonant(t.letter) ? { ...t, sign } : t)),
      selected,
    )
  }

  const remove = (id: number) => change(word.filter((t) => t.id !== id))

  function drop(source: Source, x: number, y: number) {
    const under = document.elementFromPoint(x, y)
    const onWord = under?.closest('[data-word]')
    const square = under?.closest<HTMLElement>('[data-index]')
    let at: number | undefined
    if (square) {
      const box = square.getBoundingClientRect()
      at = Number(square.dataset.index) + (x > box.left + box.width / 2 ? 1 : 0)
    }

    if (source.kind === 'sign') {
      if (onWord) addSign(source.sign, square ? word[Number(square.dataset.index)].id : undefined)
    } else if (source.kind === 'letter') {
      if (onWord) insert(source.letter, at ?? word.length)
    } else {
      const tile = word.find((t) => t.id === source.id)!
      if (!onWord) return remove(tile.id)
      const to = at ?? word.length
      const from = word.indexOf(tile)
      change(word.toSpliced(from, 1).toSpliced(to > from ? to - 1 : to, 0, tile))
    }
  }

  const { bind, ghost } = useDrag(drop)

  function card(key: string, source: Source, text: string, onTap: () => void, extra = {}) {
    return (
      <button
        key={key}
        type="button"
        className="tile"
        lang="ta"
        {...bind(source, text, onTap)}
        {...extra}
      >
        {text}
      </button>
    )
  }

  const letterCards = (letters: { letter: string; sound: string }[]) => (
    <div className="tray">
      {letters.map(({ letter }) =>
        card(letter, { kind: 'letter', letter }, letter, () => insert(letter)),
      )}
    </div>
  )

  const signBase = target && isConsonant(target.letter) ? target.letter : '◌'
  const written = spelled(word)
  const pronounced = said(word)

  return (
    <>
      <a href="#/alphabet">← All letter sets</a>
      <h1>Word builder</h1>
      <p>
        Drag letters into the box, or tap them. A vowel sign changes the last consonant; tap a
        letter in the box to change that one instead. Drag a letter out to remove it.
      </p>

      <div className="workbench">
        <div className="word" data-word>
          {word.length === 0 && <span className="muted">Your word goes here</span>}
          {word.map((t, i) =>
            card(
              String(t.id),
              { kind: 'tile', id: t.id },
              t.letter + t.sign,
              () => setSelected(t.id === selected ? null : t.id),
              { 'data-index': i, 'aria-pressed': t.id === selected },
            ),
          )}
        </div>
        <div className="toolbar">
          <button type="button" disabled={!word.length} onClick={() => setRevealed(true)}>
            Reveal
          </button>
          <button type="button" disabled={!word.length} onClick={() => remove(target!.id)}>
            Delete letter
          </button>
          <button type="button" disabled={!word.length} onClick={() => change([])}>
            Clear
          </button>
        </div>
        <div className="answer" aria-live="polite">
          {revealed && (
            <>
              <span className="main">{written}</span>
              {pronounced !== written && (
                <span>
                  usually said <strong>{pronounced}</strong>
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <h2>Vowel signs</h2>
      <div className="tray">
        {allSigns.map((sign) =>
          card(sign, { kind: 'sign', sign }, signBase + sign, () => addSign(sign)),
        )}
      </div>
      <h2>Consonants</h2>
      {letterCards(consonants)}
      <h2>Vowels</h2>
      {letterCards(vowels)}
      <h2>Borrowed letters</h2>
      {letterCards(grantha)}

      {ghost && (
        <span className="tile ghost" lang="ta" style={{ left: ghost.x, top: ghost.y }}>
          {ghost.text}
        </span>
      )}
    </>
  )
}
