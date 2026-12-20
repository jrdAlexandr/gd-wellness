import styled from 'styled-components'
import { colors } from '../theme'
import { gallery } from '../content'
import { Eyebrow, H2, Head, Lead, Section, Wrap } from '../ui'

/* Лента фото блюд, листается вбок */
const Gallery = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: clamp(200px, 24vw, 280px);
  gap: 14px;
  overflow-x: auto;
  padding: 4px clamp(16px, 4vw, 48px) 18px;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;

  img {
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    border-radius: 18px;
    scroll-snap-align: start;
    background: ${colors.sage};
  }
`

export function Kitchen() {
  return (
    <Section>
      <Wrap>
        <Head>
          <Eyebrow>Рецепты</Eyebrow>
          <H2>Полезные рецепты — всегда под рукой</H2>
          <Lead>
            Более 100 лёгких и простых рецептов — многие готовятся буквально за 15–20 минут. Все без глютена и
            добавленного сахара, почти все — без лактозы. Плюс заготовки, которые упрощают жизнь.
          </Lead>
        </Head>
      </Wrap>
      <Gallery>
        {gallery.map((src) => (
          <img key={src} src={src} alt="Блюдо из рецептов клуба" loading="lazy" decoding="async" />
        ))}
      </Gallery>
    </Section>
  )
}
