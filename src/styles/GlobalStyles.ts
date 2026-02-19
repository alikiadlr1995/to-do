import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-Thin.woff2') format('woff2');
    font-weight: 100;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-Light.woff2') format('woff2');
    font-weight: 300;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-Regular.woff2') format('woff2');
    font-weight: 400;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-SemiBold.woff2') format('woff2');
    font-weight: 600;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-Bold.woff2') format('woff2');
    font-weight: 700;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-ExtraBold.woff2') format('woff2');
    font-weight: 800;
    font-display: swap;
  }
  @font-face {
    font-family: 'YekanBakh';
    src: url('/fonts/yekan/woff2/YekanBakhFaNum-Black.woff2') format('woff2');
    font-weight: 900;
    font-display: swap;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: 'YekanBakh', -apple-system, BlinkMacSystemFont, sans-serif;
    background: linear-gradient(160deg, #eef1ff 0%, #f4f0ff 50%, #eaf4ff 100%);
    background-attachment: fixed;
    color: #1C1C1E;
    min-height: 100vh;
    direction: rtl;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overscroll-behavior: none;
  }

  #root {
    min-height: 100vh;
  }

  ::-webkit-scrollbar {
    width: 4px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: #C7C7CC;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #AEAEB2;
  }
`;

export default GlobalStyles;
