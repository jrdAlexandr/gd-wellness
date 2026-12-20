import styled from 'styled-components'
import { icons } from './icons'
import { Logo } from './Logo'
import { fonts } from '../constants/fonts'
import { HOME_LINKS, SOCIAL_LINKS, type SitePage } from '../constants/links'

/* Общий подвал для страниц «Хлеб на закваске» и «ЗОЖ-клуб».
   Наполнение одинаковое, палитра — своя у каждой страницы. */

type Palette = {
  bg: string
  text: string
  muted: string
  border: string
  btnBg: string
  btnText: string
  btnShadow: string
  btnShadowHover: string
  logoBg: string
  logoFg: string
}

const palettes: Record<SitePage, Palette> = {
  bread: {
    bg: '#120d0a',
    text: '#ffe7cc',
    muted: 'rgba(248, 237, 226, 0.6)',
    border: 'rgba(255, 220, 190, 0.14)',
    btnBg: '#f7b468',
    btnText: '#120d0a',
    btnShadow: '0 12px 26px rgba(247, 180, 104, 0.25)',
    btnShadowHover: '0 14px 32px rgba(247, 180, 104, 0.32)',
    logoBg: '#f7b468',
    logoFg: '#120d0a',
  },
  club: {
    bg: '#2b4c3d',
    text: '#f4efe4',
    muted: 'rgba(244, 239, 228, 0.6)',
    border: 'rgba(244, 239, 228, 0.14)',
    btnBg: '#f4efe4',
    btnText: '#2b4c3d',
    btnShadow: '0 12px 26px rgba(10, 24, 17, 0.25)',
    btnShadowHover: '0 14px 32px rgba(10, 24, 17, 0.35)',
    logoBg: '#f4efe4',
    logoFg: '#2b4c3d',
  },
}

/* ───────── styles ───────── */

const Footer = styled.footer<{ $p: Palette }>`
  padding: clamp(28px, 7vw, 64px) clamp(24px, 6vw, 96px) clamp(34px, 8vw, 80px);
  background: ${(p) => p.$p.bg};
  color: ${(p) => p.$p.text};
  border-top: 1px solid ${(p) => p.$p.border};
`

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (min-width: 1100px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`

const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: inherit;
`

const BrandText = styled.span<{ $p: Palette }>`
  display: flex;
  flex-direction: column;
  line-height: 1.2;

  b {
    font-family: ${fonts.cormorant};
    font-weight: 500;
    font-size: 22px;
    letter-spacing: 0.02em;
  }
  span {
    font-size: 14px;
    white-space: nowrap;
    color: ${(p) => p.$p.muted};
  }
`

const Buttons = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const Button = styled.a<{ $p: Palette }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border-radius: 12px;
  text-decoration: none;
  color: ${(p) => p.$p.btnText};
  background: ${(p) => p.$p.btnBg};
  font-family: ${fonts.manrope};
  font-weight: 700;
  font-size: 15px;
  box-shadow: ${(p) => p.$p.btnShadow};
  transition: transform 140ms ease, box-shadow 140ms ease, filter 140ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(p) => p.$p.btnShadowHover};
    filter: saturate(1.05);
  }

  &:focus-visible {
    outline: 2px solid ${(p) => p.$p.text};
    outline-offset: 2px;
  }
`

const IconWrap = styled.span`
  display: inline-flex;
  width: 18px;
  height: 18px;
  align-items: center;
  justify-content: center;
`

/* ───────── component ───────── */

// Переход между страницами — в закреплённой навигации сверху (SiteNav), здесь только соцсети
export function SiteFooter({ page }: { page: SitePage }) {
  const p = palettes[page]
  return (
    <Footer $p={p}>
      <Content>
        <Brand href={HOME_LINKS[page]}>
          <Logo size={52} bg={p.logoBg} fg={p.logoFg} />
          <BrandText $p={p}>
            <b>GD Wellness</b>
            <span>Сообщество на связи</span>
          </BrandText>
        </Brand>
        <Buttons aria-label="Ссылки GD Wellness">
          {SOCIAL_LINKS.map((l) => (
            <Button
              key={l.key}
              $p={p}
              href={l.href}
              target="_blank"
              rel="noreferrer"
            >
              <IconWrap>{icons[l.key]}</IconWrap>
              {l.label}
            </Button>
          ))}
        </Buttons>
      </Content>
    </Footer>
  )
}
