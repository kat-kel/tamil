import { Deck, type DeckCard } from '../components/Deck'
import { Matrix } from '../components/Matrix'
import { alphabet, type Letter } from '../data/alphabet'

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
          {item.hint && <span className="note">{item.hint}</span>}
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

/** The landing page: how every root combines with every vowel. */
export function Alphabet(props: Props) {
  return (
    <>
      <h1>Alphabet</h1>
      <div className="links">
        <a className="button" href="#/alphabet/builder">
          Word builder →
        </a>
        <a className="button" href="#/alphabet/pronunciation">
          Pronunciation →
        </a>
      </div>
      <p>
        Each root, down the side, joins with a sign for the vowel said after it. The{' '}
        <span className="sign-colour">sign is in this colour</span>, except with u and ū, where the
        two usually fuse into a new shape to learn whole. Tap a letter to see what it is made of.
      </p>
      <div className="toolbar">
        <LatinToggle {...props} />
      </div>
      <Matrix key={`${props.showLatin}`} showLatin={props.showLatin} />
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
