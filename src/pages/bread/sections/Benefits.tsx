import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { benefits } from '../content'
import { SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: clamp(12px, 3vw, 24px) clamp(24px, 6vw, 96px) clamp(40px, 8vw, 130px);
  display: grid;
  gap: 28px;
  background: linear-gradient(180deg, #fefbf7 0%, #f7f1e8 100%);
  border-top: 1px solid rgba(34, 18, 9, 0.05);
  border-bottom: 1px solid rgba(34, 18, 9, 0.05);
`

const Title = styled.h2`
  margin: 0;
  font-family: ${fonts.playfair};
  font-size: clamp(26px, 3.8vw, 40px);
  color: #1b120c;
`

const Grid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
`

const Card = styled.div`
  background: #ffffff;
  border: 1px solid rgba(30, 15, 8, 0.08);
  border-radius: 14px;
  padding: 16px 16px 18px;
  display: grid;
  gap: 6px;
  box-shadow: 0 14px 32px rgba(18, 10, 6, 0.08);
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 40px rgba(18, 10, 6, 0.12);
  }
`

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  color: #1f120b;
`

const CardText = styled.p`
  margin: 0;
  color: #4b2f1f;
  font-size: 0.96rem;
  line-height: 1.5;
`

export function Benefits() {
  return (
    <Root>
      <SectionHeader>
        <SectionEyebrow>Что внутри подписки</SectionEyebrow>
        <Title>Что вы получаете в подписке?</Title>
      </SectionHeader>
      <Grid>
        {benefits.map((b) => (
          <Card key={b.title}>
            <CardTitle>{b.title}</CardTitle>
            <CardText>{b.text}</CardText>
          </Card>
        ))}
      </Grid>
    </Root>
  )
}
