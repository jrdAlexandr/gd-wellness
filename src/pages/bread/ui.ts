import styled from 'styled-components'
import { fonts } from '../../constants/fonts'

/* Общие элементы секций страницы хлеба */

/* Подпись над заголовком секции, с линией справа */
export const SectionEyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-size: 0.82rem;
  color: #c35d1c;

  &::after {
    content: '';
    flex: 1;
    min-width: 80px;
    height: 1.5px;
    background: linear-gradient(90deg, #f4b36b, transparent);
  }
`

/* Шапка секции: подпись + заголовок + вводный текст */
export const SectionHeader = styled.div<{ $gap?: number; $maxWidth?: number }>`
  display: grid;
  gap: ${(p) => p.$gap ?? 10}px;
  max-width: ${(p) => p.$maxWidth ?? 760}px;
`

/* Заголовок секции */
export const H2 = styled.h2`
  margin: 0;
  font-family: ${fonts.playfair};
  font-size: clamp(26px, 3.6vw, 40px);
  color: #1b120c;
`

/* Основная кнопка «Присоединиться» / «Оформить подписку» */
export const PrimaryButton = styled.a`
  border: none;
  padding: 14px 22px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  border-radius: 12px;
  background: linear-gradient(135deg, #f7a143, #ffbe74);
  color: #120d0a;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(247, 161, 67, 0.35);
  transition: transform 180ms ease, box-shadow 180ms ease, filter 180ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 16px 34px rgba(247, 161, 67, 0.45);
    filter: saturate(1.05);
  }

  &:focus-visible {
    outline: 2px solid #fff1e0;
    outline-offset: 3px;
  }
`
