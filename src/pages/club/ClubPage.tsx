import { Analytics } from '@vercel/analytics/react'
import { SiteFooter } from '../../components/SiteFooter'
import { Lightbox } from '../../components/Lightbox'
import { SiteNav } from '../../components/SiteNav'
import { useLightbox } from '../../hooks/useLightbox'
import { reviews } from './content'
import { colors } from './theme'
import { GlobalStyle } from './GlobalStyle'
import { AppBlock } from './sections/AppBlock'
import { Extras } from './sections/Extras'
import { Faq } from './sections/Faq'
import { ForWhom } from './sections/ForWhom'
import { Hero } from './sections/Hero'
import { Join } from './sections/Join'
import { Kitchen } from './sections/Kitchen'
import { Lives } from './sections/Lives'
import { Reviews } from './sections/Reviews'

/* Страница «ЗОЖ-клуб» (/healthy-club) */

export default function ClubPage() {
  const reviewViewer = useLightbox(reviews.length)

  return (
    <>
      <GlobalStyle />
      {/* пока открыт отзыв, навигация не перекрывает его */}
      <SiteNav page="club" hidden={reviewViewer.isOpen} />

      <main>
        <Hero />
        {/* 1. рецепты: фото блюд + приложение */}
        <Kitchen />
        <AppBlock />
        {/* 2. эфиры */}
        <Lives />
        <ForWhom />
        <Extras />
        <Reviews onOpen={reviewViewer.open} />
        <Join />
        <Faq />
      </main>

      <SiteFooter page="club" />

      <Lightbox
        variant="card"
        state={reviewViewer}
        images={reviews.map((r) => r.src)}
        alts={reviews.map((r) => r.alt)}
        accent={colors.onDark}
        labels={{
          dialog: 'Отзыв участницы',
          image: 'Отзыв участницы',
          prev: 'Предыдущий отзыв',
          next: 'Следующий отзыв',
          close: 'Закрыть отзыв',
        }}
      />

      <Analytics />
    </>
  )
}
