import type { DefaultTheme } from "styled-components";

const theme: DefaultTheme = {
  colors: {
    black: "#09090b",
    red: "#d91616",
    grey: "#a19d96",
    darkGrey: "#232329",
    white: "#f4f1ea",
    bg: "#09090b",
    surface: "#121216",
    surfaceElevated: "#1a1a20",
    border: "#27272e",
    borderAccent: "rgba(217, 22, 22, 0.45)",
    redHover: "#ef2323",
    redMuted: "rgba(217, 22, 22, 0.14)",
    text: "#f4f1ea",
    textMuted: "#a19d96",
  },
  fonts: {
    display: "var(--font-display), 'Oswald', Impact, sans-serif",
    body: "var(--font-body), 'Barlow', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "var(--font-mono), 'Share Tech Mono', monospace",
  },
  breakpoints: {
    mobile: "768px",
    small: "992px",
    tablet: "1024px",
  },
};

export default theme;
