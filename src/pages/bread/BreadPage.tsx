import styled from 'styled-components'
import { Analytics } from '@vercel/analytics/react'
import { SiteFooter } from '../../components/SiteFooter'
import { SiteNav } from '../../components/SiteNav'
import { useLightbox } from '../../hooks/useLightbox'
import { GlobalStyle } from './GlobalStyle'
import { Lightbox } from '../../components/Lightbox'
import { breadPhotos, lightboxLabels, reviewShots } from './content'
import { Benefits } from './sections/Benefits'
import { Directions } from './sections/Directions'
import { Faq } from './sections/Faq'
import { Fit } from './sections/Fit'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Reasons } from './sections/Reasons'
import { Testimonials } from './sections/Testimonials'

/* Страница «Хлеб на закваске» (/ и /bread) */

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 80px;
`

// Основное содержимое страницы — те же отступы между блоками, что и у Page
const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 80px;
`

export default function BreadPage() {
  const photos = useLightbox(breadPhotos.full.length)
  const reviews = useLightbox(reviewShots.full.length)

  return (
    <>
      <GlobalStyle />
      <Page>
        <Main>
          <Hero />
          <Reasons />
          <Fit />
          <Benefits />
          <Directions />
          <Gallery onOpen={photos.open} />
          <Testimonials onOpen={reviews.open} />
          <Faq />
        </Main>
        <SiteFooter page="bread" />
        <Lightbox state={photos} images={breadPhotos.full} labels={lightboxLabels.photos} />
        <Lightbox state={reviews} images={reviewShots.full} labels={lightboxLabels.reviews} />
        {/* пока открыто фото, навигация не перекрывает его */}
        <SiteNav page="bread" hidden={photos.isOpen || reviews.isOpen} />
      </Page>
      <Analytics />
    </>
  )
}
