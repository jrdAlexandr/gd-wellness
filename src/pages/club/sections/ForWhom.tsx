import styled from 'styled-components'
import { forWhom } from '../content'
import { colors } from '../theme'
import { Eyebrow, H2, Head, Lead, Section, Wrap } from '../ui'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
`

const Pain = styled.div`
  padding: 24px 24px 26px;
  border: 1px solid ${colors.line};
  border-radius: 20px;
  background: #fff;
  font-size: 16px;

  &::before {
    content: '';
    display: block;
    width: 22px;
    height: 1px;
    background: ${colors.forest};
    margin-bottom: 16px;
  }
`

export function ForWhom() {
  return (
    <Section $bg={colors.sage}>
      <Wrap>
        <Head>
          <Eyebrow>Для кого клуб</Eyebrow>
          <H2>Клуб для вас, если вы…</H2>
          <Lead>Узнали себя хотя бы в нескольких пунктах? Тогда нам точно по пути.</Lead>
        </Head>
        <Grid>
          {forWhom.map((p) => (
            <Pain key={p}>{p}</Pain>
          ))}
        </Grid>
      </Wrap>
    </Section>
  )
}
