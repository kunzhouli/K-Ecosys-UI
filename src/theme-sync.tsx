"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import {
  darkSchemeQuery,
  themeModeChange,
  getStoredThemeMode,
  isThemeMode,
  isThemeStorageChange,
  type Theme,
  type ThemeMode,
} from "./theme.js";

export type ThemeState = {
  mode: ThemeMode;
  activeTheme: Theme;
  hasDarkReader: boolean;
  solar: boolean;
};

export type ThemeSyncProps = {
  children: ReactNode;
  solar?: boolean;
  getSolarSchedule?: () => Promise<{ sunriseIso: string; sunsetIso: string } | null>;
};

const ThemeContext = createContext<ThemeState | null>(null);

export function useThemeContext() {
  return useContext(ThemeContext);
}

export function useSiteTheme() {
  const state = useThemeContext();
  if (!state) throw new Error("Wrap theme controls in <ThemeSync>.");
  return state;
}

function isDarkReaderEnabled() {
  return (
    document.documentElement.getAttribute("data-darkreader-mode") !== null ||
    document.documentElement.getAttribute("data-darkreader-scheme") !== null ||
    document.querySelector('meta[name="darkreader"]') !== null ||
    document.querySelector(".darkreader") !== null
  );
}

async function getSunTheme(load: ThemeSyncProps["getSolarSchedule"]) {
  const schedule = await Promise.resolve().then(() => load?.()).catch(() => null);
  const now = new Date();
  let sunrise = Date.parse(schedule?.sunriseIso ?? "");
  let sunset = Date.parse(schedule?.sunsetIso ?? "");
  if (!(sunrise < sunset)) {
    sunrise = new Date(now).setHours(6, 0, 0, 0);
    sunset = new Date(now).setHours(18, 0, 0, 0);
  }

  const time = now.getTime();
  const midnight = new Date(now).setHours(24, 0, 0, 0);
  const nextChange = Math.min(midnight, ...[sunrise, sunset].filter((value) => value > time));
  return { dark: time < sunrise || time >= sunset, nextChange };
}

export function ThemeSync({ children, getSolarSchedule, solar = !!getSolarSchedule }: ThemeSyncProps) {
  const fallback = solar ? "auto" : "system";
  const [themeState, setThemeState] = useState<ThemeState>({
    mode: fallback,
    activeTheme: "light",
    hasDarkReader: false,
    solar,
  });

  useEffect(() => {
    const { dataset } = document.documentElement;
    const media = window.matchMedia(darkSchemeQuery);
    const readMode = () => getStoredThemeMode(fallback);
    let mode = readMode();
    let runId = 0;
    let refresh: number | undefined;

    const updateTheme = (theme: Theme | null) => {
      if (theme === null) {
        delete dataset.theme;
      } else {
        dataset.theme = theme;
      }
      dataset.themeMode = mode;
      dataset.themeOwner = theme === null ? "darkreader" : "site";
      setThemeState({
        solar,
        mode,
        activeTheme: theme ?? (media.matches ? "dark" : "light"),
        hasDarkReader: theme === null,
      });
    };

    const applyMode = async (nextMode: ThemeMode) => {
      window.clearTimeout(refresh);
      const currentRun = ++runId;
      mode = !solar && nextMode === "auto" ? "system" : nextMode;

      if (isDarkReaderEnabled()) {
        updateTheme(null);
        return;
      }

      if (mode === "light" || mode === "dark") {
        updateTheme(mode);
        return;
      }

      const deviceTheme = media.matches ? "dark" : "light";
      if (mode === "system") {
        updateTheme(deviceTheme);
        return;
      }

      const currentTheme = dataset.theme;
      const isRefreshingAuto = dataset.themeMode === "auto" && (currentTheme === "light" || currentTheme === "dark");
      updateTheme(isRefreshingAuto ? currentTheme : deviceTheme);

      const { dark, nextChange } = await getSunTheme(getSolarSchedule);
      if (currentRun !== runId || isDarkReaderEnabled()) return;
      updateTheme(dark ? "dark" : "light");
      refresh = window.setTimeout(() => void applyMode("auto"), nextChange - Date.now());
    };

    const onThemeModeChange = (event: Event) => {
      const nextMode = (event as CustomEvent<ThemeMode>).detail;
      void applyMode(isThemeMode(nextMode) ? nextMode : readMode());
    };

    const onStorage = (event: StorageEvent) => {
      if (!isThemeStorageChange(event.key)) {
        return;
      }
      const nextMode = readMode();
      if (nextMode !== mode) {
        void applyMode(nextMode);
      }
    };

    const onSystemThemeChange = () => {
      if (mode === "system" || mode === "auto") {
        void applyMode(mode);
      }
    };

    const observer = new MutationObserver(() => {
      if (isDarkReaderEnabled() !== (dataset.themeOwner === "darkreader")) {
        void applyMode(mode);
      }
    });

    const frame = window.requestAnimationFrame(() => void applyMode(mode));
    window.addEventListener(themeModeChange, onThemeModeChange);
    window.addEventListener("storage", onStorage);
    media.addEventListener("change", onSystemThemeChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-darkreader-mode", "data-darkreader-scheme"],
    });
    if (document.head) {
      observer.observe(document.head, {
        childList: true,
      });
    }

    return () => {
      runId += 1;
      window.clearTimeout(refresh);
      window.cancelAnimationFrame(frame);
      window.removeEventListener(themeModeChange, onThemeModeChange);
      window.removeEventListener("storage", onStorage);
      media.removeEventListener("change", onSystemThemeChange);
      observer.disconnect();
    };
  }, [fallback, getSolarSchedule, solar]);

  return <ThemeContext.Provider value={themeState}>{children}</ThemeContext.Provider>;
}
