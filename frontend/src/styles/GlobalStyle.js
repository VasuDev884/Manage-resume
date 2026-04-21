import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --bg: #07111f;
    --bg2: #0d1a2b;
    --card: rgba(15, 26, 43, 0.76);
    --line: rgba(255, 255, 255, 0.1);
    --text: #f5f7fb;
    --muted: #98a6c0;
    --accent: #7c5cff;
    --accent2: #20d2ff;
    --good: #1fd08f;
    --warn: #ffb547;
    --danger: #ff6178;
  }

  body {
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background:
      radial-gradient(circle at top left, rgba(124, 92, 255, 0.22), transparent 30%),
      radial-gradient(circle at top right, rgba(32, 210, 255, 0.18), transparent 28%),
      linear-gradient(135deg, var(--bg), var(--bg2));
    color: var(--text);
    min-height: 100vh;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button, input, textarea, select {
    font: inherit;
  }
`;
