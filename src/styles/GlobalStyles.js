import { createGlobalStyle } from 'styled-components';
import { getCSSVariables, theme, typography } from '../config/designSystem';

const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Light.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Light.woff') format('woff');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Regular.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Regular.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Medium.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Medium.woff') format('woff');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Satoshi';
    src: url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Bold.woff2') format('woff2'),
         url('../assets/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Bold.woff') format('woff');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  :root {
    ${Object.entries(getCSSVariables())
      .map(([key, value]) => `${key}: ${value};`)
      .join('\n    ')}
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Satoshi', Inter, sans-serif;
    font-weight: ${theme.fontWeight.body};
    line-height: 1.5;
    color: ${theme.textColor};
    background: radial-gradient(circle at center, ${theme.background.colors.join(', ')});
    min-height: 100vh;
    padding-top: 80px;
  }

  h1 {
    font-size: ${typography.h1.fontSize};
    font-weight: ${typography.h1.fontWeight};
    line-height: ${typography.h1.lineHeight};
  }

  h2 {
    font-size: ${typography.h2.fontSize};
    font-weight: ${typography.h2.fontWeight};
    line-height: ${typography.h2.lineHeight};
  }

  p {
    font-size: ${typography.body.fontSize};
    font-weight: ${typography.body.fontWeight};
    line-height: ${typography.body.lineHeight};
  }

  small {
    font-size: ${typography.small.fontSize};
    font-weight: ${typography.small.fontWeight};
    line-height: ${typography.small.lineHeight};
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
  }

  input {
    font-family: inherit;
    border: none;
    outline: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
`;

export default GlobalStyles; 