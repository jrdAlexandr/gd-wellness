import styled, { css, keyframes } from 'styled-components'
import { icons } from './icons'
import { Logo } from './Logo'
import { fonts } from '../constants/fonts'
import { HOME_LINKS, ROUTES, SUPPORT_LINK, type SitePage } from '../constants/links'

/* Закреплённая навигация для обеих страниц:
   слева — переключатель «Хлеб / ЗОЖ-клуб», справа — кнопка поддержки. */

type NavPalette = {
  barBg: string
  barBorder: string
  tabText: string
  activeBg: string
  activeText: string
  supportBg: string
  supportText: string
  supportShadow: string
  supportShadowHover: string
  supportBorder: string
  logoBg: string
  logoFg: string
}

const palettes: Record<SitePage, NavPalette> = {
  bread: {
    barBg: 'rgba(18, 13, 10, 0.72)',
    barBorder: 'rgba(255, 220, 190, 0.22)',
    tabText: '#ffe7cc',
    activeBg: '#f7b468',
    activeText: '#120d0a',
    supportBg: 'linear-gradient(135deg, #f7a143, #ffbe74)',
    supportText: '#120d0a',
    supportShadow: '0 16px 36px rgba(247, 161, 67, 0.35)',
    supportShadowHover: '0 18px 42px rgba(247, 161, 67, 0.45)',
    supportBorder: 'rgba(255, 233, 205, 0.6)',
    logoBg: '#f7b468',
    logoFg: '#120d0a',
  },
  club: {
    barBg: 'rgba(43, 76, 61, 0.78)',
    barBorder: 'rgba(244, 239, 228, 0.24)',
    tabText: '#f4efe4',
    activeBg: '#f4efe4',
    activeText: '#2b4c3d',
    supportBg: '#f4efe4',
    supportText: '#2b4c3d',
    supportShadow: '0 16px 36px rgba(10, 24, 17, 0.28)',
    supportShadowHover: '0 18px 42px rgba(10, 24, 17, 0.38)',
    supportBorder: 'rgba(43, 76, 61, 0.18)',
    logoBg: '#f4efe4',
    logoFg: '#2b4c3d',
  },
}

const ping = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.08); }
  100% { transform: scale(1); }
`

const fixed = css<{ $hidden: boolean }>`
  position: fixed;
  top: 18px;
  z-index: 50;
  opacity: ${(p) => (p.$hidden ? 0 : 1)};
  pointer-events: ${(p) => (p.$hidden ? 'none' : 'auto')};
  transition: opacity 140ms ease;

  @media (max-width: 480px) {
    top: 12px;
  }
`

const Switcher = styled.nav<{ $p: NavPalette; $hidden: boolean }>`
  ${fixed}
  left: 18px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: ${(p) => p.$p.barBg};
  border: 1px solid ${(p) => p.$p.barBorder};
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
  font-family: ${fonts.manrope};

  @media (max-width: 480px) {
    left: 12px;
  }
`

const LogoLink = styled.a`
  display: inline-flex;
  margin-right: 4px;

  @media (max-width: 480px) {
    display: none;
  }
`

const Tab = styled.a<{ $p: NavPalette; $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  color: ${(p) => (p.$active ? p.$p.activeText : p.$p.tabText)};
  background: ${(p) => (p.$active ? p.$p.activeBg : 'transparent')};
  transition: background 140ms ease, color 140ms ease;

  &:hover {
    background: ${(p) => (p.$active ? p.$p.activeBg : 'rgba(255, 255, 255, 0.1)')};
  }

  &:focus-visible {
    outline: 2px solid ${(p) => p.$p.tabText};
    outline-offset: 2px;
  }

  .long { display: inline; }
  .short { display: none; }

  @media (max-width: 480px) {
    padding: 9px 11px;
    .long { display: none; }
    .short { display: inline; }
  }
`

const Support = styled.a<{ $p: NavPalette; $hidden: boolean }>`
  ${fixed}
  right: 18px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 16px;
  background: ${(p) => p.$p.supportBg};
  color: ${(p) => p.$p.supportText};
  border: 1px solid ${(p) => p.$p.supportBorder};
  text-decoration: none;
  font-family: ${fonts.manrope};
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow: ${(p) => p.$p.supportShadow};
  transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease, opacity 140ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(p) => p.$p.supportShadowHover};
    filter: saturate(1.08);
  }

  &:focus-visible {
    outline: 2px solid ${(p) => p.$p.supportText};
    outline-offset: 3px;
  }

  svg {
    animation: ${ping} 2.4s ease-in-out infinite;
  }

  @media (max-width: 480px) {
    right: 12px;
    padding: 11px 12px;
  }

  @media (max-width: 400px) {
    .label { display: none; }
  }
`

const IconWrap = styled.span`
  display: inline-flex;
  width: 18px;
  height: 18px;
  align-items: center;
  justify-content: center;
`

const tabs = [
  { page: 'bread', icon: 'bread', long: 'Хлеб на закваске', short: 'Хлеб' },
  { page: 'club', icon: 'club', long: 'ЗОЖ-клуб', short: 'ЗОЖ-клуб' },
] as const

export function SiteNav({ page, hidden = false }: { page: SitePage; hidden?: boolean }) {
  const p = palettes[page]
  return (
    <>
      <Switcher $p={p} $hidden={hidden} aria-label="Разделы GD Wellness">
        <LogoLink href={HOME_LINKS[page]} aria-label="GD Wellness">
          <Logo size={36} bg={p.logoBg} fg={p.logoFg} />
        </LogoLink>
        {tabs.map((t) => {
          const active = t.page === page
          return (
            <Tab
              key={t.page}
              href={ROUTES[t.page]}
              $p={p}
              $active={active}
              aria-current={active ? 'page' : undefined}
            >
              <IconWrap>{icons[t.icon]}</IconWrap>
              <span className="long">{t.long}</span>
              <span className="short">{t.short}</span>
            </Tab>
          )
        })}
      </Switcher>
      <Support $p={p} $hidden={hidden} href={SUPPORT_LINK} target="_blank" rel="noreferrer" aria-label="Поддержка">
        <IconWrap>{icons.support}</IconWrap>
        <span className="label">Поддержка</span>
      </Support>
    </>
  )
}
