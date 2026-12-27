/** The meaning of a word, with its endings coloured: the “to-” and “-?” of “to-you-?”. */
function Meaning({ lit }: { lit: string }) {
  const [, before, plain, after] = lit.match(/^((?:to|for)-)?([^-]*)(.*)$/)!
  return (
    <span className="text-sm text-muted">
      <span className="text-primary">{before}</span>
      {plain}
      <span className="text-primary">{after}</span>
    </span>
  )
}

type WordProps = {
  word: string
  /** The title of the word's column. Its hyphen shows where the rest of the word goes: “-ōḍa”. */
  header?: string
}

/** A Tamil word, with the part that isn't in its column's title coloured: the “enn” of “ennōḍa”. */
export function Word({ word, header = '' }: WordProps) {
  const shared = header.replace(/[-?]/g, '')
  const [, letters, end] = word.match(/^(.*?)([.,!?]*)$/)!
  if (header.startsWith('-') && letters.endsWith(shared)) {
    return (
      <>
        <span className="text-sign">{letters.slice(0, -shared.length)}</span>
        {shared + end}
      </>
    )
  }
  if (header.endsWith('-') && letters.startsWith(shared)) {
    return (
      <>
        {shared}
        <span className="text-sign">{letters.slice(shared.length)}</span>
        {end}
      </>
    )
  }
  return word
}

type Props = {
  ta: string
  /** The same words in Tamil script. */
  script?: string
  /** The meaning of each word. */
  lit?: string
  header?: string
}

/**
 * A Tamil sentence, word by word: its Tamil script above each word, and its meaning under it.
 * Endings are marked off with hyphens in the data, and coloured here.
 */
export function Gloss({ ta, script, lit, header }: Props) {
  const scripts = script?.split(' ')
  const meanings = lit?.split(' ')
  return (
    <span className="flex flex-wrap justify-center gap-x-3.5 gap-y-1.5">
      {ta.split(' ').map((word, i) => {
        const [stem, ...endings] = word.split('-')
        return (
          <span key={i} className="flex flex-col items-center">
            {scripts && <span lang="ta">{scripts[i]}</span>}
            <span className="font-semibold" lang="ta-Latn">
              <Word word={stem} header={header} />
              <span className="text-primary">{endings.join('')}</span>
            </span>
            {meanings && <Meaning lit={meanings[i].replaceAll('_', ' ')} />}
          </span>
        )
      })}
    </span>
  )
}
