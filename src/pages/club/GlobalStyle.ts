import { createGlobalStyle } from 'styled-components'
import { colors } from './theme'

/* Базовые стили страницы клуба: шрифт, фон, картинки, ссылки */
export const GlobalStyle = createGlobalStyle`
  :root {
    color: ${colors.ink};
    background-color: ${colors.paper};
    font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: ${colors.paper}; }
  img { display: block; max-width: 100%; }
  a { color: inherit; }
`
