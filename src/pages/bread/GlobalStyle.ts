import { createGlobalStyle } from 'styled-components'

/* Базовые стили страницы хлеба: шрифт, фон, box-sizing */
export const GlobalStyle = createGlobalStyle`
  :root {
    color: #0f0d0b;
    background-color: #f9f6f2;
    font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.5;
    font-weight: 400;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-height: 100vh;
    background: #f9f6f2;
  }

  #root {
    min-height: 100vh;
  }
`
