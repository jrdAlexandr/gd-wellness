import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { BREAD_JOIN_LINK } from '../../../constants/links'
import { heroBullets } from '../content'
import { PrimaryButton } from '../ui'

const heroBg = '/hero.jpg'

const Root = styled.section`
  position: relative;
  isolation: isolate;
  min-height: 70vh;
  display: grid;
  align-items: center;
  padding: clamp(32px, 6vw, 96px);
  /* место под закреплённую навигацию сверху */
  padding-top: max(clamp(32px, 6vw, 96px), 84px);
  color: #fdfaf7;
  overflow: hidden;

  @media (min-width: 900px) {
    grid-template-columns: 3fr 2fr;
  }
`

const HeroImage = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  background: url(${heroBg}) center/cover no-repeat;
  transform: scale(1.02);
  filter: saturate(1.05);
`

const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
`

const AccentCircle = styled.div`
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 191, 125, 0.32), transparent 60%);
  top: 12%;
  right: 8%;
  filter: blur(2px);
  z-index: -1;

  @media (max-width: 899px) {
    width: 220px;
    height: 220px;
    right: -10%;
    top: -4%;
  }
`

const HeroContent = styled.div`
  max-width: 640px;
  display: grid;
  gap: 28px;
  padding: clamp(12px, 2vw, 24px);
  background: rgba(18, 13, 10, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 24px;
  box-shadow: 0 24px 60px rgba(10, 6, 4, 0.4);

  @media (max-width: 899px) {
    margin: 0 auto;
  }
`

const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #ffd8a8;
  font-weight: 600;

  &::before {
    content: '';
    width: 34px;
    height: 1.5px;
    background: currentColor;
    border-radius: 999px;
  }
`

const Title = styled.h1`
  margin: 0;
  font-family: ${fonts.playfair};
  font-size: clamp(32px, 6vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: #fff8ed;
`

const Subtitle = styled.p`
  margin: 0;
  font-size: clamp(16px, 2vw, 20px);
  color: #f7eee4;
  opacity: 0.92;
`

const Bullets = styled.ul`
  display: grid;
  gap: 10px;
  padding: 0;
  margin: 0;
  list-style: none;
`

const Bullet = styled.li`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 12px;
  font-size: 0.98rem;
  color: #fff6eb;

  &::before {
    content: '';
    width: 9px;
    height: 9px;
    margin-top: 6px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ffba73, #ffd8a8);
    box-shadow: 0 0 0 6px rgba(255, 184, 112, 0.18);
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`

export function Hero() {
  return (
    <Root>
      <HeroImage />
      <HeroOverlay />
      <AccentCircle />
      <HeroContent>
        <Eyebrow>Живое хлебное сообщество</Eyebrow>
        <Title>Сообщество по выпечке на закваске с моей поддержкой</Title>
        <Subtitle>
          100+ рецептов, 3 направления (пшеничная / безглютеновая / ржаная), понятные шаги и помощь в
          чате — чтобы у вас получалось с первого раза.
        </Subtitle>
        <Bullets>
          {heroBullets.map((b) => (
            <Bullet key={b}>{b}</Bullet>
          ))}
        </Bullets>
        <Actions>
          <PrimaryButton href={BREAD_JOIN_LINK} target="_blank" rel="noreferrer">
            Присоединиться к сообществу
          </PrimaryButton>
        </Actions>
      </HeroContent>
    </Root>
  )
}
