import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { faq } from '../content'
import { colors } from '../theme'
import { Eyebrow, H2, Head, Section, Wrap } from '../ui'

const List = styled.div`
  max-width: 820px;
  margin: 0 auto;
  border-top: 1px solid ${colors.line};

  details { border-bottom: 1px solid ${colors.line}; }
  summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding: 22px 0;
    font-size: 17px;
    font-weight: 600;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: '+';
    font-family: ${fonts.cormorant};
    font-size: 28px;
    line-height: 0.8;
    color: ${colors.forest};
    transition: transform 150ms ease;
  }
  details[open] summary::after { transform: rotate(45deg); }
  details p { margin: 0 0 22px; color: ${colors.muted}; max-width: 700px; }
`

export function Faq() {
  return (
    <Section $bg={colors.paper} $flushTop>
      <Wrap>
        <Head $center>
          <Eyebrow>Вопросы</Eyebrow>
          <H2>Частые вопросы</H2>
        </Head>
        <List>
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </List>
      </Wrap>
    </Section>
  )
}
