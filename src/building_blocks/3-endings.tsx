import {
  Box,
  Card,
  ColumnTitle,
  ColumnTitles,
  English,
  Highlight,
  Hint,
  Script,
  SectionHeading,
  StaticCard,
  Tamil,
} from '../components/lesson'

export const title = 'Adding endings'
export const subtitle = 'for, in, from, since'

export default function Endings() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="col-span-full grid grid-cols-subgrid">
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
        <StaticCard>
          <English>for this</English>
          <Tamil>
            idu<Highlight>kku</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>for that</English>
          <Tamil>
            adu<Highlight>kku</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>what for / why</English>
          <Tamil>
            edu<Highlight>kku</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>what is this called?</English>
          <Tamil>
            <Box>
              idu<Highlight>kku</Highlight>
            </Box>{' '}
            enna pēru?
          </Tamil>
          <Script>
            இது<Highlight>க்கு</Highlight> என்ன பேரு?
          </Script>
        </Card>
        <Card>
          <English>there’s no time for that</English>
          <Tamil>
            <Box>
              adu<Highlight>kku</Highlight>
            </Box>{' '}
            nēram ille
          </Tamil>
          <Script>
            அது<Highlight>க்கு</Highlight> நேரம் இல்லே
          </Script>
        </Card>
        <Card>
          <English>why did you come?</English>
          <Tamil>
            <Box>
              edu<Highlight>kku</Highlight>
            </Box>{' '}
            vandē?
          </Tamil>
          <Script>
            எது<Highlight>க்கு</Highlight> வந்தே?
          </Script>
        </Card>

        <SectionHeading>
          In<Hint>லே - le</Hint>
        </SectionHeading>
        <StaticCard>
          <English>in this</English>
          <Tamil>
            idu<Highlight>le</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>in that</English>
          <Tamil>
            adu<Highlight>le</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>in which</English>
          <Tamil>
            edu<Highlight>le</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>what is in this?</English>
          <Tamil>
            <Box>
              idu<Highlight>le</Highlight>
            </Box>{' '}
            enna irukku?
          </Tamil>
          <Script>
            இது<Highlight>லே</Highlight> என்ன இருக்கு?
          </Script>
        </Card>
        <Card>
          <English>there’s nothing in that</English>
          <Tamil>
            <Box>
              adu<Highlight>le</Highlight>
            </Box>{' '}
            onnum ille
          </Tamil>
          <Script>
            அது<Highlight>லே</Highlight> ஒண்ணும் இல்லே
          </Script>
        </Card>
        <Card>
          <English>which one is the key in?</English>
          <Tamil>
            sāvi{' '}
            <Box>
              edu<Highlight>le</Highlight>
            </Box>{' '}
            irukku?
          </Tamil>
          <Script>
            சாவி எது<Highlight>லே</Highlight> இருக்கு?
          </Script>
        </Card>

        <SectionHeading>
          From a place<Hint>ஏந்து - ēndu</Hint>
        </SectionHeading>
        <StaticCard>
          <English>from here</English>
          <Tamil>
            ing<Highlight>ēndu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>from there</English>
          <Tamil>
            ang<Highlight>ēndu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>from where</English>
          <Tamil>
            eng<Highlight>ēndu</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>it’s very far from here</English>
          <Tamil>
            <Box>
              ing<Highlight>ēndu</Highlight>
            </Box>{' '}
            romba dūram
          </Tamil>
          <Script>
            இங்<Highlight>கேந்து</Highlight> ரொம்ப தூரம்
          </Script>
        </Card>
        <Card>
          <English>I came from there</English>
          <Tamil>
            <Box>
              ang<Highlight>ēndu</Highlight>
            </Box>{' '}
            vandēn
          </Tamil>
          <Script>
            அங்<Highlight>கேந்து</Highlight> வந்தேன்
          </Script>
        </Card>
        <Card>
          <English>where did you come from?</English>
          <Tamil>
            <Box>
              eng<Highlight>ēndu</Highlight>
            </Box>{' '}
            vandē?
          </Tamil>
          <Script>
            எங்<Highlight>கேந்து</Highlight> வந்தே?
          </Script>
        </Card>

        <SectionHeading>
          Since a time<Hint>லேந்து - lēndu</Hint>
        </SectionHeading>
        <StaticCard>
          <English>from now on</English>
          <Tamil>
            ippo<Highlight className="text-purple">lē</Highlight>
            <Highlight>ndu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>since then</English>
          <Tamil>
            appo<Highlight className="text-purple">lē</Highlight>
            <Highlight>ndu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>since when</English>
          <Tamil>
            eppo<Highlight className="text-purple">lē</Highlight>
            <Highlight>ndu</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>let’s speak Tamil from now on</English>
          <Tamil>
            <Box>
              ippo<Highlight className="text-purple">lē</Highlight>
              <Highlight>ndu</Highlight>
            </Box>{' '}
            tamizh pēsalām
          </Tamil>
          <Script>
            இப்போ<Highlight className="text-purple">லே</Highlight>
            <Highlight>ந்து</Highlight> தமிழ் பேசலாம்
          </Script>
        </Card>
        <Card>
          <English>I’ve been here since then</English>
          <Tamil>
            <Box>
              appo<Highlight className="text-purple">lē</Highlight>
              <Highlight>ndu</Highlight>
            </Box>{' '}
            inga irukkēn
          </Tamil>
          <Script>
            அப்போ<Highlight className="text-purple">லே</Highlight>
            <Highlight>ந்து</Highlight> இங்க இருக்கேன்
          </Script>
        </Card>
        <Card>
          <English>since when have you known?</English>
          <Tamil>
            <Box>
              eppo<Highlight className="text-purple">lē</Highlight>
              <Highlight>ndu</Highlight>
            </Box>{' '}
            teriyum?
          </Tamil>
          <Script>
            எப்போ<Highlight className="text-purple">லே</Highlight>
            <Highlight>ந்து</Highlight> தெரியும்?
          </Script>
        </Card>
      </div>
    </div>
  )
}
