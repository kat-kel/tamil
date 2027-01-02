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

export const title = 'Adding endings'
export const subtitle = 'for, in, from, since'

export default function Endings() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ColumnTitles>
        <ColumnTitle>
          i-<Hint>near</Hint>
        </ColumnTitle>
        <ColumnTitle>
          a-<Hint>far</Hint>
        </ColumnTitle>
        <ColumnTitle>
          e-<Hint>question</Hint>
        </ColumnTitle>
      </ColumnTitles>

      <SectionHeading>
        For<Hint>க்கு - kku</Hint>
      </SectionHeading>
      <Card>
        <English>for this</English>
        <Tamil>
          idu<Highlight>kku</Highlight>
        </Tamil>
        <Script>இதுக்கு</Script>
      </Card>
      <Card>
        <English>for that</English>
        <Tamil>
          adu<Highlight>kku</Highlight>
        </Tamil>
        <Script>அதுக்கு</Script>
      </Card>
      <Card>
        <English>what for? / why?</English>
        <Tamil>
          edu<Highlight>kku</Highlight>?
        </Tamil>
        <Script>எதுக்கு?</Script>
      </Card>

      <SectionHeading>
        In<Hint>லே - le</Hint>
      </SectionHeading>
      <Card>
        <English>in this</English>
        <Tamil>
          idu<Highlight>le</Highlight>
        </Tamil>
        <Script>இதுலே</Script>
      </Card>
      <Card>
        <English>in that</English>
        <Tamil>
          adu<Highlight>le</Highlight>
        </Tamil>
        <Script>அதுலே</Script>
      </Card>
      <Card>
        <English>in which?</English>
        <Tamil>
          edu<Highlight>le</Highlight>?
        </Tamil>
        <Script>எதுலே?</Script>
      </Card>

      <SectionHeading>
        From a place<Hint>ந்து - ndu</Hint>
      </SectionHeading>
      <Card>
        <English>from here</English>
        <Tamil>
          inga<Highlight className="text-purple">i</Highlight>
          <Highlight>ndu</Highlight>
        </Tamil>
        <Script>இங்கயிந்து</Script>
      </Card>
      <Card>
        <English>from there</English>
        <Tamil>
          anga<Highlight className="text-purple">i</Highlight>
          <Highlight>ndu</Highlight>
        </Tamil>
        <Script>அங்கயிந்து</Script>
      </Card>
      <Card>
        <English>from where?</English>
        <Tamil>
          enga<Highlight className="text-purple">i</Highlight>
          <Highlight>ndu</Highlight>?
        </Tamil>
        <Script>எங்கயிந்து?</Script>
      </Card>

      <SectionHeading>
        Since a time<Hint>லேந்து - lendu</Hint>
      </SectionHeading>
      <Card>
        <English>from now on</English>
        <Tamil>
          ippo<Highlight className="text-purple">le</Highlight>
          <Highlight>ndu</Highlight>
        </Tamil>
        <Script>இப்போலேந்து</Script>
      </Card>
      <Card>
        <English>since then</English>
        <Tamil>
          appo<Highlight className="text-purple">le</Highlight>
          <Highlight>ndu</Highlight>
        </Tamil>
        <Script>அப்போலேந்து</Script>
      </Card>
      <Card>
        <English>since when?</English>
        <Tamil>
          eppo<Highlight className="text-purple">le</Highlight>
          <Highlight>ndu</Highlight>?
        </Tamil>
        <Script>எப்போலேந்து?</Script>
      </Card>
    </div>
  )
}
