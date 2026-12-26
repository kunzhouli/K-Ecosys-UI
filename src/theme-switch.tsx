"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { SegmentGroup } from "./segment-group.js";
import { darkSchemeQuery, deviceModes, setThemeMode, themeModeChange, themeModes, type ThemeMode } from "./theme.js";
import { useThemeContext } from "./theme-sync.js";

export { themeModeChange, type ThemeMode };
type Language = "zh" | "en";

const labels = {
  zh: { theme: "主题", light: "亮色", dark: "暗色", auto: "自动", system: "跟随设备" },
  en: { theme: "Theme", light: "Light", dark: "Dark", auto: "Auto", system: "System" },
};
const icons = { light: Sun, dark: Moon, system: Monitor };

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme-mode", "data-lang"] });
  return () => {
    observer.disconnect();
  };
}

function currentMode() {
  return document.documentElement.dataset.themeMode;
}

function currentLanguage(): Language {
  return document.documentElement.dataset.lang === "en" ? "en" : "zh";
}

function setDeviceMode(mode: ThemeMode, media: MediaQueryList) {
  const hour = new Date().getHours();
  const theme = mode === "auto"
    ? (hour < 6 || hour >= 18 ? "dark" : "light")
    : mode === "system" ? (media.matches ? "dark" : "light") : mode;
  const { dataset } = document.documentElement;
  dataset.themeMode = mode;
  dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]:not([media])');
  if (meta) meta.content = theme === "dark" ? "#000000" : "#fafafa";
}

interface ThemeSwitchProps {
  language?: Language;
  mode?: ThemeMode;
  onChange?: (mode: ThemeMode) => void;
  solar?: boolean;
  managed?: boolean;
  className?: string;
  compact?: boolean;
}

export function ThemeSwitch(props: ThemeSwitchProps) {
  const context = useThemeContext();
  if (context && props.mode === undefined && !props.managed) {
    return (
      <SwitchControl
        {...props}
        solar={context.solar}
        mode={context.mode}
        onChange={props.onChange ?? setThemeMode}
      />
    );
  }
  return <SwitchControl {...props} />;
}

function SwitchControl({ language, mode, onChange, solar = false, managed = false, compact, className }: ThemeSwitchProps) {
  const fallback = solar ? "auto" : "system";
  const modes: readonly ThemeMode[] = solar ? themeModes : deviceModes;
  const documentMode = useSyncExternalStore(subscribe, currentMode, () => fallback);
  const documentLanguage = useSyncExternalStore(subscribe, currentLanguage, (): Language => "zh");
  const selected = mode ?? modes.find((item) => item === documentMode) ?? fallback;
  const copy = labels[language ?? documentLanguage];

  useEffect(() => {
    if (managed || mode !== undefined) return;
    const media = window.matchMedia(darkSchemeQuery);
    const onDeviceChange = () => {
      if (currentMode() === "system") setDeviceMode("system", media);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== "theme-mode") return;
      const stored = event.newValue;
      setDeviceMode(modes.find((item) => item === stored) ?? fallback, media);
    };
    media.addEventListener("change", onDeviceChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onDeviceChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [fallback, managed, mode, modes]);

  function select(next: ThemeMode) {
    if (onChange) {
      onChange(next);
    } else if (managed) {
      window.dispatchEvent(new CustomEvent(themeModeChange, { detail: next }));
    } else {
      try {
        localStorage.setItem("theme-mode", next);
      } catch { /* The active page can still switch themes. */ }
      setDeviceMode(next, window.matchMedia(darkSchemeQuery));
    }
  }

  return (
    <SegmentGroup
      label={copy.theme}
      count={modes.length}
      selectedIndex={modes.indexOf(selected)}
      className={[compact && "lkz-theme-compact", className].filter(Boolean).join(" ")}
    >
      {modes.map((item) => {
        const Icon = item === "auto" ? null : icons[item];
        return (
          <button key={item} type="button" className="lkz-segment-choice" aria-pressed={selected === item} onClick={() => select(item)}>
            {Icon ? <Icon size={13} strokeWidth={1.8} aria-hidden="true" /> : <span className="lkz-segment-auto" aria-hidden="true">A</span>}
            <span>{copy[item]}</span>
          </button>
        );
      })}
    </SegmentGroup>
  );
}
