"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { themeStorageKey, type Theme } from "@/lib/theme";

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(currentTheme());

    function sync(event: StorageEvent) {
      if (event.key !== themeStorageKey && event.key !== null) return;
      const selected = event.newValue === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = selected;
      setTheme(selected);
    }

    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const action = `Switch to ${nextTheme} mode`;

  function toggleTheme() {
    const selected = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = selected;
    setTheme(selected);
    try {
      localStorage.setItem(themeStorageKey, selected);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }

  return (
    <button type="button" className="button theme-toggle" aria-label={action} title={action} onClick={toggleTheme}>
      {nextTheme === "light" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span>{nextTheme === "light" ? "Light" : "Dark"}</span>
    </button>
  );
}
