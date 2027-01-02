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

export const title = 'Any, some, none'
export const subtitle = 'when a question word stops asking'

export default function AnySomeNone() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ColumnTitles>
        <ColumnTitle>
          -āvadu<Hint>any, some</Hint>
        </ColumnTitle>
        <ColumnTitle>
          -ō<Hint>some, not sure which</Hint>
        </ColumnTitle>
        <ColumnTitle>
          -um<Hint>none, or always</Hint>
        </ColumnTitle>
      </ColumnTitles>
      <div className="col-span-full grid grid-cols-subgrid">
        <SectionHeading>
          People<Hint>யாரு - yāru</Hint>
        </SectionHeading>
        <StaticCard>
          <English>anyone</English>
          <Tamil>
            <Highlight>yār</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>someone</English>
          <Tamil>
            <Highlight>yār</Highlight>ō
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>no one</English>
          <Tamil>
            <Highlight>yār</Highlight>um
          </Tamil>
        </StaticCard>
        <Card>
          <English>is anyone there?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>āvadu
            </Box>{' '}
            irukkāḷā?
          </Tamil>
          <Script>
            <Highlight>யாராவது</Highlight> இருக்காளா?
          </Script>
        </Card>
        <Card>
          <English>someone has come</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>ō
            </Box>{' '}
            vandirukkā
          </Tamil>
          <Script>
            <Highlight>யாரோ</Highlight> வந்திருக்கா
          </Script>
        </Card>
        <Card>
          <English>no one came</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>um
            </Box>{' '}
            varale
          </Tamil>
          <Script>
            <Highlight>யாரும்</Highlight> வரலே
          </Script>
        </Card>

        <SectionHeading>
          To people<Hint>யாருக்கு - yārukku</Hint>
        </SectionHeading>
        <StaticCard>
          <English>for anyone</English>
          <Tamil>
            <Highlight>yāru</Highlight>
            <Highlight className="text-purple">kk</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>to someone</English>
          <Tamil>
            <Highlight>yāru</Highlight>
            <Highlight className="text-purple">kk</Highlight>ō
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>to no one</English>
          <Tamil>
            <Highlight>yāru</Highlight>
            <Highlight className="text-purple">kk</Highlight>um
          </Tamil>
        </StaticCard>
        <Card>
          <English>does anyone want coffee?</English>
          <Tamil>
            <Box>
              <Highlight>yāru</Highlight>
              <Highlight className="text-purple">kk</Highlight>āvadu
            </Box>{' '}
            kāppi vēṇumā?
          </Tamil>
          <Script>
            <Highlight>யாருக்காவது</Highlight> காப்பி வேணுமா?
          </Script>
        </Card>
        <Card>
          <English>someone has a fever</English>
          <Tamil>
            <Box>
              <Highlight>yāru</Highlight>
              <Highlight className="text-purple">kk</Highlight>ō
            </Box>{' '}
            juram
          </Tamil>
          <Script>
            <Highlight>யாருக்கோ</Highlight> ஜுரம்
          </Script>
        </Card>
        <Card>
          <English>no one knows</English>
          <Tamil>
            <Box>
              <Highlight>yāru</Highlight>
              <Highlight className="text-purple">kk</Highlight>um
            </Box>{' '}
            teriyādu
          </Tamil>
          <Script>
            <Highlight>யாருக்கும்</Highlight> தெரியாது
          </Script>
        </Card>

        <SectionHeading>
          Things<Hint>எது - edu</Hint>
        </SectionHeading>
        <StaticCard>
          <English>anything</English>
          <Tamil>
            <Highlight>ēd</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>something</English>
          <Tamil>
            <Highlight>ēd</Highlight>ō
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>nothing</English>
          <Tamil>
            <Highlight>edu</Highlight>
            <Highlight className="text-purple">v</Highlight>um
          </Tamil>
        </StaticCard>
        <Card>
          <English>do you want anything?</English>
          <Tamil>
            <Box>
              <Highlight>ēd</Highlight>āvadu
            </Box>{' '}
            vēṇumā?
          </Tamil>
          <Script>
            <Highlight>ஏதாவது</Highlight> வேணுமா?
          </Script>
        </Card>
        <Card>
          <English>there’s something there</English>
          <Tamil>
            <Box>
              <Highlight>ēd</Highlight>ō
            </Box>{' '}
            irukku
          </Tamil>
          <Script>
            <Highlight>ஏதோ</Highlight> இருக்கு
          </Script>
        </Card>
        <Card>
          <English>I don’t want anything</English>
          <Tamil>
            <Box>
              <Highlight>edu</Highlight>
              <Highlight className="text-purple">v</Highlight>um
            </Box>{' '}
            vēṇḍām
          </Tamil>
          <Script>
            <Highlight>எதுவும்</Highlight> வேண்டாம்
          </Script>
        </Card>

        <SectionHeading>
          Times<Hint>எப்போ - eppo</Hint>
        </SectionHeading>
        <StaticCard>
          <English>sometime</English>
          <Tamil>
            <Highlight>eppa</Highlight>
            <Highlight className="text-purple">v</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>ages ago</English>
          <Tamil>
            <Highlight>eppa</Highlight>
            <Highlight className="text-purple">v</Highlight>ō
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>always</English>
          <Tamil>
            <Highlight>eppa</Highlight>
            <Highlight className="text-purple">v</Highlight>um
          </Tamil>
        </StaticCard>
        <Card>
          <English>come sometime</English>
          <Tamil>
            <Box>
              <Highlight>eppa</Highlight>
              <Highlight className="text-purple">v</Highlight>āvadu
            </Box>{' '}
            vā
          </Tamil>
          <Script>
            <Highlight>எப்பவாவது</Highlight> வா
          </Script>
        </Card>
        <Card>
          <English>I ate ages ago</English>
          <Tamil>
            <Box>
              <Highlight>eppa</Highlight>
              <Highlight className="text-purple">v</Highlight>ō
            </Box>{' '}
            sāpṭāchu
          </Tamil>
          <Script>
            <Highlight>எப்பவோ</Highlight> சாப்டாச்சு
          </Script>
        </Card>
        <Card>
          <English>always late!</English>
          <Tamil>
            <Box>
              <Highlight>eppa</Highlight>
              <Highlight className="text-purple">v</Highlight>um
            </Box>{' '}
            late!
          </Tamil>
          <Script>
            <Highlight>எப்பவும்</Highlight> லேட்!
          </Script>
        </Card>

        <SectionHeading>
          Places<Hint>எங்க - enga</Hint>
        </SectionHeading>
        <StaticCard>
          <English>somewhere</English>
          <Tamil>
            <Highlight>enga</Highlight>
            <Highlight className="text-purple">y</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>somewhere or other</English>
          <Tamil>
            <Highlight>enga</Highlight>
            <Highlight className="text-purple">y</Highlight>ō
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>nowhere</English>
          <Tamil>
            <Highlight>enga</Highlight>
            <Highlight className="text-purple">y</Highlight>um
          </Tamil>
        </StaticCard>
        <Card>
          <English>shall we go somewhere?</English>
          <Tamil>
            <Box>
              <Highlight>enga</Highlight>
              <Highlight className="text-purple">y</Highlight>āvadu
            </Box>{' '}
            pōlāmā?
          </Tamil>
          <Script>
            <Highlight>எங்கயாவது</Highlight> போலாமா?
          </Script>
        </Card>
        <Card>
          <English>the key is somewhere or other</English>
          <Tamil>
            sāvi{' '}
            <Box>
              <Highlight>enga</Highlight>
              <Highlight className="text-purple">y</Highlight>ō
            </Box>{' '}
            irukku
          </Tamil>
          <Script>
            சாவி <Highlight>எங்கயோ</Highlight> இருக்கு
          </Script>
        </Card>
        <Card>
          <English>I didn’t go anywhere</English>
          <Tamil>
            <Box>
              <Highlight>enga</Highlight>
              <Highlight className="text-purple">y</Highlight>um
            </Box>{' '}
            pōgale
          </Tamil>
          <Script>
            <Highlight>எங்கயும்</Highlight> போகலே
          </Script>
        </Card>

        <SectionHeading>
          Ways<Hint>எப்படி - eppaḍi</Hint>
        </SectionHeading>
        <StaticCard>
          <English>one way or another</English>
          <Tamil>
            <Highlight>eppaḍi</Highlight>
            <Highlight className="text-purple">y</Highlight>āvadu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>somehow</English>
          <Tamil>
            <Highlight>eppaḍi</Highlight>
            <Highlight className="text-purple">y</Highlight>ō
          </Tamil>
        </StaticCard>
        <span />
        <Card>
          <English>get here one way or another!</English>
          <Tamil>
            <Box>
              <Highlight>eppaḍi</Highlight>
              <Highlight className="text-purple">y</Highlight>āvadu
            </Box>{' '}
            vā!
          </Tamil>
          <Script>
            <Highlight>எப்படியாவது</Highlight> வா!
          </Script>
        </Card>
        <Card>
          <English>got here somehow</English>
          <Tamil>
            <Box>
              <Highlight>eppaḍi</Highlight>
              <Highlight className="text-purple">y</Highlight>ō
            </Box>{' '}
            vandāchu
          </Tamil>
          <Script>
            <Highlight>எப்படியோ</Highlight> வந்தாச்சு
          </Script>
        </Card>
      </div>
    </div>
  )
}
