import { useEffect, useState } from 'react'
import { CardPage } from './components/FlipCard'
import { findLetter } from './data/alphabet'
import { lessons, patterns } from './data/phrases'
import { Alphabet, Pronunciation } from './pages/Alphabet'
import { MixedReview, PhraseSection, PhrasesHome } from './pages/Phrases'
import { ReadWord } from './pages/ReadWord'

const parts = (hash: string) => hash.replace(/^#\/?/, '').split('/')

/** The letter that is open over the matrix, if one is. */
function letterIn([side, page, letter]: string[]) {
  if (side !== 'alphabet' || page !== 'letter' || !letter) return undefined
  try {
    return findLetter(decodeURIComponent(letter))
  } catch {
    return undefined // A mistyped address.
  }
}

/** The matrix, with or without a letter open. Going between them shouldn't move the page. */
const isMatrix = ([side, page = '']: string[]) =>
  side === 'alphabet' && (page === '' || page === 'letter')

/** Hash routing, because GitHub Pages cannot serve deep links to a single-page app. */
function useRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = (e: HashChangeEvent) => {
      const { hash } = window.location
      setHash(hash)
      if (!isMatrix(parts(hash)) || !isMatrix(parts(new URL(e.oldURL).hash))) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return parts(hash)
}

export function App() {
  const path = useRoute()
  const [side, id, upTo] = path
  // Kept here so the choice carries over from one alphabet page to the next.
  const [showLatin, setShowLatin] = useState(true)
  const alphabet = side === 'alphabet'
  const section = [...lessons, ...patterns].find((s) => s.id === id)
  const mix = id === 'mix' ? (lessons[Number(upTo) - 1] ? Number(upTo) : lessons.length) : 0

  let page
  if (alphabet)
    page =
      id === 'read' ? (
        <ReadWord />
      ) : id === 'pronunciation' ? (
        <Pronunciation showLatin={showLatin} onShowLatin={setShowLatin} />
      ) : (
        <Alphabet open={letterIn(path)} showLatin={showLatin} onShowLatin={setShowLatin} />
      )
  else if (mix) page = <MixedReview key={mix} upTo={mix} />
  else page = section ? <PhraseSection key={section.id} section={section} /> : <PhrasesHome />

  return (
    <>
      <header>
        <a className="brand" href="#/">
          Learn Tamil
        </a>
        <nav>
          <a href="#/phrases" aria-current={alphabet ? undefined : 'page'}>
            Speaking
          </a>
          <a href="#/alphabet" aria-current={alphabet ? 'page' : undefined}>
            Reading
          </a>
        </nav>
      </header>
      <main>{alphabet ? page : <CardPage>{page}</CardPage>}</main>
    </>
  )
}
