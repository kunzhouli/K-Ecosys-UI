export const themeModeChange = "theme-mode-change";
export const deviceModes = ["light", "dark", "system"] as const;
export const themeModes = ["light", "dark", "auto", "system"] as const;
export const defaultThemeMode = "auto";
export const darkSchemeQuery = "(prefers-color-scheme: dark)";

export type ThemeMode = (typeof themeModes)[number];
export type Theme = "light" | "dark";

const themeStorageKeys = ["theme-mode", "theme-preference", "theme"] as const;

export function isThemeMode(value: unknown): value is ThemeMode {
  return themeModes.some((mode) => mode === value);
}

export function getStoredThemeMode(fallback: ThemeMode = defaultThemeMode): ThemeMode {
  try {
    const [currentKey, preferenceKey, legacyKey] = themeStorageKeys;
    const stored =
      window.localStorage.getItem(currentKey) ??
      window.localStorage.getItem(preferenceKey) ??
      window.localStorage.getItem(legacyKey);
    return isThemeMode(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function isThemeStorageChange(key: string | null) {
  return key === null || themeStorageKeys.some((themeKey) => themeKey === key);
}

export function setThemeMode(mode: ThemeMode) {
  try {
    const [currentKey, preferenceKey, legacyKey] = themeStorageKeys;
    window.localStorage.setItem(currentKey, mode);
    window.localStorage.setItem(preferenceKey, mode);
    window.localStorage.removeItem(legacyKey);
  } catch {
    // The current page can still switch themes if storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent<ThemeMode>(themeModeChange, { detail: mode }));
}
