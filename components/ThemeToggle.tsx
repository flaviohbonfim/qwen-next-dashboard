"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/app/providers";

export default function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <button
        className="flex items-center gap-2 px-2 py-1.5 md:px-4 md:py-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        aria-label="Alternar tema"
      >
        <div className="w-4 h-4 bg-slate-300 dark:bg-slate-600 rounded-full animate-pulse" />
        <span className="hidden sm:inline w-12 h-4 bg-slate-300 dark:bg-slate-600 rounded animate-pulse" />
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="flex items-center gap-2 px-2 py-1.5 md:px-4 md:py-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
      aria-label="Alternar tema"
    >
      {theme === "light" ? (
        <Moon className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-300" />
      ) : (
        <Sun className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-300" />
      )}
      <span className="hidden sm:inline">
        {theme === "light" ? "Escuro" : "Claro"}
      </span>
    </button>
  );
}
