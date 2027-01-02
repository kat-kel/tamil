import {
  Card,
  ColumnTitle,
  ColumnTitles,
  English,
  Highlight,
  Hint,
  RowLabel,
  Script,
  SectionHeading,
  Tamil,
} from '../components/lesson'

export const title = 'Belonging'
export const subtitle = 'whose & for whom'

export default function WhoseForWhom() {
  return (
    <div className="grid grid-cols-[max-content_repeat(2,minmax(0,1fr))] gap-2">
      <ColumnTitles>
        <span />
        <ColumnTitle>
          -ōḍa
          <Hint>
            belongs to
            <br />(<span className="italic">"with" in speech</span>)
          </Hint>
        </ColumnTitle>
        <ColumnTitle>
          -kku
          <Hint>is for</Hint>
        </ColumnTitle>
      </ColumnTitles>

      <SectionHeading>First person</SectionHeading>
      <RowLabel>
        singular
        <Hint>nān (me)</Hint>
      </RowLabel>
      <Card>
        <English>my</English>
        <Tamil>
          <Highlight>enn</Highlight>ōḍa
        </Tamil>
        <Script>என்னோட</Script>
      </Card>
      <Card>
        <English>for me</English>
        <Tamil>
          <Highlight>ena</Highlight>kku
        </Tamil>
        <Script>எனக்கு</Script>
      </Card>
      <RowLabel>
        plural (incl.)
        <Hint>nāmbal (we, with you)</Hint>
      </RowLabel>
      <Card>
        <English>our</English>
        <Tamil>
          <Highlight>nambal</Highlight>ōḍa
        </Tamil>
      </Card>
      <Card>
        <English>for us</English>
        <Tamil>
          <Highlight>nambal</Highlight>kku
        </Tamil>
      </Card>
      <RowLabel>
        plural (excl.)
        <Hint>nāngal (we, without you)</Hint>
      </RowLabel>
      <Card>
        <English>our</English>
        <Tamil>
          <Highlight>engal</Highlight>ōḍa
        </Tamil>
        <Script>எங்களோட</Script>
      </Card>
      <Card>
        <English>for us</English>
        <Tamil>
          <Highlight>engalu</Highlight>kku
        </Tamil>
        <Script>எங்களுக்கு</Script>
      </Card>

      <SectionHeading>Second person</SectionHeading>
      <RowLabel>
        singular
        <Hint>nī (you)</Hint>
      </RowLabel>
      <Card>
        <English>your</English>
        <Tamil>
          <Highlight>unn</Highlight>ōḍa
        </Tamil>
        <Script>உன்னோட</Script>
      </Card>
      <Card>
        <English>for you</English>
        <Tamil>
          <Highlight>una</Highlight>kku
        </Tamil>
        <Script>உனக்கு</Script>
      </Card>
      <RowLabel>
        plural
        <Hint>nīngal (you all)</Hint>
      </RowLabel>
      <Card>
        <English>your</English>
        <Tamil>
          <Highlight>ungal</Highlight>ōḍa
        </Tamil>
        <Script>உங்களோட</Script>
      </Card>
      <Card>
        <English>for you</English>
        <Tamil>
          <Highlight>ungalu</Highlight>kku
        </Tamil>
        <Script>உங்களுக்கு</Script>
      </Card>

      <SectionHeading>Third person</SectionHeading>
      <RowLabel>
        singular (fem.)
        <Hint>aval (she)</Hint>
      </RowLabel>
      <Card>
        <English>her</English>
        <Tamil>
          <Highlight>aval</Highlight>ōḍa
        </Tamil>
        <Script>அவளோட</Script>
      </Card>
      <Card>
        <English>for her</English>
        <Tamil>
          <Highlight>avalu</Highlight>kku
        </Tamil>
        <Script>அவளுக்கு</Script>
      </Card>
      <RowLabel>
        singular (mas.)
        <Hint>avan (he)</Hint>
      </RowLabel>
      <Card>
        <English>his</English>
        <Tamil>
          <Highlight>avan</Highlight>ōḍa
        </Tamil>
        <Script>அவனோட</Script>
      </Card>
      <Card>
        <English>for him</English>
        <Tamil>
          <Highlight>avanu</Highlight>kku
        </Tamil>
        <Script>அவனுக்கு</Script>
      </Card>
      <RowLabel>
        plural
        <Hint>avangal</Hint>
      </RowLabel>
      <Card>
        <English>their</English>
        <Tamil>
          <Highlight>avangal</Highlight>ōḍa
        </Tamil>
        <Script>அவங்களோட</Script>
      </Card>
      <Card>
        <English>for them</English>
        <Tamil>
          <Highlight>avangalu</Highlight>kku
        </Tamil>
        <Script>அவங்களுக்கு</Script>
      </Card>

      <SectionHeading>Question</SectionHeading>
      <RowLabel>
        who
        <Hint>yāru</Hint>
      </RowLabel>
      <Card>
        <English>whose?</English>
        <Tamil>
          <Highlight>yār</Highlight>ōḍa
        </Tamil>
        <Script>யாரோட</Script>
      </Card>
      <Card>
        <English>for whom?</English>
        <Tamil>
          <Highlight>yāru</Highlight>kku
        </Tamil>
        <Script>யாருக்கு</Script>
      </Card>

      <SectionHeading>Nouns &amp; names</SectionHeading>
      <RowLabel>
        singular
        <Hint>ammā (mom)</Hint>
      </RowLabel>
      <Card>
        <English>Mom’s</English>
        <Tamil>
          <Highlight>ammāv</Highlight>ōḍa
        </Tamil>
        <Script>அம்மாவோட</Script>
      </Card>
      <Card>
        <English>for Mom</English>
        <Tamil>
          <Highlight>ammāvu</Highlight>kku
        </Tamil>
        <Script>அம்மாவுக்கு</Script>
      </Card>
      <RowLabel>
        plural
        <Hint>ammā &amp; appā (mom &amp; dad)</Hint>
      </RowLabel>
      <Card>
        <English>Mom's &amp; Dad's</English>
        <Tamil>
          <Highlight>ammāv</Highlight>
          ōḍ<Highlight className="text-purple">um</Highlight>
          <br />
          <Highlight>appāv</Highlight>
          ōḍ<Highlight className="text-purple">um</Highlight>
        </Tamil>
      </Card>
      <Card>
        <English>for Mom &amp; Dad</English>
        <Tamil>
          <Highlight>ammāvu</Highlight>
          kk<Highlight className="text-purple">um</Highlight>
          <br />
          <Highlight>appāvu</Highlight>
          kk<Highlight className="text-purple">um</Highlight>
        </Tamil>
      </Card>
    </div>
  )
}
