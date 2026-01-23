"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="h-10 w-10 rounded-full border border-slate-200/60 bg-white/70 dark:border-white/10 dark:bg-white/5"
        aria-label="Toggle theme"
        type="button"
      />
    );
  }

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/60 bg-white/70 text-slate-700 backdrop-blur transition hover:scale-105 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="text-lg transition group-hover:rotate-12">
        {isDark ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
