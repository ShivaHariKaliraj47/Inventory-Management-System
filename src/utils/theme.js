const STORAGE_KEY = "color-scheme";
const MEDIA_QUERY = "(prefers-color-scheme: dark)";

export function getStoredColorScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

export function getSystemPrefersDark() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(MEDIA_QUERY).matches;
}

export function getEffectiveTheme() {
  const stored = getStoredColorScheme();
  if (stored) return stored;
  return getSystemPrefersDark() ? "dark" : "light";
}

export function applyColorSchemeMeta(content) {
  if (typeof document === "undefined") return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", content);
  }
}

export function toggleDarkModePreference() {
  const current = getEffectiveTheme();
  const target = current === "dark" ? "light" : "dark";
  const systemScheme = getSystemPrefersDark() ? "dark" : "light";

  try {
    if (target === systemScheme) {
      localStorage.removeItem(STORAGE_KEY);
      applyColorSchemeMeta("light dark");
    } else {
      localStorage.setItem(STORAGE_KEY, target);
      applyColorSchemeMeta(target);
    }
  } catch {
    applyColorSchemeMeta(target);
  }

  return target === "dark";
}

export function resetColorSchemeToSystem() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
  applyColorSchemeMeta("light dark");
  return getSystemPrefersDark();
}
