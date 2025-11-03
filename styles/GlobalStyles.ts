"use client";

import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    /* Colors */
    --color-primary: #0ab463;
    --color-primary-hover: #0c9955;
    --color-background: #ededed;
    --color-card: #FFFFFF;
    --color-text-primary: #2D3436;
    --color-text-secondary: #636e72;
    --color-border: #E0E0E0;
    --color-disabled: #b2bec3;
    --color-gray-light: #dadada;
    --color-gray-medium: #707070bf;
    --color-link: #0094ff;
    
    /* Spacing  */
    --spacing-xs: 8px;
    --spacing-sm: 15px;
    --spacing-md: 24px;
    --spacing-lg: 32px;
    --spacing-xl: 48px;
    
    /* Border radius */
    --radius-sm: 7px;
    --radius-md: 25px;
    --radius-lg: 50px;
    
    /* Shadows */
    --shadow-card: 0 0.5px 1px 0 var(--color-gray-medium);
  }

  html {
    font-family: var(--font-montserrat), -apple-system, BlinkMacSystemFont, 'Segoe UI', 
      Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }

  body {
    background-color: var(--color-background);
    color: var(--color-text-primary);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  input {
    font-family: inherit;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-background);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: var(--radius-sm);
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-secondary);
  }
`;

export default GlobalStyles;
