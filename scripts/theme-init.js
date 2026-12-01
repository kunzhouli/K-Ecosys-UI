(() => {
  const { dataset } = document.documentElement;
  const defaultMode = dataset.lkzThemeDefault === "auto" ? "auto" : "system";
  let mode = defaultMode;
  let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  try {
    const stored = localStorage.getItem("theme-mode") ?? (
      dataset.lkzThemeLegacy !== undefined
        ? localStorage.getItem("theme-preference") ?? localStorage.getItem("theme")
        : null
    );
    if (stored === "light" || stored === "dark" || stored === "system" ||
        (stored === "auto" && defaultMode === "auto")) {
      mode = stored;
    }

    if (mode === "auto" && dataset.lkzSolarCache) {
      const solar = JSON.parse(localStorage.getItem(dataset.lkzSolarCache) || "null");
      const now = new Date();
      const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join("-");
      if (solar?.date === today && Number.isFinite(solar.sunriseMs) && Number.isFinite(solar.sunsetMs)) {
        theme = now < solar.sunriseMs || now >= solar.sunsetMs ? "dark" : "light";
      }
    }
  } catch { /* Use the current device preference when storage is unavailable. */ }

  dataset.themeMode = mode;
  if (dataset.lkzDarkReader !== undefined && (
    dataset.darkreaderMode !== undefined ||
    dataset.darkreaderScheme !== undefined ||
    document.querySelector('meta[name="darkreader"], .darkreader')
  )) {
    delete dataset.theme;
    dataset.themeOwner = "darkreader";
    return;
  }

  if (mode === "light" || mode === "dark") theme = mode;
  dataset.theme = theme;
  dataset.themeOwner = "site";
  const themeColor = document.querySelector('meta[name="theme-color"]:not([media])');
  if (themeColor) themeColor.content = theme === "dark" ? "#000000" : "#fafafa";
  const favicon = document.querySelector("[data-lkz-favicon-light][data-lkz-favicon-dark]");
  if (favicon) favicon.href = theme === "dark" ? favicon.dataset.lkzFaviconDark : favicon.dataset.lkzFaviconLight;
})();
