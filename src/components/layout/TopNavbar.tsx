"use client";

import { IconButton, MenuItem, Select, Tooltip } from "@mui/material";
import { useTranslation } from "react-i18next";
import { IconMenu, IconMoon, IconSun } from "@/components/icons";
import { useSettingsStore } from "@/store/settingsStore";
import type { AppLocale } from "@/types";

interface TopNavbarProps {
  title: string;
  onMenuClick: () => void;
}

export function TopNavbar({ title, onMenuClick }: TopNavbarProps) {
  const { t } = useTranslation("common");
  const { t: tTheme } = useTranslation("theme");
  const theme = useSettingsStore((s) => s.theme);
  const language = useSettingsStore((s) => s.language);
  const toggleTheme = useSettingsStore((s) => s.toggleTheme);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[var(--app-border)] bg-[var(--app-navbar)] px-4 py-3 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-2">
        <IconButton
          onClick={onMenuClick}
          className="!text-[var(--app-fg)] lg:!hidden"
          aria-label={t("openMenu")}
        >
          <IconMenu />
        </IconButton>
        <h2 className="text-lg font-bold text-[var(--app-fg)] md:text-xl">{title}</h2>
      </div>

      <div className="flex items-center gap-2">
        <Select
          size="small"
          value={language}
          onChange={(e) => setLanguage(e.target.value as AppLocale)}
          className="!min-w-[96px] !rounded-xl !bg-[var(--app-surface)]"
          aria-label={t("language")}
        >
          <MenuItem value="en">EN</MenuItem>
          <MenuItem value="fa">FA</MenuItem>
        </Select>

        <Tooltip title={tTheme("toggle")}>
          <IconButton
            onClick={toggleTheme}
            className="!rounded-xl !border !border-[var(--app-border)] !bg-[var(--app-surface)] !text-[var(--app-fg)]"
            aria-label={tTheme("toggle")}
          >
            {theme === "light" ? <IconMoon /> : <IconSun />}
          </IconButton>
        </Tooltip>
      </div>
    </header>
  );
}
