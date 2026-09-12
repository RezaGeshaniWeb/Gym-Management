"use client";

import { createTheme, type ThemeOptions } from "@mui/material/styles";
import type { ThemeMode } from "@/types";

const shared: ThemeOptions = {
  typography: {
    fontFamily: "var(--font-app)",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          fontFamily: "var(--font-app)",
        },
        body: {
          fontFamily: "var(--font-app)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          transition: "background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          transition: "background-color 0.25s ease, box-shadow 0.25s ease",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 16 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700 },
      },
    },
  },
};

export function createAppTheme(mode: ThemeMode, direction: "ltr" | "rtl") {
  const isDark = mode === "dark";

  return createTheme({
    ...shared,
    direction,
    palette: {
      mode,
      primary: {
        main: isDark ? "#4aab88" : "#227359",
        light: "#7cc9aa",
        dark: "#184a3c",
        contrastText: "#ffffff",
      },
      secondary: {
        main: isDark ? "#8ab4f8" : "#3b6ea5",
      },
      success: { main: isDark ? "#6bcf8e" : "#2e7d4f" },
      warning: { main: isDark ? "#e6b35c" : "#c47d16" },
      error: { main: isDark ? "#f28b82" : "#c62828" },
      background: {
        default: isDark ? "#0f1614" : "#f3f7f5",
        paper: isDark ? "#17201c" : "#ffffff",
      },
      text: {
        primary: isDark ? "#e8f2ed" : "#14241e",
        secondary: isDark ? "#a7bfb4" : "#4d635a",
      },
      divider: isDark ? "rgba(255,255,255,0.1)" : "rgba(20,36,30,0.1)",
    },
  });
}
