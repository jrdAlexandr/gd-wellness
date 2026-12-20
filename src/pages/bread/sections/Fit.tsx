import styled from 'styled-components'
import { fitItems } from '../content'
import { H2, SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: clamp(12px, 3vw, 24px) clamp(24px, 6vw, 96px) clamp(40px, 8vw, 120px);
  display: grid;
  gap: 26px;
  background: linear-gradient(120deg, #fff8ef 0%, #f4e5d8 45%, #fff9f2 100%);
  border-top: 1px solid rgba(32, 16, 8, 0.04);
  border-bottom: 1px solid rgba(32, 16, 8, 0.04);
`

const Grid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
`

const Card = styled.div`
  position: relative;
  background: #ffffff;
  color: #2a170f;
  border-radius: 16px;
  padding: 16px 16px 18px 18px;
  border: 1px solid rgba(38, 19, 10, 0.08);
  box-shadow: 0 16px 36px rgba(20, 12, 8, 0.08);
  display: grid;
  gap: 10px;
  overflow: hidden;
  transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(240, 162, 74, 0.5);
    box-shadow: 0 22px 48px rgba(20, 12, 8, 0.12);
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(247, 178, 104, 0.12), rgba(247, 178, 104, 0));
    opacity: 0.9;
    pointer-events: none;
  }
`

const Index = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f7b468, #ffd9a8);
  color: #1f120b;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: 0 10px 22px rgba(247, 178, 104, 0.35);
  z-index: 1;
`

const Text = styled.p`
  margin: 0;
  font-size: 1rem;
  line-height: 1.55;
  z-index: 1;
`

export function Fit() {
  return (
    <Root>
      <SectionHeader $maxWidth={720}>
        <SectionEyebrow>Кому будет полезно</SectionEyebrow>
        <H2>Вам сюда, если…</H2>
      </SectionHeader>
      <Grid>
        {fitItems.map((item, index) => (
          <Card key={item}>
            <Index>{index + 1}</Index>
            <Text>{item}</Text>
          </Card>
        ))}
      </Grid>
    </Root>
  )
}
