import { Card, ColumnTitle, ColumnTitles, Hl, SectionHeading } from '../components/lesson'

export const title = 'Things in proximity'
export const subtitle = 'near & far'
export const hasScript = true

export default function NearFarWhich() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ColumnTitles>
        <ColumnTitle hint="near">i-</ColumnTitle>
        <ColumnTitle hint="far">a-</ColumnTitle>
        <ColumnTitle hint="question">e-</ColumnTitle>
      </ColumnTitles>

      <SectionHeading hint="து - du">Noun</SectionHeading>
      <Card en="this" script="இது">
        i<Hl>du</Hl>
      </Card>
      <Card en="that" script="அது">
        a<Hl>du</Hl>
      </Card>
      <Card en="which one?" script="எது?">
        e<Hl>du</Hl>?
      </Card>

      <SectionHeading hint="ந்த - nda">Determiner</SectionHeading>
      <Card en="this ___" script="இந்த ___">
        i<Hl>nda</Hl> ___
      </Card>
      <Card en="that ___" script="அந்த ___">
        a<Hl>nda</Hl> ___
      </Card>
      <Card en="which ___?" script="எந்த ___?">
        e<Hl>nda</Hl> ___?
      </Card>

      <SectionHeading hint="ங்க - nga">Place</SectionHeading>
      <Card en="here" script="இங்க">
        i<Hl>nga</Hl>
      </Card>
      <Card en="there" script="அங்க">
        a<Hl>nga</Hl>
      </Card>
      <Card en="where?" script="எங்க?">
        e<Hl>nga</Hl>?
      </Card>

      <SectionHeading hint="ப்போ - ppo">Time</SectionHeading>
      <Card en="now" script="இப்போ">
        i<Hl>ppo</Hl>
      </Card>
      <Card en="then" script="அப்போ">
        a<Hl>ppo</Hl>
      </Card>
      <Card en="when?" script="எப்போ?">
        e<Hl>ppo</Hl>?
      </Card>

      <SectionHeading hint="ப்படி - ppaḍi">Manner (How)</SectionHeading>
      <Card en="like this / this way" script="இப்படி">
        i<Hl>ppaḍi</Hl>
      </Card>
      <Card en="like that / that way" script="அப்படி">
        a<Hl>ppaḍi</Hl>
      </Card>
      <Card en="how?" script="எப்படி?">
        e<Hl>ppaḍi</Hl>?
      </Card>
    </div>
  )
}
