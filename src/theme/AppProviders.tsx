"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { useLayoutEffect, useMemo, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { initI18n } from "@/i18n";
import { useHydrateStores } from "@/store/hydrate";
import { useSettingsStore } from "@/store/settingsStore";
import { createAppTheme } from "@/theme/createAppTheme";
import { EmotionCacheProvider } from "@/theme/EmotionCacheProvider";

function applyDocumentTheme(theme: "light" | "dark", language: "en" | "fa") {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  root.setAttribute("dir", language === "fa" ? "rtl" : "ltr");
  root.setAttribute("lang", language);
  const timer = window.setTimeout(() => {
    root.classList.remove("theme-transition");
  }, 300);
  return () => window.clearTimeout(timer);
}

function hideBootLoader() {
  const loader = document.getElementById("app-boot-loader");
  if (loader) loader.setAttribute("data-ready", "true");
}

export function AppProviders({ children }: { children: ReactNode }) {
  const ready = useHydrateStores();
  const theme = useSettingsStore((s) => s.theme);
  const language = useSettingsStore((s) => s.language);
  const direction = language === "fa" ? "rtl" : "ltr";

  const i18n = useMemo(() => initI18n(language), [language]);
  const muiTheme = useMemo(
    () => createAppTheme(theme, direction),
    [theme, direction]
  );

  useLayoutEffect(() => {
    if (!ready) return;
    hideBootLoader();
    void i18n.changeLanguage(language);
    return applyDocumentTheme(theme, language);
  }, [ready, theme, language, i18n]);

  if (!ready) {
    return null;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <EmotionCacheProvider key={direction} direction={direction}>
        <ThemeProvider theme={muiTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </EmotionCacheProvider>
    </I18nextProvider>
  );
}
