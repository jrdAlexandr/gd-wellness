import styled from 'styled-components'
import { fonts } from '../../constants/fonts'
import { colors } from './theme'

/* Общие элементы секций страницы клуба */

/* Контейнер контента с полями по бокам */
export const Wrap = styled.div`
  width: min(1160px, 100% - clamp(32px, 8vw, 96px));
  margin: 0 auto;
`

/* Секция страницы; $bg — фон, $dark — светлый текст на тёмном фоне, $flushTop — без отступа сверху */
export const Section = styled.section<{ $bg?: string; $dark?: boolean; $flushTop?: boolean }>`
  padding: clamp(64px, 10vw, 120px) 0;
  ${(p) => p.$flushTop && 'padding-top: 0;'}
  background: ${(p) => p.$bg ?? 'transparent'};
  color: ${(p) => (p.$dark ? colors.onDark : 'inherit')};
`

/* Подпись над заголовком */
export const Eyebrow = styled.span<{ $dark?: boolean }>`
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${(p) => (p.$dark ? 'rgba(244, 239, 228, 0.72)' : colors.forest)};
`

export const H2 = styled.h2`
  font-family: ${fonts.cormorant};
  font-weight: 500;
  font-size: clamp(34px, 5vw, 54px);
  line-height: 1.05;
  margin: 14px 0 0;
  letter-spacing: -0.01em;
`

export const Lead = styled.p<{ $dark?: boolean }>`
  max-width: 640px;
  margin: 18px 0 0;
  font-size: clamp(16px, 1.6vw, 18px);
  color: ${(p) => (p.$dark ? 'rgba(244, 239, 228, 0.8)' : colors.muted)};
`

/* Шапка секции: подпись + заголовок + вводный текст */
export const Head = styled.div<{ $center?: boolean }>`
  margin-bottom: clamp(36px, 5vw, 56px);
  text-align: ${(p) => (p.$center ? 'center' : 'left')};
  ${Lead} { margin-left: ${(p) => (p.$center ? 'auto' : '0')}; margin-right: ${(p) => (p.$center ? 'auto' : '0')}; }
`

export const Button = styled.a<{ $light?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 17px 30px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  background: ${(p) => (p.$light ? colors.onDark : colors.forest)};
  color: ${(p) => (p.$light ? colors.deep : colors.onDark)};
  transition: transform 150ms ease, background 150ms ease;
  &:hover { transform: translateY(-2px); background: ${(p) => (p.$light ? '#ffffff' : colors.deep)}; }
  &:focus-visible { outline: 2px solid ${colors.forest}; outline-offset: 3px; }
`

/* Ряд кнопок */
export const Actions = styled.div`
  margin-top: 34px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 22px;
`
