import { useState } from 'react'
import styled from 'styled-components'
import { faqs } from '../content'
import { H2, SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: clamp(24px, 6vw, 48px) clamp(24px, 6vw, 96px) clamp(56px, 9vw, 140px);
  display: grid;
  gap: 18px;
  background: linear-gradient(180deg, #f7f1e8 0%, #fdfbf8 100%);
  border-top: 1px solid rgba(32, 16, 8, 0.06);
`

const List = styled.div`
  display: grid;
  gap: 12px;
`

const Item = styled.div`
  border: 1px solid rgba(32, 16, 8, 0.08);
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 14px 32px rgba(16, 9, 6, 0.06);
`

const Question = styled.button<{ $open: boolean }>`
  width: 100%;
  padding: 16px 16px 14px;
  background: transparent;
  border: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: #1d120b;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.005em;

  &:focus-visible {
    outline: 2px solid #f4b36b;
    outline-offset: 3px;
    border-radius: 10px;
  }

  span {
    text-align: left;
    flex: 1;
  }

  svg {
    transition: transform 180ms ease;
    transform: rotate(${(p) => (p.$open ? '45deg' : '0deg')});
  }
`

const Answer = styled.div<{ $open: boolean }>`
  overflow: hidden;
  max-height: ${(p) => (p.$open ? '500px' : '0')};
  opacity: ${(p) => (p.$open ? 1 : 0)};
  transition: max-height 220ms ease, opacity 180ms ease;
  padding: ${(p) => (p.$open ? '0 16px 14px 16px' : '0 16px 0 16px')};
  color: #432b1d;
  font-size: 0.97rem;
  line-height: 1.55;

  ul {
    margin: 6px 0 0 18px;
    padding: 0;
  }

  li {
    margin-bottom: 4px;
  }
`

export function Faq() {
  // первый вопрос открыт сразу
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Root>
      <SectionHeader>
        <SectionEyebrow>Вопросы и ответы</SectionEyebrow>
        <H2>Часто задаваемые вопросы</H2>
      </SectionHeader>
      <List>
        {faqs.map((item, index) => {
          const opened = openIndex === index
          return (
            <Item key={item.q}>
              <Question $open={opened} onClick={() => setOpenIndex(opened ? null : index)}>
                <span>{item.q}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path
                    d="M8 2v12M2 8h12"
                    stroke="#1f120b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Question>
              <Answer $open={opened}>{item.a}</Answer>
            </Item>
          )
        })}
      </List>
    </Root>
  )
}
