import { RiverBanner, StickyTitle } from '../components/ui'
import { buildingBlocks, type Section } from '../data/speaking'

const tile =
  'flex h-full flex-col rounded-xl border border-line bg-surface p-4 text-ink no-underline hover:border-primary'

export function SpeakingHome() {
  return (
    <section className="relative">
      <RiverBanner />
      <StickyTitle>Building Blocks</StickyTitle>
      <ul className="my-4 grid grid-cols-[repeat(auto-fill,minmax(min(14rem,100%),1fr))] gap-3">
        {buildingBlocks.map((s) => (
          <li key={s.id}>
            <a className={tile} href={`#/speaking/${s.id}`}>
              <span className="text-lg font-semibold">{s.title}</span>
              <span className="text-sm text-muted">{s.subtitle}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The building blocks either side of one, in their order. */
export function besideOf(section: Section): { previous?: Section; next?: Section } {
  const at = buildingBlocks.indexOf(section)
  return { previous: buildingBlocks[at - 1], next: buildingBlocks[at + 1] }
}

export function SpeakingSection({ section }: { section: Section }) {
  const { title, Content } = section
  const { next } = besideOf(section)

  return (
    <>
      <a href="#/speaking">← Speaking</a>
      {/* The columns of its grid stay at the top instead. */}
      <h1>{title}</h1>
      <Content />
      {next && (
        <p className="mt-8 text-right">
          <a href={`#/speaking/${next.id}`}>Next: {next.title} →</a>
        </p>
      )}
    </>
  )
}
