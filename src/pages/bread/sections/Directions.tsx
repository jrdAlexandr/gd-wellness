import styled from 'styled-components'
import { BREAD_JOIN_LINK } from '../../../constants/links'
import { bakeItems, directions } from '../content'
import { H2, PrimaryButton, SectionEyebrow, SectionHeader } from '../ui'

const Root = styled.section`
  padding: 0 clamp(24px, 6vw, 96px) clamp(44px, 8vw, 130px);
  display: grid;
  gap: 26px;
`

const Lead = styled.p`
  margin: 0;
  font-size: 1.01rem;
  color: #432b1d;
`

const Grid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

const Card = styled.div`
  background: #1f140d;
  color: #fff2e4;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid rgba(255, 214, 180, 0.18);
  box-shadow: 0 14px 36px rgba(16, 10, 7, 0.22);
  display: grid;
  gap: 6px;
`

const CardTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  letter-spacing: 0.01em;
  color: #ffe6c9;
`

const CardNote = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #f7dcbf;
`

const BonusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(248, 173, 85, 0.14);
  color: #f6b160;
  border: 1px solid rgba(248, 173, 85, 0.4);
  border-radius: 999px;
  padding: 6px 12px;
  font-weight: 700;
  width: fit-content;
`

const BakeCard = styled.div`
  background: #ffffff;
  border: 1px solid rgba(36, 18, 10, 0.08);
  border-radius: 18px;
  padding: 18px 20px 20px;
  box-shadow: 0 18px 42px rgba(16, 10, 7, 0.08);
  display: grid;
  gap: 16px;
`

const BakeTitle = styled.h3`
  margin: 0;
  font-size: 1.05rem;
  color: #1c120b;
`

const BakeList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
`

const BakeItem = styled.li`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
  color: #452c1d;
  font-size: 0.98rem;

  &::before {
    content: '•';
    color: #f2a24a;
    font-size: 1.2rem;
    line-height: 1;
  }
`

const CTAStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`

export function Directions() {
  return (
    <Root>
      <SectionHeader $gap={8} $maxWidth={780}>
        <SectionEyebrow>Три направления в одном</SectionEyebrow>
        <H2>3 направления в одном сообществе</H2>
        <Lead>Вы выбираете своё направление — или печёте во всех трёх.</Lead>
      </SectionHeader>
      <Grid>
        {directions.map((d) => (
          <Card key={d.title}>
            {d.badge && <BonusPill>{d.badge}</BonusPill>}
            <CardTitle>{d.title}</CardTitle>
            <CardNote>{d.note}</CardNote>
          </Card>
        ))}
      </Grid>
      <BakeCard>
        <BakeTitle>Что вы будете печь в сообществе</BakeTitle>
        <BakeList>
          {bakeItems.map((item) => (
            <BakeItem key={item}>{item}</BakeItem>
          ))}
        </BakeList>
        <CTAStack>
          <PrimaryButton href={BREAD_JOIN_LINK} target="_blank" rel="noreferrer">
            Оформить подписку
          </PrimaryButton>
          <Lead>Подписка открывает доступ ко всем направлениям сразу.</Lead>
        </CTAStack>
      </BakeCard>
    </Root>
  )
}
