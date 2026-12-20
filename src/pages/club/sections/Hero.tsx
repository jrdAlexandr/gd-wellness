import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { colors } from '../theme'
import { CLUB_BOT } from '../../../constants/links'
import { BotLink } from '../components/BotLink'
import { heroPhoto, highlights } from '../content'
import { Actions, Button, Eyebrow, Wrap } from '../ui'

const Root = styled.section`
  position: relative;
  background: ${colors.forest};
  color: ${colors.onDark};
  overflow: hidden;
  padding: clamp(120px, 14vw, 160px) 0 clamp(64px, 9vw, 110px);

  &::before {
    content: '';
    position: absolute;
    width: 720px;
    height: 720px;
    right: -220px;
    top: -260px;
    border: 1px solid rgba(244, 239, 228, 0.16);
    border-radius: 50%;
  }
`

const HeroGrid = styled(Wrap)`
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(36px, 6vw, 80px);
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`

const H1 = styled.h1`
  font-family: ${fonts.cormorant};
  font-weight: 500;
  font-size: clamp(44px, 6.6vw, 80px);
  line-height: 0.98;
  letter-spacing: -0.015em;
  margin: 18px 0 0;

  em { font-style: italic; color: #dfe9df; }
`

const HeroText = styled.p`
  margin: 24px 0 0;
  max-width: 540px;
  font-size: clamp(17px, 1.8vw, 19px);
  color: rgba(244, 239, 228, 0.84);
`

const HeroNote = styled.span`
  font-size: 14px;
  color: rgba(244, 239, 228, 0.7);
`

const HeroPhoto = styled.div`
  position: relative;
  justify-self: center;
  width: min(420px, 100%);
  aspect-ratio: 3 / 4;
  border-radius: 220px 220px 24px 24px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(10, 24, 17, 0.35);

  img { width: 100%; height: 100%; object-fit: cover; }

  @media (max-width: 860px) {
    width: min(340px, 100%);
  }
`

const Stats = styled(Wrap)`
  position: relative;
  margin-top: clamp(48px, 7vw, 80px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid rgba(244, 239, 228, 0.2);
  padding-top: 28px;
  gap: 20px;

  @media (max-width: 720px) { grid-template-columns: repeat(2, 1fr); }
`

const Stat = styled.div`
  strong {
    display: block;
    font-family: ${fonts.cormorant};
    font-weight: 500;
    font-size: clamp(28px, 3.2vw, 38px);
    line-height: 1.05;
    margin-bottom: 8px;
  }
  span { display: block; font-size: 14px; line-height: 1.45; color: rgba(244, 239, 228, 0.72); }
`

export function Hero() {
  return (
    <Root>
      <HeroGrid>
        <div>
          <Eyebrow $dark>Закрытый ЗОЖ-клуб в Telegram</Eyebrow>
          <H1>
            Здоровое питание семьи — <em>без жизни у&nbsp;плиты</em>
          </H1>
          <HeroText>
            Клуб Дарьи Глинки, где учатся не просто правильно питаться, а выстраивать здоровый образ жизни, который
            становится естественной частью каждого дня. Без диет и жёстких ограничений.
          </HeroText>
          <Actions>
            <Button $light href={CLUB_BOT.href} target="_blank" rel="noreferrer">
              Узнать о наборе в боте
            </Button>
            <HeroNote>
              Даты набора и условия — в <BotLink />
            </HeroNote>
          </Actions>
        </div>
        <HeroPhoto>
          <img src={heroPhoto.src} alt={heroPhoto.alt} fetchPriority="high" />
        </HeroPhoto>
      </HeroGrid>

      <Stats>
        {highlights.map((h) => (
          <Stat key={h.title}>
            <strong>{h.title}</strong>
            <span>{h.text}</span>
          </Stat>
        ))}
      </Stats>
    </Root>
  )
}
