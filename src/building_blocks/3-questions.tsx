import {
  Box,
  Card,
  ColumnTitle,
  ColumnTitles,
  English,
  Highlight,
  Hint,
  SectionHeading,
  Tamil,
  Script,
} from '../components/lesson'

export const title = 'Questions'
export const subtitle = 'What, where, when, how, who'

export default function Questions() {
  return (
    <div className="grid grid-cols-3 gap-2">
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
      <Card>
        <English>who?</English>
        <Tamil>
          <Highlight>yāru</Highlight>?
        </Tamil>
        <Script>
          <Highlight>யாரு</Highlight>?
        </Script>
      </Card>
      {/* Base 2 - yārkūḍa */}
      <Card>
        <English>with whom?</English>
        <Tamil>
          <Highlight>yār</Highlight>kūḍa?
        </Tamil>
        <Script>
          <Highlight>யார்</Highlight>கூட?
        </Script>
      </Card>
      {/* Base 3 - yārukku */}
      <Card>
        <English>for/to whom?</English>
        <Tamil>
          <Highlight>yāru</Highlight>kku?
        </Tamil>
        <Script>
          <Highlight>யாரு</Highlight>க்கு?
        </Script>
      </Card>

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

      <SectionHeading>What</SectionHeading>
      {/* Base 1 - enna */}
      <Card>
        <English>what?</English>
        <Tamil>
          <Highlight>enna</Highlight>?
        </Tamil>
        <Script>
          <Highlight>என்ன</Highlight>
        </Script>
      </Card>
      {/* Base 2 - ennattukku */}
      <div className="col-start-3 grid">
        <Card>
          <English>for what? / why?</English>
          <Tamil>
            <Highlight>enna</Highlight>
            <Highlight className="text-purple">ttu</Highlight>kku?
          </Tamil>
          <Script>
            <Highlight>என்ன</Highlight>
            <Highlight className="text-purple">த்து</Highlight>க்கு?
          </Script>
        </Card>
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
      {/* Section 2 */}
      <SectionHeading>Which</SectionHeading>
      {/* Base 1 - edu */}
      <Card>
        <English>which?</English>
        <Tamil>
          <Highlight>edu</Highlight>?
        </Tamil>
        <Script>
          <Highlight>எது</Highlight>
        </Script>
      </Card>
      {/* Base 2  - edukūḍa */}
      <Card>
        <English>with which?</English>
        <Tamil>
          <Highlight>edu</Highlight>
          kūḍa?
        </Tamil>
        <Script>
          <Highlight>எது</Highlight>கூட
        </Script>
      </Card>
      {/* Base 3 - edukku */}
      <Card>
        <English>for which?</English>
        <Tamil>
          <Highlight>edu</Highlight>kku?
        </Tamil>
        <Script>
          <Highlight>எது</Highlight>
          க்கு
        </Script>
      </Card>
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
        <English>what would this be good with?</English>
        <Tamil>
          idu{' '}
          <Box>
            <Highlight>edu</Highlight>kūda
          </Box>{' '}
          nallā irukkum?
        </Tamil>
        <Script>
          இது <Highlight>எது</Highlight>கூட நல்லா இருக்கும்?
        </Script>
      </Card>
      {/* Example 3 - edukku */}
      <Card>
        <English>what is this for?</English>
        <Tamil>
          idu{' '}
          <Box>
            <Highlight>edu</Highlight>kku
          </Box>
          ?
        </Tamil>
        <Script>
          இது <Highlight>எது</Highlight>க்கு
        </Script>
      </Card>
      <SectionHeading>When</SectionHeading>
      <SectionHeading>Where</SectionHeading>
      {/* Base 1 - enga */}
      <Card>
        <English>when?</English>
        <Tamil>
          <Highlight>eppo</Highlight>?
        </Tamil>
      </Card>
      {/* Base 2 - eppolendu */}
      <Card>
        <English>since when?</English>
        <Tamil>
          <Highlight>eppo</Highlight>lendu?
        </Tamil>
      </Card>
      {/* Base 3 - eppovukulle */}
      <Card>
        <English>by when/ within when?</English>
        <Tamil>
          <Highlight>eppo</Highlight>vukulle
        </Tamil>
      </Card>
    </div>
  )
}
