import { roots, standalone, type Letter } from '../data/alphabet'

type Props = {
  current: Letter
  onPick: (root: Letter) => void
}

export function RootPicker({ current, onPick }: Props) {
  return (
    <div className="picker" role="group" aria-label="Choose a root letter">
      {[standalone, ...roots].map((root) => (
        <button
          key={root.letter}
          type="button"
          lang="ta"
          aria-pressed={root === current}
          onClick={() => onPick(root)}
        >
          {root.letter}
        </button>
      ))}
    </div>
  )
}
