import {
  Card,
  ColumnTitle,
  ColumnTitles,
  Hl,
  SectionHeading,
  Sentence,
  Sentences,
} from '../components/lesson'

export const title = 'Question words'
export const subtitle = 'What, where, when, how, who'
export const hasScript = false

export default function Questions() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ColumnTitles>
        <ColumnTitle>base</ColumnTitle>
        <ColumnTitle hint="genitive (belongs to)">-ōḍa</ColumnTitle>
        <ColumnTitle hint="dative (is for)">-kku</ColumnTitle>
      </ColumnTitles>

      <SectionHeading>What</SectionHeading>
      <Card en="what?">
        <Hl>enna</Hl>
      </Card>
      <Card en="with what?">
        <Hl>ennatu</Hl>kūdu
      </Card>
      <Card en="for what?">
        <Hl>ennatu</Hl>kku
      </Card>
      <Sentences>
        <Sentence en="what do you want?">
          <Hl>enna</Hl> vēnum?
        </Sentence>
        <Sentence en="what do you eat this with?">
          idu <Hl>ennatu</Hl>kūdu sāpadanum?
        </Sentence>
        <Sentence en="what is this for?">
          idu <Hl>ennatu</Hl>kku?
        </Sentence>
      </Sentences>
    </div>
  )
}
