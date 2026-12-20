import styled from 'styled-components'
import { icons } from '../../../components/icons'
import { CLUB_BOT } from '../../../constants/links'
import { appFeatures, appScreens } from '../content'
import { colors } from '../theme'
import { Actions, Button, Eyebrow, H2, Head, Lead, Section, Wrap } from '../ui'

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;

  @media (max-width: 960px) { grid-template-columns: 1fr; }
`

const Features = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 18px;

  li {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 14px;
    align-items: start;
  }
  li > span {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(244, 239, 228, 0.1);
    border: 1px solid rgba(244, 239, 228, 0.18);
    color: ${colors.onDark};
  }
  b { display: block; font-weight: 600; color: ${colors.onDark}; }
  p { margin: 3px 0 0; font-size: 15px; color: rgba(244, 239, 228, 0.74); }
`

const Note = styled.p`
  margin: 30px 0 0;
  padding: 16px 18px;
  border-radius: 16px;
  background: rgba(244, 239, 228, 0.08);
  border: 1px solid rgba(244, 239, 228, 0.16);
  font-size: 15px;
  color: rgba(244, 239, 228, 0.84);

  b { color: ${colors.onDark}; }
`

const Phones = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;

  @media (min-width: 961px) {
    position: sticky;
    top: 90px;
  }

  @media (max-width: 560px) {
    justify-content: flex-start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 14px;
    margin: 0 calc(clamp(32px, 8vw, 96px) / -2);
    padding: 20px calc(clamp(32px, 8vw, 96px) / 2);
    scrollbar-width: none;
  }
`

const Phone = styled.figure<{ $side?: 'left' | 'right' }>`
  margin: 0;
  flex: 0 0 auto;
  width: clamp(180px, 19vw, 240px);
  padding: 7px;
  border-radius: 34px;
  background: #121815;
  box-shadow: 0 30px 60px rgba(6, 16, 11, 0.45), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  position: relative;
  z-index: ${(p) => (p.$side ? 1 : 2)};
  transform: ${(p) =>
    p.$side === 'left'
      ? 'translateX(24px) rotate(-6deg) scale(0.88)'
      : p.$side === 'right'
        ? 'translateX(-24px) rotate(6deg) scale(0.88)'
        : 'none'};

  img {
    width: 100%;
    aspect-ratio: 600 / 1212;
    object-fit: cover;
    object-position: top;
    border-radius: 27px;
    background: ${colors.cream};
  }

  @media (max-width: 560px) {
    width: 210px;
    transform: none;
    scroll-snap-align: center;
    /* на телефоне первым показываем главный экран */
    order: ${(p) => (p.$side ? 1 : 0)};
  }
`

export function AppBlock() {
  const { left, center, right } = appScreens
  return (
    <Section $bg={colors.deep} $dark>
      <Wrap>
        <Head>
          <Eyebrow $dark>Приложение клуба</Eyebrow>
          <H2>Все рецепты и эфиры — в одном приложении</H2>
          <Lead $dark>
            Не нужно листать чат и искать нужный пост: рецепты, заготовки, меню недели и записи эфиров собраны в
            мини-приложении внутри Telegram.
          </Lead>
        </Head>
        <Grid>
          <Phones>
            <Phone $side="left">
              <img src={left.src} alt={left.alt} loading="lazy" decoding="async" />
            </Phone>
            <Phone>
              <img src={center.src} alt={center.alt} loading="lazy" decoding="async" />
            </Phone>
            <Phone $side="right">
              <img src={right.src} alt={right.alt} loading="lazy" decoding="async" />
            </Phone>
          </Phones>
          <div>
            <Features>
              {appFeatures.map((f) => (
                <li key={f.title}>
                  <span aria-hidden="true">{icons[f.icon]}</span>
                  <div>
                    <b>{f.title}</b>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </Features>
            <Note>
              <b>Пополняется постоянно:</b> новые рецепты и записи эфиров появляются в приложении сразу.
              Доступ — только для участниц клуба.
            </Note>
            <Actions>
              <Button $light href={CLUB_BOT.href} target="_blank" rel="noreferrer">
                Узнать о наборе в боте
              </Button>
            </Actions>
          </div>
        </Grid>
      </Wrap>
    </Section>
  )
}
