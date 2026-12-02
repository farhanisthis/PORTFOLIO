export const themeStorageKey = "kashish-portfolio-theme";
export type Theme = "dark" | "light";

// Restore the saved palette before the first paint, including on static pages.
export const themeInitialization = `try {
  if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}`;
