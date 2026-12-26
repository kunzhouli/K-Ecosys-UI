"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSiteTheme } from "./theme-sync.js";
import { deviceModes, setThemeMode, themeModes, type ThemeMode } from "./theme.js";

const themeLabels = {
  light: "Light theme",
  dark: "Dark theme",
  auto: "Auto theme",
  system: "System theme",
};

const themeIcons = { light: Sun, dark: Moon, system: Monitor };

export function ThemeToggle({ language = "en" }: { language?: "zh" | "en" }) {
  const { mode, activeTheme, hasDarkReader, solar } = useSiteTheme();
  const modes: readonly ThemeMode[] = solar ? themeModes : deviceModes;
  const nextMode = modes[(modes.indexOf(mode) + 1) % modes.length];
  const zh = language === "zh";
  const labels = zh ? { light: "亮色", dark: "暗色", auto: "自动", system: "跟随设备" } : themeLabels;
  const active = zh ? labels[activeTheme] : activeTheme;
  const label = mode === "auto" || mode === "system"
    ? `${labels[mode]}: ${hasDarkReader ? "Dark Reader" : active}`
    : labels[mode];
  const Icon = mode === "auto" ? null : themeIcons[mode];

  return (
    <button
      type="button"
      aria-label={zh ? `${label}，切换到${labels[nextMode]}` : `${label}, switch to ${labels[nextMode]}`}
      title={label}
      onClick={() => setThemeMode(nextMode)}
      className="motion-button grid h-12 w-12 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] shadow-[var(--shadow-sm)] hover:border-[color:var(--accent)] hover:bg-[color:var(--surface-strong)]"
    >
      <span key={mode} className="grid place-items-center">
        {Icon ? (
          <Icon aria-hidden="true" size={18} strokeWidth={1.8} suppressHydrationWarning />
        ) : (
          <span className="font-[family-name:var(--font-mono)] text-sm font-semibold leading-none" aria-hidden="true">A</span>
        )}
      </span>
    </button>
  );
}
