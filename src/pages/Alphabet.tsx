import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { AlphabetMatrix, centreOn } from '../components/AlphabetMatrix'
import { Deck, type DeckCard } from '../components/Deck'
import { LetterPopup } from '../components/LetterPopup'
import {
  alphabet,
  isLetterLink,
  letterLink,
  rootGroups,
  roots,
  type Letter,
  type Parts,
  type RootGroup,
} from '../data/alphabet'
import { helpWith, type Help } from '../data/help'

const notes = ({ hint, start, inside }: Help): string[] =>
  [
    hint,
    start && `usually ${start.join(' or ')} at the start of a word`,
    inside && `also ${inside.join(' or ')} inside a word`,
  ].filter((note) => note !== undefined)

/** The Tamil letter is on both faces. Turning a card over always shows its sound. */
function toDeck(letters: Letter[], showLatin: boolean): DeckCard[] {
  return letters.map((item) => {
    const letter = (
      <span className="letter" lang="ta">
        {item.letter}
      </span>
    )
    const both = (
      <span className="pair">
        {letter}
        <span className="main" lang="ta-Latn">
          {item.sound}
        </span>
      </span>
    )
    return {
      key: item.letter,
      front: showLatin ? both : letter,
      back: (
        <>
          {both}
          {notes(helpWith(item.letter)).map((note) => (
            <span key={note} className="note">
              {note}
            </span>
          ))}
        </>
      ),
    }
  })
}

type Props = {
  showLatin: boolean
  onShowLatin: (show: boolean) => void
}

function LatinToggle({ showLatin, onShowLatin }: Props) {
  return (
    <button type="button" onClick={() => onShowLatin(!showLatin)}>
      {showLatin ? 'Hide Latin letters' : 'Show Latin letters'}
    </button>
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
      const cell = document.querySelector<HTMLElement>(
        `.matrix a[href="${letterLink(last.current)}"]`,
      )
      // Another group may have been picked since.
      const back = cell ?? document.querySelector<HTMLElement>('.matrix')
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
  const [group, setGroup] = useState<RootGroup>()
  return (
    <>
      <h1>Alphabet</h1>
      <div className="links">
        <a className="button" href="#/alphabet/read">
          Read a word →
        </a>
        <a className="button" href="#/alphabet/pronunciation">
          Pronunciation →
        </a>
      </div>
      <p>
        Each root, down the side, joins with a sign for the vowel said after it. The{' '}
        <span className="sign-colour">sign is in this colour</span>, except with u and ū, where the
        two usually fuse into a new shape to learn whole. Tap any letter for help saying it.
      </p>
      <div className="toolbar">
        <LatinToggle {...props} />
      </div>
      <p className="groups-intro">
        Hard sounds block the air (k, t), soft go through the nose (n, m), medium let it flow (y, l).
      </p>
      <div className="groups" role="group" aria-label="Choose which roots to show">
        <button type="button" aria-pressed={!group} onClick={() => setGroup(undefined)}>
          All <small>{roots.length}</small>
        </button>
        {rootGroups.map((each) => (
          <button
            key={each.name}
            type="button"
            aria-pressed={each === group}
            onClick={() => setGroup(each === group ? undefined : each)}
          >
            {each.name} <small>{each.roots.length}</small>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {group && (
          <p className="group-note">
            {group.note}{' '}
            <a
              href={group.more}
              target="_blank"
              rel="noreferrer"
              aria-label={`Learn more about ${group.name.toLowerCase()} letters, on another site`}
            >
              Learn more ↗
            </a>
          </p>
        )}
      </div>
      <div className="matrix-and-popup" onClick={onClick}>
        <AlphabetMatrix roots={group?.roots ?? roots} showLatin={props.showLatin} open={open?.letter} />
        {open && <LetterPopup letter={open} onClose={close} />}
      </div>
    </>
  )
}

/** Every letter as a flip card, with help saying it. */
export function Pronunciation(props: Props) {
  return (
    <>
      <a href="#/alphabet">← Alphabet</a>
      <h1>Pronunciation</h1>
      <p>
        Tap a letter for help saying it. Dots and lines under or over the Latin letters tell apart
        sounds that English spells the same way.
      </p>
      <div className="toolbar sticky">
        <LatinToggle {...props} />
      </div>
      <Deck
        key={`${props.showLatin}`}
        cards={toDeck(alphabet, props.showLatin)}
        small
        fixedOrder
      />
    </>
  )
}
