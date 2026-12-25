import { useCallback, useEffect, useRef, type MouseEvent } from 'react'
import { AlphabetMatrix, centreOn } from '../components/AlphabetMatrix'
import { LetterPopup } from '../components/LetterPopup'
import { Button } from '../components/ui'
import { AYTHAM, isLetterLink, letterLink, roots, type Parts } from '../data/alphabet'
import { articles } from '../data/frequency'
import { lettersOf, sounds } from '../data/translit'

type Props = {
  showLatin: boolean
  onShowLatin: (show: boolean) => void
  /** Colour each letter by how often it is written. */
  showHeat: boolean
  onShowHeat: (show: boolean) => void
}

function LatinToggle({ showLatin, onShowLatin }: Pick<Props, 'showLatin' | 'onShowLatin'>) {
  return (
    <Button onClick={() => onShowLatin(!showLatin)}>
      {showLatin ? 'Hide Latin letters' : 'Show Latin letters'}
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

function HeatToggle({ showHeat, onShowHeat }: Pick<Props, 'showHeat' | 'onShowHeat'>) {
  return (
    <Button onClick={() => onShowHeat(!showHeat)}>
      {showHeat ? 'Hide common letters' : 'Show common letters'}
    </Button>
  )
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
      // Another group may have been picked since.
      const back = cell ?? document.querySelector<HTMLElement>('#matrix')
      back?.focus({ preventScroll: true })
      // Going back a step may have put the page where it was before the letter was opened.
      if (cell) centreOn(cell)
      last.current = undefined
      added.current = false
    }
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

/** The landing page: how every root combines with every vowel. */
export function Alphabet({ open, ...props }: Props & { open?: Parts }) {
  const { close, onClick } = useLetters(open)
  return (
    <>
      <h1>Alphabet</h1>
      <div className="mb-3 flex flex-wrap gap-2">
        <LatinToggle {...props} />
        <HeatToggle {...props} />
      </div>
      <div onClick={onClick}>
        <div className="roomy:flex roomy:items-start roomy:gap-4">
          <AlphabetMatrix
            roots={roots}
            showLatin={props.showLatin}
            heat={props.showHeat}
            open={open?.letter}
          />
          {open && <LetterPopup letter={open} onClose={close} />}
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
      </div>
      <p className="mt-10 border-t border-line pt-3 text-sm text-muted">
        How common each letter is comes from counting how many words have it, in{' '}
        {(Math.round(articles / 1000) * 1000).toLocaleString('en')} articles of{' '}
        <a href="https://ta.wikipedia.org/">Tamil Wikipedia</a>, as of December 2026. Wikipedia is
        written Tamil, so spoken Tamil may use some letters more or less often.
      </p>
    </>
  )
}
