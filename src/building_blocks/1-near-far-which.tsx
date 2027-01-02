import {
  Card,
  ColumnTitle,
  ColumnTitles,
  English,
  Highlight,
  Hint,
  Script,
  SectionHeading,
  Tamil,
} from '../components/lesson'

export const title = 'Things in proximity'
export const subtitle = 'near & far'

export default function NearFarWhich() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ColumnTitles>
        <ColumnTitle>
          i-
          <Hint>near</Hint>
        </ColumnTitle>
        <ColumnTitle>
          a-
          <Hint>far</Hint>
        </ColumnTitle>
        <ColumnTitle>
          e-
          <Hint>question</Hint>
        </ColumnTitle>
      </ColumnTitles>

      <SectionHeading>
        Noun
        <Hint>து - du</Hint>
      </SectionHeading>
      <Card>
        <English>this</English>
        <Tamil>
          i<Highlight>du</Highlight>
        </Tamil>
        <Script>இது</Script>
      </Card>
      <Card>
        <English>that</English>
        <Tamil>
          a<Highlight>du</Highlight>
        </Tamil>
        <Script>அது</Script>
      </Card>
      <Card>
        <English>which one?</English>
        <Tamil>
          e<Highlight>du</Highlight>?
        </Tamil>
        <Script>எது?</Script>
      </Card>

      <SectionHeading>
        Determiner
        <Hint>ந்த - nda</Hint>
      </SectionHeading>
      <Card>
        <English>this ___</English>
        <Tamil>
          i<Highlight>nda</Highlight> ___
        </Tamil>
        <Script>இந்த ___</Script>
      </Card>
      <Card>
        <English>that ___</English>
        <Tamil>
          a<Highlight>nda</Highlight> ___
        </Tamil>
        <Script>அந்த ___</Script>
      </Card>
      <Card>
        <English>which ___?</English>
        <Tamil>
          e<Highlight>nda</Highlight> ___?
        </Tamil>
        <Script>எந்த ___?</Script>
      </Card>

      <SectionHeading>
        Place
        <Hint>ங்க - nga</Hint>
      </SectionHeading>
      <Card>
        <English>here</English>
        <Tamil>
          i<Highlight>nga</Highlight>
        </Tamil>
        <Script>இங்க</Script>
      </Card>
      <Card>
        <English>there</English>
        <Tamil>
          a<Highlight>nga</Highlight>
        </Tamil>
        <Script>அங்க</Script>
      </Card>
      <Card>
        <English>where?</English>
        <Tamil>
          e<Highlight>nga</Highlight>?
        </Tamil>
        <Script>எங்க?</Script>
      </Card>

      <SectionHeading>
        Time
        <Hint>ப்போ - ppo</Hint>
      </SectionHeading>
      <Card>
        <English>now</English>
        <Tamil>
          i<Highlight>ppo</Highlight>
        </Tamil>
        <Script>இப்போ</Script>
      </Card>
      <Card>
        <English>then</English>
        <Tamil>
          a<Highlight>ppo</Highlight>
        </Tamil>
        <Script>அப்போ</Script>
      </Card>
      <Card>
        <English>when?</English>
        <Tamil>
          e<Highlight>ppo</Highlight>?
        </Tamil>
        <Script>எப்போ?</Script>
      </Card>

      <SectionHeading>
        Manner (How)
        <Hint>ப்படி - ppaḍi</Hint>
      </SectionHeading>
      <Card>
        <English>like this / this way</English>
        <Tamil>
          i<Highlight>ppaḍi</Highlight>
        </Tamil>
        <Script>இப்படி</Script>
      </Card>
      <Card>
        <English>like that / that way</English>
        <Tamil>
          a<Highlight>ppaḍi</Highlight>
        </Tamil>
        <Script>அப்படி</Script>
      </Card>
      <Card>
        <English>how?</English>
        <Tamil>
          e<Highlight>ppaḍi</Highlight>?
        </Tamil>
        <Script>எப்படி?</Script>
      </Card>
    </div>
  )
}
