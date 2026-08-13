"use client";

import { create } from "zustand";
import type { AppLocale, ThemeMode } from "@/types";
import { loadGymData, persistSlice } from "@/store/persist";

interface SettingsState {
  theme: ThemeMode;
  language: AppLocale;
  hydrated: boolean;
  hydrate: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLanguage: (language: AppLocale) => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  theme: "light",
  language: "en",
  hydrated: false,

  hydrate: () => {
    const data = loadGymData();
    set({
      theme: data.settings.theme,
      language: data.settings.language,
      hydrated: true,
    });
  },

  setTheme: (theme) => {
    set({ theme });
    persistSlice({
      settings: { theme, language: get().language },
    });
  },

  toggleTheme: () => {
    const next = get().theme === "light" ? "dark" : "light";
    get().setTheme(next);
  },

  setLanguage: (language) => {
    set({ language });
    persistSlice({
      settings: { theme: get().theme, language },
    });
  },
}));
