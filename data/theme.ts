export const theme = {
  colors: {
    primary: "#b89a80",
    secondary: "#e8ddd0",
    accent: "#b3262d",
    background: "#f5f0e6",
    surface: "#ece3d7",
    text: "#5c4c42",
    muted: "#7d6b60",
    border: "#d7c9b7",
  },
  typography: {
    heading: "font-serif",
    body: "font-sans",
    scriptVariable: "--font-dancing-script",
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  tokens: {
    headerBackground: "rgba(250, 248, 245, 0.8)",
    heroControlText: "#2e2420",
    heroBodyText: "#3b2f2a",
    focusRing: "#b89a80",
  },
} as const;
