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
    <span className="flex flex-wrap justify-center gap-x-3.5 gap-y-1.5">
      {ta.split(' ').map((word, i) => {
        const [stem, ...endings] = word.split('-')
        const { before, plain, after } = meaning(meanings[i].replaceAll('_', ' '))
        return (
          <span key={i} className="flex flex-col items-center">
            <span className="font-semibold" lang="ta-Latn">
              {stem}
              <span className="text-primary">{endings.join('')}</span>
            </span>
            <span className="text-sm text-muted">
              <span className="text-primary">{before}</span>
              {plain}
              <span className="text-primary">{after}</span>
            </span>
          </span>
        )
      })}
    </span>
  )
}
