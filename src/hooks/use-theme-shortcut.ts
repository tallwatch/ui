"use client";

import { useEffect } from "react";

export const THEME_SHORTCUT = "D";

export function useThemeShortcut(setTheme: (theme: "light" | "dark") => void) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key.toUpperCase() !== THEME_SHORTCUT ||
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      const target = event.composedPath()[0];
      if (
        (target instanceof HTMLElement && target.isContentEditable) ||
        (target instanceof Element &&
          target.closest('input, textarea, select, [role="textbox"]'))
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark");
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setTheme]);
}
