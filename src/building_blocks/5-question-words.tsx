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

export const title = 'Question words'
export const subtitle = 'every ending, and what it changes'

export default function QuestionWords() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {/* Asking: the endings that keep the word a question. */}
      <div className="col-span-full grid grid-cols-subgrid">
        <SectionHeading>
          Who<Hint>யாரு - yāru</Hint>
        </SectionHeading>
        <StaticCard>
          <English>who</English>
          <Tamil>
            <Highlight>yāru</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>whom</English>
          <Tamil>
            <Highlight>yār</Highlight>e
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>for / to whom</English>
          <Tamil>
            <Highlight>yāru</Highlight>kku
          </Tamil>
        </StaticCard>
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
        <Card>
          <English>who did you see?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>e
            </Box>{' '}
            pāttē?
          </Tamil>
          <Script>
            <Highlight>யாரை</Highlight> பாத்தே?
          </Script>
        </Card>
        <Card>
          <English>who is the coffee for?</English>
          <Tamil>
            <Box>
              <Highlight>yāru</Highlight>kku
            </Box>{' '}
            kāppi?
          </Tamil>
          <Script>
            <Highlight>யாருக்கு</Highlight> காப்பி?
          </Script>
        </Card>
        <div className="col-span-full h-3" />
        <StaticCard>
          <English>whose</English>
          <Tamil>
            <Highlight>yār</Highlight>ōḍa
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>with whom</English>
          <Tamil>
            <Highlight>yār</Highlight>ōḍa
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>who has / to whom</English>
          <Tamil>
            <Highlight>yār</Highlight>kiṭṭa
          </Tamil>
        </StaticCard>
        <Card>
          <English>whose phone is this?</English>
          <Tamil>
            idu{' '}
            <Box>
              <Highlight>yār</Highlight>ōḍa
            </Box>{' '}
            phone?
          </Tamil>
          <Script>
            இது <Highlight>யாரோட</Highlight> ஃபோன்?
          </Script>
        </Card>
        <Card>
          <English>who did you come with?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>ōḍa
            </Box>{' '}
            vandē?
          </Tamil>
          <Script>
            <Highlight>யாரோட</Highlight> வந்தே?
          </Script>
        </Card>
        <Card>
          <English>who has the key?</English>
          <Tamil>
            sāvi{' '}
            <Box>
              <Highlight>yār</Highlight>kiṭṭa
            </Box>{' '}
            irukku?
          </Tamil>
          <Script>
            சாவி <Highlight>யார்கிட்ட</Highlight> இருக்கு?
          </Script>
        </Card>

        <SectionHeading>
          Whose house<Hint>ஆத்து - āttu</Hint>
        </SectionHeading>
        <StaticCard>
          <English>at whose house</English>
          <Tamil>
            <Highlight>yār</Highlight>
            <Highlight className="text-purple">āttu</Highlight>le
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>to whose house</English>
          <Tamil>
            <Highlight>yār</Highlight>
            <Highlight className="text-purple">āttu</Highlight>kku
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>from whose house</English>
          <Tamil>
            <Highlight>yār</Highlight>
            <Highlight className="text-purple">āttu</Highlight>lēndu
          </Tamil>
        </StaticCard>
        <Card>
          <English>whose house are you at?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>
              <Highlight className="text-purple">āttu</Highlight>le
            </Box>{' '}
            irukkē?
          </Tamil>
          <Script>
            <Highlight>யாராத்துலே</Highlight> இருக்கே?
          </Script>
        </Card>
        <Card>
          <English>whose house are you going to?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>
              <Highlight className="text-purple">āttu</Highlight>kku
            </Box>{' '}
            pōrē?
          </Tamil>
          <Script>
            <Highlight>யாராத்துக்கு</Highlight> போறே?
          </Script>
        </Card>
        <Card>
          <English>whose house are you coming from?</English>
          <Tamil>
            <Box>
              <Highlight>yār</Highlight>
              <Highlight className="text-purple">āttu</Highlight>lēndu
            </Box>{' '}
            varē?
          </Tamil>
          <Script>
            <Highlight>
              யாராத்து
              <wbr />
              லேந்து
            </Highlight>{' '}
            வரே?
          </Script>
        </Card>

        <SectionHeading>
          What &amp; which<Hint>என்ன, எது - enna, edu</Hint>
        </SectionHeading>
        <StaticCard>
          <English>what</English>
          <Tamil>
            <Highlight>enna</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>which one</English>
          <Tamil>
            <Highlight>edu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>which ___</English>
          <Tamil>
            <Highlight>enda</Highlight>
          </Tamil>
        </StaticCard>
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
        <Card>
          <English>which one do you want?</English>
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
        <Card>
          <English>which bus?</English>
          <Tamil>
            <Box>
              <Highlight>enda</Highlight>
            </Box>{' '}
            bus?
          </Tamil>
          <Script>
            <Highlight>எந்த</Highlight> பஸ்?
          </Script>
        </Card>
        <div className="col-span-full h-3" />
        <StaticCard>
          <English>what (fed up)</English>
          <Tamil>
            <Highlight>enna</Highlight>
            <Highlight className="text-purple">tt</Highlight>e
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>which one (object)</English>
          <Tamil>
            <Highlight>ed</Highlight>e
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>in which</English>
          <Tamil>
            <Highlight>edu</Highlight>le
          </Tamil>
        </StaticCard>
        <Card>
          <English>what can I even say?</English>
          <Tamil>
            <Box>
              <Highlight>enna</Highlight>
              <Highlight className="text-purple">tt</Highlight>e
            </Box>{' '}
            solradu?
          </Tamil>
          <Script>
            <Highlight>என்னத்தை</Highlight> சொல்றது?
          </Script>
        </Card>
        <Card>
          <English>which one did you take?</English>
          <Tamil>
            <Box>
              <Highlight>ed</Highlight>e
            </Box>{' '}
            eḍuttē?
          </Tamil>
          <Script>
            <Highlight>எதை</Highlight> எடுத்தே?
          </Script>
        </Card>
        <Card>
          <English>what did you come in? (bus, auto)</English>
          <Tamil>
            <Box>
              <Highlight>edu</Highlight>le
            </Box>{' '}
            vandē?
          </Tamil>
          <Script>
            <Highlight>எதுலே</Highlight> வந்தே?
          </Script>
        </Card>

        <SectionHeading>
          Why<Hint>ஏன் - ēn</Hint>
        </SectionHeading>
        <StaticCard>
          <English>why</English>
          <Tamil>
            <Highlight>ēn</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>what for</English>
          <Tamil>
            <Highlight>edu</Highlight>kku
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>what on earth for</English>
          <Tamil>
            <Highlight>enna</Highlight>
            <Highlight className="text-purple">ttu</Highlight>kku
          </Tamil>
        </StaticCard>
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
        <Card>
          <English>what are you laughing for?</English>
          <Tamil>
            <Box>
              <Highlight>edu</Highlight>kku
            </Box>{' '}
            sirikkirē?
          </Tamil>
          <Script>
            <Highlight>எதுக்கு</Highlight> சிரிக்கிறே?
          </Script>
        </Card>
        <Card>
          <English>what on earth are you laughing for?</English>
          <Tamil>
            <Box>
              <Highlight>enna</Highlight>
              <Highlight className="text-purple">ttu</Highlight>kku
            </Box>{' '}
            sirikkirē?
          </Tamil>
          <Script>
            <Highlight>என்னத்துக்கு</Highlight> சிரிக்கிறே?
          </Script>
        </Card>

        <SectionHeading>
          When<Hint>எப்போ - eppo</Hint>
        </SectionHeading>
        <StaticCard>
          <English>when</English>
          <Tamil>
            <Highlight>eppo</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>which day</English>
          <Tamil>
            <Highlight>enni</Highlight>kku
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>at what time</English>
          <Tamil>
            <Highlight>ettane</Highlight> <Highlight className="text-purple">maṇi</Highlight>kku
          </Tamil>
        </StaticCard>
        <Card>
          <English>when are you coming?</English>
          <Tamil>
            <Box>
              <Highlight>eppo</Highlight>
            </Box>{' '}
            varē?
          </Tamil>
          <Script>
            <Highlight>எப்போ</Highlight> வரே?
          </Script>
        </Card>
        <Card>
          <English>which day are you coming?</English>
          <Tamil>
            <Box>
              <Highlight>enni</Highlight>kku
            </Box>{' '}
            varē?
          </Tamil>
          <Script>
            <Highlight>என்னிக்கு</Highlight> வரே?
          </Script>
        </Card>
        <Card>
          <English>what time are you coming?</English>
          <Tamil>
            <Box>
              <Highlight>ettane</Highlight> <Highlight className="text-purple">maṇi</Highlight>kku
            </Box>{' '}
            varē?
          </Tamil>
          <Script>
            <Highlight>எத்தனை மணிக்கு</Highlight> வரே?
          </Script>
        </Card>
        <div className="col-span-full h-3" />
        <StaticCard>
          <English>since when</English>
          <Tamil>
            <Highlight>eppo</Highlight>lēndu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>until when</English>
          <Tamil>
            <Highlight>eppo</Highlight> varaikkum
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>how many days</English>
          <Tamil>
            <Highlight>ettane</Highlight> <Highlight className="text-purple">nāḷ</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>since when have you had a fever?</English>
          <Tamil>
            <Box>
              <Highlight>eppo</Highlight>lēndu
            </Box>{' '}
            juram?
          </Tamil>
          <Script>
            <Highlight>எப்போலேந்து</Highlight> ஜுரம்?
          </Script>
        </Card>
        <Card>
          <English>until when will you be here?</English>
          <Tamil>
            <Box>
              <Highlight>eppo</Highlight>
            </Box>{' '}
            varaikkum iruppē?
          </Tamil>
          <Script>
            <Highlight>எப்போ வரைக்கும்</Highlight> இருப்பே?
          </Script>
        </Card>
        <Card>
          <English>how many days will you stay?</English>
          <Tamil>
            <Box>
              <Highlight>ettane</Highlight> <Highlight className="text-purple">nāḷ</Highlight>
            </Box>{' '}
            iruppē?
          </Tamil>
          <Script>
            <Highlight>எத்தனை நாள்</Highlight> இருப்பே?
          </Script>
        </Card>

        <SectionHeading>
          Where<Hint>எங்க - enga</Hint>
        </SectionHeading>
        <StaticCard>
          <English>where</English>
          <Tamil>
            <Highlight>enga</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>from where</English>
          <Tamil>
            <Highlight>eng</Highlight>ēndu
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>which town</English>
          <Tamil>
            <Highlight>enda</Highlight> <Highlight className="text-purple">ūr</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>where are you going?</English>
          <Tamil>
            <Box>
              <Highlight>enga</Highlight>
            </Box>{' '}
            pōrē?
          </Tamil>
          <Script>
            <Highlight>எங்க</Highlight> போறே?
          </Script>
        </Card>
        <Card>
          <English>where are you coming from?</English>
          <Tamil>
            <Box>
              <Highlight>eng</Highlight>ēndu
            </Box>{' '}
            varē?
          </Tamil>
          <Script>
            <Highlight>எங்கேந்து</Highlight> வரே?
          </Script>
        </Card>
        <Card>
          <English>which town are you from?</English>
          <Tamil>
            <Box>
              <Highlight>enda</Highlight> <Highlight className="text-purple">ūr</Highlight>
            </Box>
            ?
          </Tamil>
          <Script>
            <Highlight>எந்த ஊர்</Highlight>?
          </Script>
        </Card>

        <SectionHeading>
          How<Hint>எப்படி - eppaḍi</Hint>
        </SectionHeading>
        <StaticCard>
          <English>how</English>
          <Tamil>
            <Highlight>eppaḍi</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>how much</English>
          <Tamil>
            <Highlight>evvaḷavu</Highlight>
          </Tamil>
        </StaticCard>
        <StaticCard>
          <English>how many</English>
          <Tamil>
            <Highlight>ettane</Highlight>
          </Tamil>
        </StaticCard>
        <Card>
          <English>how are you?</English>
          <Tamil>
            <Box>
              <Highlight>eppaḍi</Highlight>
            </Box>{' '}
            irukkē?
          </Tamil>
          <Script>
            <Highlight>எப்படி</Highlight> இருக்கே?
          </Script>
        </Card>
        <Card>
          <English>how much is this?</English>
          <Tamil>
            idu{' '}
            <Box>
              <Highlight>evvaḷavu</Highlight>
            </Box>
            ?
          </Tamil>
          <Script>
            இது <Highlight>எவ்வளவு</Highlight>?
          </Script>
        </Card>
        <Card>
          <English>how many dosas?</English>
          <Tamil>
            <Box>
              <Highlight>ettane</Highlight>
            </Box>{' '}
            dōsai?
          </Tamil>
          <Script>
            <Highlight>எத்தனை</Highlight> தோசை?
          </Script>
        </Card>
      </div>

      {/* Not asking: these endings turn the question word into “some”, “any” or “none”. */}
      <div className="col-span-full mt-8 grid grid-cols-subgrid border-t-2 border-line pt-3">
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

        <SectionHeading>
          Who<Hint>யாரு - yāru</Hint>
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
          To whom<Hint>யாருக்கு - yārukku</Hint>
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
          What<Hint>எது - edu</Hint>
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
          When<Hint>எப்போ - eppo</Hint>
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
          Where<Hint>எங்க - enga</Hint>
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
          How<Hint>எப்படி - eppaḍi</Hint>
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
