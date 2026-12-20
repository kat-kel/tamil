import { useEffect, useState } from 'react'
import { lessons, patterns } from './data/phrases'
import { AlphabetHome, AlphabetSection } from './pages/Alphabet'
import { MixedReview, PhraseSection, PhrasesHome } from './pages/Phrases'

/** Hash routing, because GitHub Pages cannot serve deep links to a single-page app. */
function useRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash.replace(/^#\/?/, '').split('/')
}

export function App() {
  const [side, id, upTo] = useRoute()
  const alphabet = side === 'alphabet'
  const section = [...lessons, ...patterns].find((s) => s.id === id)
  const mix = id === 'mix' ? (lessons[Number(upTo) - 1] ? Number(upTo) : lessons.length) : 0

  let page
  if (alphabet) page = id ? <AlphabetSection key={id} id={id} /> : <AlphabetHome />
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
            Phrases
          </a>
          <a href="#/alphabet" aria-current={alphabet ? 'page' : undefined}>
            Alphabet
          </a>
        </nav>
      </header>
      <main>{page}</main>
    </>
  )
}
