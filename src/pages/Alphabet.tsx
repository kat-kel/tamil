import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { AlphabetMatrix, centreOn } from '../components/AlphabetMatrix'
import { compact, LetterPopup } from '../components/LetterPopup'
import { Button } from '../components/ui'
import { AYTHAM, isLetterLink, letterLink, neighbour, type Parts } from '../data/alphabet'
import { articles, words } from '../data/frequency'
import { lettersOf, sounds } from '../data/translit'

type Props = {
  showLatin: boolean
  onShowLatin: (show: boolean) => void
  /** Colour each letter by how often it is written. */
  showHeat: boolean
  onShowHeat: (show: boolean) => void
}

const openEye = (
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

const closedEye = (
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

function LatinToggle({ showLatin, onShowLatin }: Pick<Props, 'showLatin' | 'onShowLatin'>) {
  return (
    <Button className="inline-flex items-center gap-2" onClick={() => onShowLatin(!showLatin)}>
      {showLatin ? closedEye : openEye} Transliteration
    </Button>
  )
}

function HeatToggle({ showHeat, onShowHeat }: Pick<Props, 'showHeat' | 'onShowHeat'>) {
  return (
    <Button className="inline-flex items-center gap-2" onClick={() => onShowHeat(!showHeat)}>
      {showHeat ? closedEye : openEye} Frequency
    </Button>
  )
}

/** A Tamil word in the text, with how to say it and what it means. */
const Said = ({ word, english }: { word: string; english?: string }) => (
  <>
    <span className="text-xl" lang="ta">
      {word}
    </span>{' '}
    <em lang="ta-Latn">{sounds(lettersOf(word) ?? []).join('')}</em>
    {english && ` (${english})`}
  </>
)

/** How far each arrow key moves across and down the matrix. */
const arrows: Record<string, [across: number, down: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

/**
 * Opens and closes letters so that the back button always closes the popup, however many letters
 * were looked at: the first one adds a step to the browser's history, and the rest replace it.
 */
function useLetters(open?: Parts) {
  const letter = open?.letter
  // Whether the step before this one is the matrix by itself.
  const added = useRef(false)
  const last = useRef<string>(undefined)

  useEffect(() => {
    if (letter) last.current = letter
    else if (last.current) {
      // The popup had the keyboard focus, so give it back to the letter that opened it.
      const cell = document.querySelector<HTMLElement>(`main a[href="${letterLink(last.current)}"]`)
      cell?.focus({ preventScroll: true })
      // Going back a step may have put the page where it was before the letter was opened, which can
      // be far from a letter reached with the arrow keys.
      if (cell) {
        cell.scrollIntoView({ block: 'nearest', inline: 'nearest' })
        centreOn(cell)
      }
      last.current = undefined
      added.current = false
    }
  }, [letter])

  // The arrow keys step to the next letter in the matrix, which has the popup follow along. Where
  // the popup covers the matrix there is nothing to follow, and the keys scroll the popup instead.
  useEffect(() => {
    if (!letter) return
    const onKey = (e: KeyboardEvent) => {
      const step = arrows[e.key]
      if (
        !step ||
        window.matchMedia(compact).matches ||
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey
      )
        return
      const next = neighbour(letter, step)
      const link =
        next &&
        document.querySelector<HTMLAnchorElement>(`#matrix a[href="${letterLink(next.letter)}"]`)
      if (!link) return
      e.preventDefault()
      // The page stays still when a letter opens, but a step should keep that letter in sight.
      link.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      window.location.replace(link.hash)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [letter])

  const close = useCallback(() => {
    if (added.current) window.history.back()
    else window.location.replace('#/alphabet')
  }, [])

  function onClick(e: MouseEvent) {
    const link = (e.target as Element).closest('a')
    const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    if (!link || newTab || !isLetterLink(link.hash)) return
    if (!letter) added.current = true
    else {
      e.preventDefault()
      if (link.hash === letterLink(letter)) close()
      else window.location.replace(link.hash)
    }
  }

  return { close, onClick }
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
      { rootMargin: '-1px 0px 0px 0px', threshold: 1 },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return [ref, stuck] as const
}

/** The landing page: how every root combines with every vowel. */
export function Alphabet({ open, ...props }: Props & { open?: Parts }) {
  const { close, onClick } = useLetters(open)
  const [title, stuck] = useStuck<HTMLHeadingElement>()
  return (
    <div onClick={onClick}>
      {/* The title sticks only as far as the matrix goes, and scrolls away with it. */}
      <div>
        {/* The title stays above the vowels, and shrinks once the page scrolls under it. It is the
            same height either way, so nothing below it moves. */}
        <h1
          ref={title}
          data-stuck={stuck || undefined}
          className="sticky top-0 z-2 my-4 flex h-title items-center bg-page transition-[font-size] data-stuck:text-xl motion-reduce:transition-none"
        >
          Alphabet
        </h1>
        <div className="mb-3 flex flex-wrap gap-2">
          <LatinToggle {...props} />
          <HeatToggle {...props} />
        </div>
        <div className="roomy:flex roomy:items-start roomy:gap-4">
          <AlphabetMatrix showLatin={props.showLatin} heat={props.showHeat} open={open?.letter} />
          {open && <LetterPopup letter={open} onClose={close} />}
        </div>
      </div>
      <h2>The dot (puḷḷi)</h2>
      <p>
        A letter with the dot closes the sound before it, as in <Said word="மீன்" english="fish" />,
        doubles the next letter, as in <Said word="அம்மா" english="mother" />, or runs into a
        different one, as in <Said word="நன்றி" english="thank you" />. A Tamil word never starts
        with one, though a borrowed word can, as in <Said word="ஸ்கூல்" english="school" />.
      </p>
      <p>
        One letter stands apart, and never joins with a root:{' '}
        <a className="inline-block px-1 py-2" href={letterLink(AYTHAM)}>
          <span className="text-xl" lang="ta">
            {AYTHAM}
          </span>{' '}
          (āytham)
        </a>
      </p>
      <p className="mt-10 border-t border-line pt-3 text-sm text-muted">
        How do we estimate how common each letter is? We collected a corpus of{' '}
        {articles.toLocaleString('en')} articles from{' '}
        <a href="https://ta.wikipedia.org/">Tamil Wikipedia</a> (ca. 25 December, 2026) and
        extracted {words.toLocaleString('en')} words. Then we counted how many words contain the
        alphabet letter and calculated the frequency.
      </p>
    </div>
  )
}
