/** Splits “to-you-?” into its plain part and its endings, “to-” and “-?”. */
function meaning(lit: string) {
  const [, before, plain, after] = lit.match(/^((?:to|for)-)?([^-]*)(.*)$/)!
  return { before, plain, after }
}

/**
 * A Tamil sentence with the meaning of each word directly under it.
 * Endings are marked off with hyphens in the data, and coloured here.
 */
export function Gloss({ ta, lit }: { ta: string; lit: string }) {
  const meanings = lit.split(' ')
  return (
    <span className="gloss">
      {ta.split(' ').map((word, i) => {
        const [stem, ...endings] = word.split('-')
        const { before, plain, after } = meaning(meanings[i].replaceAll('_', ' '))
        return (
          <span key={i} className="gloss-word">
            <span className="main" lang="ta-Latn">
              {stem}
              <span className="ending">{endings.join('')}</span>
            </span>
            <span className="note">
              <span className="ending">{before}</span>
              {plain}
              <span className="ending">{after}</span>
            </span>
          </span>
        )
      })}
    </span>
  )
}
