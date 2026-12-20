import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { colors } from '../theme'
import { CLUB_BOT } from '../../../constants/links'
import { BotLink } from '../components/BotLink'
import { Actions, Button, Eyebrow, H2, Section, Wrap } from '../ui'

const Card = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: 32px;
  overflow: hidden;
  background: ${colors.forest};
  color: ${colors.onDark};

  @media (max-width: 820px) { grid-template-columns: 1fr; }
`

/* слева — шаги, как попасть в клуб */
const Main = styled.div`
  padding: clamp(32px, 5vw, 56px);
  position: relative;
`

const JoinSteps = styled.ol`
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
  display: grid;
  gap: 14px;

  li {
    counter-increment: step;
    position: relative;
    padding-left: 44px;
    font-size: 16px;
    color: rgba(244, 239, 228, 0.84);
  }
  li::before {
    content: counter(step);
    position: absolute;
    left: 0;
    top: -2px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-family: ${fonts.cormorant};
    font-size: 18px;
    color: ${colors.deep};
    background: ${colors.onDark};
  }
  b { color: ${colors.onDark}; font-weight: 600; }
`

/* справа — QR-код бота (на компьютере) или напоминание об оповещении (на телефоне) */
const Side = styled.div`
  padding: clamp(32px, 5vw, 56px);
  background: ${colors.deep};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`

const QrCard = styled.figure`
  margin: 22px 0 0;
  width: min(250px, 100%);
  padding: 14px;
  border-radius: 24px;
  background: ${colors.cream};
  box-shadow: 0 24px 50px rgba(6, 16, 11, 0.35);

  img { width: 100%; height: auto; border-radius: 12px; }
`

const QrCaption = styled.p`
  margin: 20px 0 0;
  max-width: 280px;
  font-size: 15px;
  color: rgba(244, 239, 228, 0.8);

  a { display: inline-block; margin-top: 6px; font-size: 16px; color: ${colors.onDark}; }
`

const DesktopOnly = styled.div`
  display: contents;
  @media (max-width: 820px) { display: none; }
`

const MobileOnly = styled.p`
  display: none;
  margin: 0;
  font-size: 16px;
  color: rgba(244, 239, 228, 0.84);

  b { display: block; margin-bottom: 6px; font-family: ${fonts.cormorant}; font-weight: 600; font-size: 24px; color: ${colors.onDark}; }

  @media (max-width: 820px) { display: block; }
`

export function Join() {
  return (
    <Section id="join">
      <Wrap>
        <Card>
          <Main>
            <Eyebrow $dark>Как попасть в клуб</Eyebrow>
            <H2>Подпишитесь на бота клуба</H2>
            <JoinSteps>
              <li>
                <b>
                  Откройте <BotLink />
                </b>{' '}
                и нажмите «Старт».
              </li>
              <li>
                <b>Узнайте всё о наборе:</b> когда он будет, стоимость и условия участия.
              </li>
              <li>
                <b>Ждите оповещение</b> — бот напишет, как только откроется набор.
              </li>
            </JoinSteps>
            <Actions>
              <Button $light href={CLUB_BOT.href} target="_blank" rel="noreferrer">
                Открыть {CLUB_BOT.name}
              </Button>
            </Actions>
          </Main>
          <Side>
            <DesktopOnly>
              <Eyebrow $dark>С телефона быстрее</Eyebrow>
              <QrCard>
                <img
                  src={CLUB_BOT.qr}
                  width={520}
                  height={520}
                  alt={`QR-код для перехода в бот ${CLUB_BOT.name}`}
                  loading="lazy"
                />
              </QrCard>
              <QrCaption>
                Наведите камеру телефона — бот откроется в Telegram
                <br />
                <BotLink />
              </QrCaption>
            </DesktopOnly>
            <MobileOnly>
              <b>Не пропустите набор</b>
              Бот пришлёт оповещение, как только откроется набор в клуб.
            </MobileOnly>
          </Side>
        </Card>
      </Wrap>
    </Section>
  )
}
