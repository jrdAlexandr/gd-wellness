import styled from 'styled-components'
import { CLUB_BOT } from '../../../constants/links'
import { reviews } from '../content'
import { colors } from '../theme'
import { Button, Eyebrow, H2, Head, Section, Wrap } from '../ui'

/* Скриншоты отзывов в две колонки: так текст на них остаётся крупным */
const List = styled.div`
  columns: 2 420px;
  column-gap: 18px;

  /* скриншоты — в настоящем размере, чтобы шрифт везде был одинаковым; на узком экране уменьшаются */
  button {
    display: block;
    width: 100%;
    margin: 0 0 18px;
    padding: 0;
    border: none;
    background: none;
    border-radius: 18px;
    break-inside: avoid;
    cursor: zoom-in;
    transition: transform 150ms ease;
  }
  button:hover { transform: translateY(-2px); }
  button:focus-visible { outline: 2px solid ${colors.forest}; outline-offset: 3px; }
  img {
    display: block;
    width: auto;
    max-width: 100%;
    height: auto;
    filter: drop-shadow(0 14px 24px rgba(30, 42, 36, 0.16));
  }
`

const CenterCTA = styled.div`
  margin-top: clamp(28px, 4vw, 44px);
  display: flex;
  justify-content: center;
`

export function Reviews({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <Section $bg={colors.cream}>
      <Wrap>
        <Head $center>
          <Eyebrow>Отзывы</Eyebrow>
          <H2>Что говорят участницы</H2>
        </Head>
        <List>
          {reviews.map((r, i) => (
            // по клику — отзыв крупно в окне просмотра, дальше можно листать
            <button key={r.src} type="button" onClick={() => onOpen(i)} aria-label="Открыть отзыв">
              <img src={r.src} alt={r.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </List>
        <CenterCTA>
          <Button href={CLUB_BOT.href} target="_blank" rel="noreferrer">
            Хочу в клуб — узнать о наборе
          </Button>
        </CenterCTA>
      </Wrap>
    </Section>
  )
}
