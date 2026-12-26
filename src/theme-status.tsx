"use client";

import { Eye, Monitor, Moon, Sun, SunMoon } from "lucide-react";
import { useSiteTheme } from "./theme-sync.js";

const modeIcons = { light: Sun, dark: Moon, auto: SunMoon, system: Monitor };

export function ThemeStatus({ language: lang = "zh" }: { language?: "zh" | "en" }) {
  const { mode, activeTheme, hasDarkReader } = useSiteTheme();
  const ModeIcon = modeIcons[mode];
  const ActiveThemeIcon = activeTheme === "dark" ? Moon : Sun;
  const showResolvedTheme = mode === "system" || mode === "auto";

  return (
    <div className="lkz-theme-capsule type-meta-label" aria-live="polite">
      {hasDarkReader ? (
        <span className="lkz-theme-item">
          <Eye size={13} strokeWidth={1.8} aria-hidden="true" />
          <span className="lkz-theme-value" translate="no">
            {lang === "zh" ? "Dark Reader 接管" : "Dark Reader"}
          </span>
        </span>
      ) : (
        <span className="lkz-theme-item">
          <ModeIcon size={13} strokeWidth={1.8} aria-hidden="true" />
          <span className="lkz-theme-value" translate="no">{mode.toUpperCase()}</span>
          {showResolvedTheme ? (
            <>
              <span className="lkz-theme-slash" aria-hidden="true">/</span>
              <ActiveThemeIcon size={13} strokeWidth={1.8} aria-hidden="true" />
              <span className="sr-only">
                {activeTheme === "dark"
                  ? lang === "zh"
                    ? "暗色"
                    : "Dark"
                  : lang === "zh"
                    ? "亮色"
                    : "Light"}
              </span>
            </>
          ) : null}
        </span>
      )}
    </div>
  );
}
