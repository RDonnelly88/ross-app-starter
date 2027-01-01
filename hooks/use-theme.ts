import { useSyncExternalStore } from "react";

import { PREFERENCES, type Theme } from "@/lib/preferences";

const DARK = "(prefers-color-scheme: dark)";
const { attribute } = PREFERENCES.theme;

const watch = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [attribute] });
  const query = window.matchMedia(DARK);
  query.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    query.removeEventListener("change", onChange);
  };
};

/** The theme in force: their own choice if they made one, or else their phone's. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    watch,
    () => {
      const chosen = document.documentElement.getAttribute(attribute);
      if (chosen === "light" || chosen === "dark") return chosen;
      return window.matchMedia(DARK).matches ? "dark" : "light";
    },
    () => "light",
  );
}
