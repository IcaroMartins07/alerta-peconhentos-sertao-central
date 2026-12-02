"use client";
import { createTheme } from "@mui/material/styles";
export const lightTheme = createTheme({
  palette: {
    primary: { main: "#157347", dark: "#0c5030", light: "#eaf5ee" },
    secondary: { main: "#e9b936" },
    error: { main: "#bd1d2c" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#1c3027", secondary: "#596860" },
    divider: "#e1e9e3",
  },
  typography: {
    fontFamily: '"Nunito Sans Variable", Arial, sans-serif',
    h1: { fontWeight: 900, letterSpacing: "-1.6px", lineHeight: 1.1 },
    h2: { fontWeight: 850, letterSpacing: "-0.7px", fontSize: "2rem" },
    h3: { fontWeight: 800, fontSize: "1.3rem" },
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9rem", lineHeight: 1.55 },
    button: { textTransform: "none", fontWeight: 800, fontSize: "0.9rem" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 46,
          borderRadius: 8,
          padding: "10px 18px",
          whiteSpace: "nowrap",
        },
      },
    },
    MuiLink: { defaultProps: { underline: "hover" } },
    MuiCssBaseline: {
      styleOverrides: {
        body: { margin: 0 },
        "*": { boxSizing: "border-box" },
        a: { color: "inherit" },
        ".skip-link": {
          position: "fixed",
          left: 12,
          top: -100,
          zIndex: 1600,
          padding: "12px 20px",
          background: "#fff",
          color: "#157347",
        },
        ".skip-link:focus": { top: 12 },
        ":focus-visible": { outline: "3px solid #c79213", outlineOffset: 4 },
        "@media (prefers-reduced-motion: reduce)": {
          "*": {
            scrollBehavior: "auto !important",
            animation: "none !important",
            transition: "none !important",
          },
        },
      },
    },
  },
});
