import { useRef, type CSSProperties, type MouseEvent, type TouchEvent } from 'react'
import styled from 'styled-components'
import type { LightboxState } from '../hooks/useLightbox'

/* Просмотр во весь экран для обеих страниц: стрелки, свайп, закрытие по клику на фон и Esc.
   variant="photo" — фото в тёмной рамке на весь экран (хлеб);
   variant="card"  — окно по размеру картинки, для широких скриншотов отзывов (клуб). */

const Overlay = styled.div<{ $open: boolean; $card: boolean }>`
  position: fixed;
  inset: 0;
  background: ${(p) => (p.$card ? 'rgba(14, 24, 19, 0.94)' : 'rgba(12, 6, 4, 0.65)')};
  backdrop-filter: blur(2px);
  display: ${(p) => (p.$open ? 'grid' : 'none')};
  place-items: center;
  padding: 16px;
  z-index: 20;
`

const Content = styled.div`
  position: relative;
  max-width: min(1200px, 96vw);
  max-height: 92vh;
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  background: #0f0b08;
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.35);
  display: grid;
  height: 100%;
`

/* окно по размеру картинки: стрелки по бокам, на телефоне — снизу */
const CardContent = styled.div`
  position: relative;
  width: min(820px, 100%);
  padding: 0 60px;

  @media (max-width: 640px) {
    padding: 0 0 64px;
  }
`

const Image = styled.img`
  min-height: 420px;
  height: 100%;
  width: 100%;
  object-fit: contain;
  background: #0f0b08;
`

const CardImage = styled.img`
  display: block;
  width: 100%;
  height: auto;
  max-height: 84vh;
  object-fit: contain;
  user-select: none;
`

const Counter = styled.span`
  position: absolute;
  left: 50%;
  bottom: -36px;
  transform: translateX(-50%);
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);

  @media (max-width: 640px) {
    bottom: 22px;
  }
`

/* в режиме карточки кнопки светлые — их хорошо видно на тёмном фоне */
const cardButton = `
  background: rgba(244, 239, 228, 0.95);
  color: #2b4c3d;
  &:hover { background: #ffffff; }
`

const CloseButton = styled.button<{ $card: boolean }>`
  position: absolute;
  top: ${(p) => (p.$card ? '-52px' : '12px')};
  right: ${(p) => (p.$card ? '60px' : '12px')};
  border: none;
  background: rgba(255, 255, 255, 0.14);
  color: #fff6ec;
  border-radius: 999px;
  width: 38px;
  height: 38px;
  cursor: pointer;
  font-weight: 800;
  display: grid;
  place-items: center;
  backdrop-filter: blur(3px);
  transition: transform 140ms ease, background 140ms ease;

  &:hover {
    transform: translateY(-1px);
    background: rgba(255, 255, 255, 0.22);
  }

  &:focus-visible {
    outline: 2px solid var(--lightbox-accent, #f7b468);
    outline-offset: 2px;
  }

  ${(p) => p.$card && cardButton}
`

const Nav = styled.div<{ $card: boolean }>`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;

  /* у карточки на телефоне стрелки — под картинкой, по краям */
  @media (max-width: 640px) {
    ${(p) => p.$card && 'inset: auto 0 0 0; height: 44px;'}
  }
`

const NavButton = styled.button<{ $card: boolean }>`
  pointer-events: auto;
  margin: 0 8px;
  border: none;
  background: rgba(255, 255, 255, 0.16);
  color: #fff6ec;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1.2rem;
  backdrop-filter: blur(3px);
  transition: transform 140ms ease, background 140ms ease;

  &:hover {
    transform: translateY(-1px);
    background: rgba(255, 255, 255, 0.26);
  }

  &:focus-visible {
    outline: 2px solid var(--lightbox-accent, #f7b468);
    outline-offset: 2px;
  }

  ${(p) => p.$card && cardButton}
`

type Labels = { dialog: string; image: string; prev: string; next: string; close: string }

type Props = {
  state: LightboxState
  images: string[]
  labels: Labels
  variant?: 'photo' | 'card'
  /* подписи к картинкам (alt), если у каждой своя */
  alts?: string[]
  /* цвет рамки фокуса у кнопок */
  accent?: string
}

const SWIPE_THRESHOLD = 40

export function Lightbox({ state, images, labels, variant = 'photo', alts, accent }: Props) {
  const card = variant === 'card'
  const touchStart = useRef<number | null>(null)

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart.current === null) return
    const delta = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      if (delta < 0) state.next()
      else state.prev()
    }
    touchStart.current = null
  }

  const nav = (
    <Nav $card={card}>
      <NavButton $card={card} onClick={state.prev} aria-label={labels.prev}>
        ←
      </NavButton>
      <NavButton $card={card} onClick={state.next} aria-label={labels.next}>
        →
      </NavButton>
    </Nav>
  )
  const close = (
    <CloseButton $card={card} onClick={state.close} aria-label={labels.close}>
      ×
    </CloseButton>
  )
  const stop = (e: MouseEvent) => e.stopPropagation()

  return (
    <Overlay
      $open={state.isOpen}
      $card={card}
      onClick={state.close}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={accent ? ({ '--lightbox-accent': accent } as CSSProperties) : undefined}
    >
      {card ? (
        <CardContent role="dialog" aria-modal="true" aria-label={labels.dialog} onClick={stop}>
          <CardImage src={images[state.index]} alt={alts?.[state.index] ?? labels.image} draggable={false} />
          {nav}
          {close}
          <Counter aria-hidden="true">
            {state.index + 1} / {images.length}
          </Counter>
        </CardContent>
      ) : (
        <Content role="dialog" aria-modal="true" aria-label={labels.dialog} onClick={stop}>
          <Image src={images[state.index]} alt={labels.image} loading="lazy" />
          {nav}
          {close}
        </Content>
      )}
    </Overlay>
  )
}
