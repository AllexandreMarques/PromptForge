"use client";

import { useEffect } from "react";
import { usePromptStore } from "@/store/usePromptStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = usePromptStore((s) => s.theme);
  const accentColor = usePromptStore((s) => s.accentColor);

  useEffect(() => {
    const root = document.documentElement;
    // Remove both standard classes just in case
    root.classList.remove("light", "dark");
    root.removeAttribute("data-theme");
    
    // Apply accent color
    root.setAttribute("data-accent", accentColor);

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
      root.classList.add(systemTheme);
      root.setAttribute("data-theme", systemTheme);
    } else {
      root.classList.add(theme);
      root.setAttribute("data-theme", theme);
    }
  }, [theme, accentColor]);

  // Listen for system theme changes if theme is 'system'
  useEffect(() => {
    if (theme !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleChange = () => {
      const systemTheme = mediaQuery.matches ? "light" : "dark";
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(systemTheme);
      root.setAttribute("data-theme", systemTheme);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  return <>{children}</>;
}
