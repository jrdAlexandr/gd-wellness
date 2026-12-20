import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { colors } from '../theme'
import { nextLives, pastLives, upcomingLives } from '../content'
import { splitLives, toDate } from '../lives'
import { Eyebrow, H2, Lead, Section, Wrap } from '../ui'

const Intro = styled.div`
  max-width: 720px;
`

/* «Уже в записи»: заголовок с пометкой и список в две колонки */
const RecordedHead = styled.div`
  margin-top: clamp(36px, 5vw, 56px);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 18px;
  padding-bottom: 18px;
  border-bottom: 1px solid ${colors.line};

  h3 {
    margin: 0;
    font-family: ${fonts.cormorant};
    font-weight: 500;
    font-size: clamp(28px, 3.4vw, 38px);
    line-height: 1.1;
  }
  p { margin: 0; font-size: 15px; color: ${colors.muted}; }
`

const MeetList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: clamp(28px, 4vw, 56px);

  @media (max-width: 860px) { grid-template-columns: 1fr; }
`

const Meet = styled.li`
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 12px;
  padding: 18px 0;
  border-bottom: 1px solid ${colors.line};

  > span {
    font-family: ${fonts.cormorant};
    font-size: 24px;
    color: ${colors.forest};
    line-height: 1.1;
  }
  b { display: block; font-size: 16px; line-height: 1.35; }
  p { margin: 6px 0 0; font-size: 15px; color: ${colors.muted}; }
  small {
    display: block;
    margin-top: 6px;
    font-size: 14px;
    font-weight: 600;
    color: ${colors.forest};
  }
`

/* пометка «в записи» у каждого эфира */
const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: ${colors.sage};
  color: ${colors.deep};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;

  &::before {
    content: '';
    border-left: 7px solid currentColor;
    border-top: 4.5px solid transparent;
    border-bottom: 4.5px solid transparent;
  }
`

/* подпись над списком */
const ListLabel = styled.p`
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.ink};
`

/* ───────── ближайшие эфиры ───────── */

const Upcoming = styled.div`
  margin-top: clamp(48px, 7vw, 80px);
`

const SubTitle = styled.h3`
  margin: 0 0 22px;
  font-family: ${fonts.cormorant};
  font-weight: 500;
  font-size: clamp(28px, 3.4vw, 38px);
  line-height: 1.1;
`

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
`

const LiveCard = styled.article`
  padding: 24px 22px 26px;
  border-radius: 20px;
  background: #fff;
  border: 1px solid ${colors.line};

  time {
    display: block;
    font-family: ${fonts.cormorant};
    font-size: 28px;
    line-height: 1;
    color: ${colors.forest};
  }
  small {
    display: block;
    margin-top: 6px;
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${colors.muted};
  }
  h4 {
    margin: 16px 0 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.35;
  }
  p { margin: 8px 0 0; font-size: 15px; color: ${colors.muted}; }
  p.guest { color: ${colors.forest}; font-weight: 600; }
`

const Next = styled.div`
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px 28px;
  border-top: 1px solid ${colors.line};
  padding-top: 24px;

  @media (max-width: 860px) { grid-template-columns: 1fr; }

  b { display: block; font-size: 16px; }
  p { margin: 4px 0 0; font-size: 15px; color: ${colors.muted}; }
`

const NextLabel = styled(ListLabel)`
  grid-column: 1 / -1;
  margin: 0;
`

const Note = styled.p`
  margin: 22px 0 0;
  font-size: 14px;
  font-style: italic;
  color: ${colors.muted};
`

/* «26 декабря» и «суббота» */
const dayMonth = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
const weekday = new Intl.DateTimeFormat('ru-RU', { weekday: 'long' })

export function Lives() {
  // прошедшие эфиры из плана переходят в «Уже в записи»
  const { recorded, upcoming } = splitLives(pastLives, upcomingLives)

  return (
    <Section>
      <Wrap>
        <Intro>
          <Eyebrow>Эфиры</Eyebrow>
          <H2>Онлайн-эфиры каждый месяц</H2>
          <Lead>
            Со мной и приглашёнными гостями. Записи остаются в клубе навсегда — смотрите, когда удобно, а к
            эфирам можно скачать памятку с главным.
          </Lead>
        </Intro>

        <RecordedHead>
          <h3>Уже в записи</h3>
          <p>Все эфиры с записью и памятками — в приложении клуба.</p>
        </RecordedHead>
        <MeetList>
          {recorded.map((m, i) => (
            <Meet key={m.title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <b>{m.title}</b>
                <p>{m.text}</p>
                {m.guest && <small>{m.guest}</small>}
                <Badge>В записи</Badge>
              </div>
            </Meet>
          ))}
        </MeetList>

        <Upcoming>
          {upcoming.length > 0 && (
            <>
              <SubTitle>Ближайшие эфиры</SubTitle>
              <Cards>
                {upcoming.map((l) => {
                  const date = toDate(l.date)
                  return (
                    <LiveCard key={l.date + l.title}>
                      <time dateTime={l.date}>{dayMonth.format(date)}</time>
                      <small>{weekday.format(date)} · Zoom</small>
                      <h4>«{l.title}»</h4>
                      <p>{l.text}</p>
                      {l.guest && <p className="guest">{l.guest}</p>}
                    </LiveCard>
                  )
                })}
              </Cards>
            </>
          )}
          <Next>
            <NextLabel>Дальше в программе</NextLabel>
            {nextLives.map((n) => (
              <div key={n.title}>
                <b>{n.title}</b>
                <p>{n.text}</p>
              </div>
            ))}
          </Next>
          <Note>Порядок эфиров может немного меняться.</Note>
        </Upcoming>
      </Wrap>
    </Section>
  )
}
