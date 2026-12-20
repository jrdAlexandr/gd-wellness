import styled from 'styled-components'

/* Сетка превью фото; клик открывает фото во весь экран (Lightbox) */

const Grid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
`

const Card = styled.button`
  position: relative;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  height: 150px;
  background: #d9c5af;
  box-shadow: 0 12px 28px rgba(20, 12, 8, 0.12);
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(20, 12, 8, 0.16);
  }

  &:focus-visible {
    outline: 2px solid #f7b468;
    outline-offset: 3px;
  }
`

const Image = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(1.04);
`

type Props = {
  thumbs: string[]
  alt: string
  openLabel: string
  onOpen: (index: number) => void
}

export function PhotoGrid({ thumbs, alt, openLabel, onOpen }: Props) {
  return (
    <Grid>
      {thumbs.map((src, index) => (
        <Card key={src} onClick={() => onOpen(index)} aria-label={openLabel}>
          <Image src={src} alt={alt} loading="lazy" decoding="async" />
        </Card>
      ))}
    </Grid>
  )
}
