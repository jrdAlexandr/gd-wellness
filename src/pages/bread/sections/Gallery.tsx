import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { PhotoGrid } from '../components/PhotoGrid'
import { breadPhotos } from '../content'
import { SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: clamp(20px, 5vw, 36px) clamp(24px, 6vw, 96px) clamp(48px, 8vw, 120px);
  display: grid;
  gap: 18px;
  background: linear-gradient(180deg, #fffaf4 0%, #f8f0e6 100%);
  border-top: 1px solid rgba(34, 18, 9, 0.05);
`

const Title = styled.h3`
  margin: 0;
  font-family: ${fonts.playfair};
  font-size: clamp(22px, 3vw, 32px);
  color: #1b120c;
`

export function Gallery({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <Root>
      <SectionHeader $gap={8}>
        <SectionEyebrow>Примеры хлеба</SectionEyebrow>
        <Title>Моя выпечка и чему я обучаю</Title>
      </SectionHeader>
      <PhotoGrid
        thumbs={breadPhotos.thumbs}
        alt="Домашний хлеб из сообщества"
        openLabel="Открыть фото хлеба"
        onOpen={onOpen}
      />
    </Root>
  )
}
