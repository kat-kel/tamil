import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { family, roots, standalone } from '../data/alphabet'
import { said, spelled, type Syllable } from '../data/translit'
import { RootPicker } from './RootPicker'

type Tile = Syllable & { id: number }

type Source = { kind: 'new'; syllable: Syllable } | { kind: 'tile'; id: number }
type Ghost = { text: string; x: number; y: number }

const groupOf = (letter: string) => roots.find((root) => root.letter === letter) ?? standalone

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
  const [group, setGroup] = useState(standalone)
  const nextId = useRef(0)

  const chosen = word.find((t) => t.id === selected)

  function change(next: Tile[]) {
    setWord(next)
    setSelected(null)
    setRevealed(false)
  }

  function insert(syllable: Syllable, at: number) {
    change(word.toSpliced(at, 0, { id: nextId.current++, ...syllable }))
  }

  /** Swaps the selected square for this one, or else adds it to the end. */
  function add(syllable: Syllable) {
    if (chosen) change(word.map((t) => (t === chosen ? { ...t, ...syllable } : t)))
    else insert(syllable, word.length)
  }

  function select(tile: Tile) {
    setSelected(tile.id === selected ? null : tile.id)
    setGroup(groupOf(tile.letter))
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

    if (source.kind === 'new') {
      if (onWord) insert(source.syllable, at ?? word.length)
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

  const written = spelled(word)
  const pronounced = said(word)

  return (
    <>
      <a href="#/alphabet">← Alphabet</a>
      <h1>Word builder</h1>
      <p>
        Pick a root letter, then tap or drag one of its forms into the box. Tap a letter in the box
        to swap it for another. Drag a letter out to remove it.
      </p>

      <div className="workbench">
        <div className="word" data-word>
          {word.length === 0 && <span className="muted">Your word goes here</span>}
          {word.map((t, i) =>
            card(
              String(t.id),
              { kind: 'tile', id: t.id },
              t.letter + t.sign,
              () => select(t),
              { 'data-index': i, 'aria-pressed': t.id === selected },
            ),
          )}
        </div>
        <div className="toolbar">
          <button type="button" disabled={!word.length} onClick={() => setRevealed(true)}>
            Reveal
          </button>
          <button
            type="button"
            disabled={!word.length}
            onClick={() => remove((chosen ?? word.at(-1)!).id)}
          >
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

      <RootPicker current={group} onPick={setGroup} />
      <div className="tray">
        {family(group).map(({ letter, base, sign }) => {
          const syllable = { letter: base, sign }
          return card(letter, { kind: 'new', syllable }, letter, () => add(syllable))
        })}
      </div>

      {ghost && (
        <span className="tile ghost" lang="ta" style={{ left: ghost.x, top: ghost.y }}>
          {ghost.text}
        </span>
      )}
    </>
  )
}
