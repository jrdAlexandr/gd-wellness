import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { icons } from '../../../components/icons'
import { extras } from '../content'
import { colors } from '../theme'
import { Eyebrow, H2, Head, Section, Wrap } from '../ui'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1060px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 560px) { grid-template-columns: 1fr; }
`

const Card = styled.article`
  padding: 28px 26px 30px;
  border-radius: 22px;
  background: #fff;
  border: 1px solid ${colors.line};

  h3 {
    margin: 0;
    font-family: ${fonts.cormorant};
    font-weight: 600;
    font-size: 25px;
    line-height: 1.15;
  }
  p { margin: 10px 0 0; color: ${colors.muted}; font-size: 15px; }
`

const CardIcon = styled.span`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${colors.sage};
  color: ${colors.forest};
  margin-bottom: 18px;

  svg { width: 21px; height: 21px; }
`

export function Extras() {
  return (
    <Section>
      <Wrap>
        <Head>
          <Eyebrow>А ещё в клубе</Eyebrow>
          <H2>Всё, чтобы новые привычки остались надолго</H2>
        </Head>
        <Grid>
          {extras.map((i) => (
            <Card key={i.title}>
              <CardIcon aria-hidden="true">{icons[i.icon]}</CardIcon>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </Card>
          ))}
        </Grid>
      </Wrap>
    </Section>
  )
}
