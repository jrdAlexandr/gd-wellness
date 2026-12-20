import styled from 'styled-components'
import { CLUB_BOT } from '../../../constants/links'

/* Любое упоминание бота в тексте — рабочая ссылка */

const Anchor = styled.a`
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  &:hover { text-decoration-thickness: 2px; }
`

export function BotLink() {
  return (
    <Anchor href={CLUB_BOT.href} target="_blank" rel="noreferrer">
      {CLUB_BOT.name}
    </Anchor>
  )
}
