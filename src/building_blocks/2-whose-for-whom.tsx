import { Card, ColumnTitle, ColumnTitles, Hl, RowLabel, SectionHeading } from '../components/lesson'

export const title = 'Belonging'
export const subtitle = 'whose & for whom'
export const hasScript = true

export default function WhoseForWhom() {
  return (
    <div className="grid grid-cols-[max-content_repeat(2,minmax(0,1fr))] gap-2">
      <ColumnTitles>
        <span />
        <ColumnTitle hint="genitive (belongs to)">-ōḍa</ColumnTitle>
        <ColumnTitle hint="dative (is for)">-kku</ColumnTitle>
      </ColumnTitles>

      <SectionHeading>First person</SectionHeading>
      <RowLabel hint="nān (me)">singular</RowLabel>
      <Card en="my" script="என்னோட">
        <Hl>enn</Hl>ōḍa
      </Card>
      <Card en="for me" script="எனக்கு">
        <Hl>ena</Hl>kku
      </Card>
      <RowLabel hint="nāmbal (we, with you)">plural (incl.)</RowLabel>
      <Card en="our">
        <Hl>nambal</Hl>ōḍa
      </Card>
      <Card en="for us">
        <Hl>nambal</Hl>kku
      </Card>
      <RowLabel hint="nāngal (we, without you)">plural (excl.)</RowLabel>
      <Card en="our" script="எங்களோட">
        <Hl>engal</Hl>ōḍa
      </Card>
      <Card en="for us" script="எங்களுக்கு">
        <Hl>engalu</Hl>kku
      </Card>

      <SectionHeading>Second person</SectionHeading>
      <RowLabel hint="nī (you)">singular</RowLabel>
      <Card en="your" script="உன்னோட">
        <Hl>unn</Hl>ōḍa
      </Card>
      <Card en="for you" script="உனக்கு">
        <Hl>una</Hl>kku
      </Card>
      <RowLabel hint="nīngal (you all)">plural</RowLabel>
      <Card en="your" script="உங்களோட">
        <Hl>ungal</Hl>ōḍa
      </Card>
      <Card en="for you" script="உங்களுக்கு">
        <Hl>ungalu</Hl>kku
      </Card>

      <SectionHeading>Third person</SectionHeading>
      <RowLabel hint="aval (she)">singular (fem.)</RowLabel>
      <Card en="her" script="அவளோட">
        <Hl>aval</Hl>ōḍa
      </Card>
      <Card en="for her" script="அவளுக்கு">
        <Hl>avalu</Hl>kku
      </Card>
      <RowLabel hint="avan (he)">singular (mas.)</RowLabel>
      <Card en="his" script="அவனோட">
        <Hl>avan</Hl>ōḍa
      </Card>
      <Card en="for him" script="அவனுக்கு">
        <Hl>avanu</Hl>kku
      </Card>
      <RowLabel hint="avangal">plural</RowLabel>
      <Card en="their" script="அவங்களோட">
        <Hl>avangal</Hl>ōḍa
      </Card>
      <Card en="for them" script="அவங்களுக்கு">
        <Hl>avangalu</Hl>kku
      </Card>

      <SectionHeading>Question</SectionHeading>
      <RowLabel hint="yāru">who</RowLabel>
      <Card en="whose?" script="யாரோட">
        <Hl>yār</Hl>ōḍa
      </Card>
      <Card en="for whom?" script="யாருக்கு">
        <Hl>yāru</Hl>kku
      </Card>

      <SectionHeading>Nouns &amp; names</SectionHeading>
      <RowLabel hint="ammā (mom)">singular</RowLabel>
      <Card en="Mom’s" script="அம்மாவோட">
        <Hl>ammāv</Hl>ōḍa
      </Card>
      <Card en="for Mom" script="அம்மாவுக்கு">
        <Hl>ammāvu</Hl>kku
      </Card>
      <RowLabel hint="ammā & appā (mom & dad)">plural</RowLabel>
      <Card en="Mom's & Dad's">ammāvōḍum appāvōḍum</Card>
      <Card en="for Mom & Dad">ammāvukkum appāvukkum</Card>
    </div>
  )
}
