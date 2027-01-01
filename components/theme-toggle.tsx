"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";
import { choose } from "@/lib/preferences";

export function ThemeToggle() {
  const next = useTheme() === "dark" ? "light" : "dark";
  const Icon = next === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={() => choose("theme", next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-soft"
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
