import {
  Box,
  Card,
  ColumnTitle,
  ColumnTitles,
  English,
  Highlight,
  Hint,
  SectionHeading,
  StaticCard,
  Tamil,
  Script,
} from '../components/lesson'

export const title = 'Questions'
export const subtitle = 'What, why, where, when, how, who'

export default function Questions() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="col-span-full grid grid-cols-subgrid">
        <ColumnTitles>
          <ColumnTitle>base</ColumnTitle>
          <ColumnTitle>
            -kūḍa
            <Hint>comitative</Hint>
          </ColumnTitle>
          <ColumnTitle>
            -kku
            <Hint>dative</Hint>
          </ColumnTitle>
        </ColumnTitles>
        <SectionHeading>Who</SectionHeading>
        {/* Base 1 - yāru */}
        <StaticCard>
          <English>who</English>
          <Tamil>
            <Highlight>yāru</Highlight>
          </Tamil>
        </StaticCard>
        {/* Base 2 - yārkūḍa */}
        <StaticCard>
          <English>with whom</English>
          <Tamil>
            <Highlight>yār</Highlight>kūḍa
          </Tamil>
        </StaticCard>
        {/* Base 3 - yārukku */}
        <StaticCard>
          <English>for whom</English>
          <Tamil>
            <Highlight>yāru</Highlight>kku
          </Tamil>
        </StaticCard>

        {/* Example 1 - yāru */}
        <Card>
          <English>who came?</English>
          <Tamil>
            <Box>
              <Highlight>yāru</Highlight>
            </Box>{' '}
            vandā?
          </Tamil>
          <Script>
            <Highlight>யாரு</Highlight> வந்தா?
          </Script>
        </Card>

        {/* Example 2 - yārukūḍa */}
        <Card>
          <English>who did you come with?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>kūḍa
            </Box>{' '}
            vandē?
          </Tamil>
          <Script>
            <Highlight>யார்</Highlight> கூட வந்தே?
          </Script>
        </Card>

        {/* Example 3 - yārukku */}
        <Card>
          <English>who is this for?</English>
          <Tamil>
            idu{' '}
            <Box>
              <Highlight>yāru</Highlight>kku
            </Box>
            ?
          </Tamil>
          <Script>
            இது <Highlight>யாரு</Highlight>க்கு?
          </Script>
        </Card>

        <SectionHeading>Which</SectionHeading>
        {/* Base 1 - edu */}
        <StaticCard>
          <English>which</English>
          <Tamil>
            <Highlight>edu</Highlight>
          </Tamil>
        </StaticCard>
        {/* Base 2  - edukūḍa */}
        <StaticCard>
          <English>with which</English>
          <Tamil>
            <Highlight>edu</Highlight>
            kūḍa
          </Tamil>
        </StaticCard>
        {/* Base 3 - edukku */}
        <StaticCard>
          <English>what for / why</English>
          <Tamil>
            <Highlight>edu</Highlight>kku
          </Tamil>
        </StaticCard>
        {/* Example 1 - edu */}
        <Card>
          <English>which do you want?</English>
          <Tamil>
            <Box>
              <Highlight>edu</Highlight>
            </Box>{' '}
            vēṇum?
          </Tamil>
          <Script>
            <Highlight>எது</Highlight> வேணும்?
          </Script>
        </Card>
        {/* Example 2 - edukūḍa */}
        <Card>
          <English>what would this (one) be good with?</English>
          <Tamil>
            idu{' '}
            <Box>
              <Highlight>edu</Highlight>kūḍa
            </Box>{' '}
            nallā irukkum?
          </Tamil>
          <Script>
            இது <Highlight>எது</Highlight>கூட நல்லா இருக்கும்?
          </Script>
        </Card>
        {/* Example 3 - edukku */}
        <Card>
          <English>what is this (one) for?</English>
          <Tamil>
            idu{' '}
            <Box>
              <Highlight>edu</Highlight>kku
            </Box>
            ?
          </Tamil>
          <Script>
            இது <Highlight>எது</Highlight>க்கு?
          </Script>
        </Card>

        <SectionHeading>What</SectionHeading>
        {/* Base 1 - enna */}
        <StaticCard>
          <English>what</English>
          <Tamil>
            <Highlight>enna</Highlight>
          </Tamil>
        </StaticCard>
        {/* Base 2 - ennattukku */}
        <div className="col-start-3 grid">
          <StaticCard>
            <English>for what / why</English>
            <Tamil>
              <Highlight>enna</Highlight>
              <Highlight className="text-purple">ttu</Highlight>kku
            </Tamil>
          </StaticCard>
        </div>
        {/* Example 1 - enna */}
        <div className="col-start-1 grid">
          <Card>
            <English>what do you want?</English>
            <Tamil>
              <Box>
                <Highlight>enna</Highlight>
              </Box>{' '}
              vēṇum?
            </Tamil>
            <Script>
              <Highlight>என்ன</Highlight> வேணும்?
            </Script>
          </Card>
        </div>
        {/* Example 2 - ennatukku */}
        <div className="col-start-3 grid">
          <Card>
            <English>what do you want this for?</English>
            <Tamil>
              idu{' '}
              <Box>
                <Highlight>enna</Highlight>
                <Highlight className="text-purple">ttu</Highlight>
                kku
              </Box>{' '}
              vēṇum?
            </Tamil>
            <Script>
              இது <Highlight>என்ன</Highlight>
              <Highlight className="text-purple">த்து</Highlight>க்கு வேணும்?
            </Script>
          </Card>
        </div>

        <SectionHeading>Why</SectionHeading>
        {/* Base 1 - ēn */}
        <StaticCard>
          <English>why</English>
          <Tamil>
            <Highlight>ēn</Highlight>
          </Tamil>
        </StaticCard>
        {/* Example 1 - ēn */}
        <div className="col-start-1 grid">
          <Card>
            <English>why are you laughing?</English>
            <Tamil>
              <Box>
                <Highlight>ēn</Highlight>
              </Box>{' '}
              sirikkirē?
            </Tamil>
            <Script>
              <Highlight>ஏன்</Highlight> சிரிக்கிறே?
            </Script>
          </Card>
        </div>

        <SectionHeading>How</SectionHeading>
        <StaticCard>
          <English>how</English>
          <Tamil>
            <Highlight>eppaḍi</Highlight>
          </Tamil>
        </StaticCard>
        <div className="col-start-1 grid">
          <Card>
            <English>How must I do this?</English>
            <Tamil>
              <Box>
                <Highlight>eppaḍi</Highlight>
              </Box>{' '}
              paṇṇaṇum?
            </Tamil>
            <Script>
              <Highlight>எப்படி</Highlight> பண்ணணும்?
            </Script>
          </Card>
        </div>
      </div>

      <div className="col-span-full mt-8 grid grid-cols-subgrid border-t-2 border-line pt-3">
        <ColumnTitles>
          <ColumnTitle>base</ColumnTitle>
          <ColumnTitle>
            -ndu
            <Hint>from</Hint>
          </ColumnTitle>
        </ColumnTitles>
        <SectionHeading>When</SectionHeading>
        {/* Base 1 - enga */}
        <StaticCard>
          <English>when</English>
          <Tamil>
            <Highlight>eppo</Highlight>
          </Tamil>
        </StaticCard>

        {/* Base 2 - eppolendu */}
        <StaticCard>
          <English>since when</English>
          <Tamil>
            <Highlight>eppo</Highlight>
            <Highlight className="text-purple">le</Highlight>ndu
          </Tamil>
        </StaticCard>

        {/* Example 1 - eppo */}
        <div className="col-start-1 grid">
          <Card>
            <English>when is the bus?</English>
            <Tamil>
              bus{' '}
              <Box>
                <Highlight>eppo</Highlight>
              </Box>
              ?
            </Tamil>
            <Script>
              பஸ் <Highlight>எப்போ</Highlight>?
            </Script>
          </Card>
        </div>

        {/* Example 2 - eppolendu */}
        <div className="col-start-2 grid">
          <Card>
            <English>how long have you been here?</English>
            <Tamil>
              <Box>
                <Highlight>eppo</Highlight>
                <Highlight className="text-purple">le</Highlight>ndu
              </Box>{' '}
              inga irukkē?
            </Tamil>
            <Script>
              <Highlight>எப்போ</Highlight>
              <Highlight className="text-purple">லே</Highlight>ந்து இங்க இருக்கே?
            </Script>
          </Card>
        </div>

        <SectionHeading>Where</SectionHeading>
        {/* Base 1 - enga */}
        <StaticCard>
          <English>where</English>
          <Tamil>
            <Highlight>enga</Highlight>
          </Tamil>
        </StaticCard>

        {/* Base 2 - engaindu */}
        <StaticCard>
          <English>from where</English>
          <Tamil>
            <Highlight>enga</Highlight>
            <Highlight className="text-purple">i</Highlight>
            ndu
          </Tamil>
        </StaticCard>

        <div className="col-start-1 grid">
          <Card>
            <English>where is it?</English>
            <Tamil>
              <Box>
                <Highlight>enga</Highlight>
              </Box>{' '}
              irukku?
            </Tamil>
            <Script>
              <Highlight>எங்க</Highlight> இருக்கு?
            </Script>
          </Card>
        </div>

        <div className="col-start-2 grid">
          <Card>
            <English>where are you coming from?</English>
            <Tamil>
              <Box>
                <Highlight>enga</Highlight>
                <Highlight className="text-purple">i</Highlight>ndu
              </Box>{' '}
              varē?
            </Tamil>
            <Script>
              <Highlight>எங்க</Highlight>
              <Highlight className="text-purple">யி</Highlight>ந்து வரே?
            </Script>
          </Card>
        </div>
      </div>
    </div>
  )
}
