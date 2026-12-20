import styled from 'styled-components'
import { fonts } from '../../../constants/fonts'
import { reasons } from '../content'
import { SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: 0 clamp(24px, 6vw, 96px) clamp(32px, 7vw, 120px);
  display: grid;
  gap: 36px;
  background: radial-gradient(circle at 10% 20%, #fff3e0 0, #fff3e000 34%),
    radial-gradient(circle at 85% 10%, #ffe8d0 0, #ffe8d000 28%),
    linear-gradient(180deg, #f9f6f2 0%, #fffaf4 100%);
`

const Title = styled.h2`
  margin: 0;
  font-family: ${fonts.playfair};
  font-size: clamp(28px, 4vw, 42px);
  letter-spacing: -0.01em;
  color: #1d120b;
`

const Lead = styled.p`
  margin: 0;
  font-size: 1.05rem;
  color: #4a2e1e;
  max-width: 640px;
`

const Grid = styled.div`
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
`

const Card = styled.div`
  background: #ffffff;
  border: 1px solid rgba(38, 19, 10, 0.08);
  border-radius: 16px;
  padding: 18px 18px 20px;
  box-shadow: 0 18px 36px rgba(21, 12, 8, 0.08);
  display: grid;
  gap: 8px;
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 46px rgba(21, 12, 8, 0.12);
  }
`

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1.02rem;
  color: #1e120c;
`

const CardText = styled.p`
  margin: 0;
  color: #4f2f1f;
  font-size: 0.98rem;
  line-height: 1.55;
`

export function Reasons() {
  return (
    <Root>
      <SectionHeader $gap={12}>
        <SectionEyebrow>Зачем менять привычный хлеб</SectionEyebrow>
        <Title>Почему стоит попробовать хлеб на закваске?</Title>
        <Lead>От гликемического отклика до вкуса — естественная ферментация работает на вас, а не наоборот.</Lead>
      </SectionHeader>
      <Grid>
        {reasons.map((r) => (
          <Card key={r.title}>
            <CardTitle>{r.title}</CardTitle>
            <CardText>{r.text}</CardText>
          </Card>
        ))}
      </Grid>
    </Root>
  )
}
