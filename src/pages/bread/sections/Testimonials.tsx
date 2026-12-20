import styled from 'styled-components'
import { PhotoGrid } from '../components/PhotoGrid'
import { reviewShots } from '../content'
import { H2, SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: clamp(24px, 6vw, 48px) clamp(24px, 6vw, 96px) clamp(48px, 9vw, 140px);
  display: grid;
  gap: 20px;
  background: radial-gradient(circle at 15% 20%, #fff1e3 0, #fff1e300 32%),
    linear-gradient(180deg, #fdfaf6 0%, #f7f0e6 100%);
  border-top: 1px solid rgba(30, 15, 8, 0.05);
`

export function Testimonials({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <Root>
      <SectionHeader>
        <SectionEyebrow>Отзывы участниц</SectionEyebrow>
        <H2>Что говорят внутри сообщества</H2>
      </SectionHeader>
      <PhotoGrid thumbs={reviewShots.thumbs} alt="Скриншот отзыва" openLabel="Открыть отзыв" onOpen={onOpen} />
    </Root>
  )
}
