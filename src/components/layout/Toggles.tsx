"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useApp();
  return (
    <div
      className="inline-flex items-center rounded-xl border p-0.5 text-xs font-bold"
      style={{ borderColor: "var(--color-card-border)" }}
    >
      <button
        onClick={() => setLang("en")}
        className={`rounded-lg px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-primary-gradient text-white"
            : "ss-muted hover:text-current"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("th")}
        className={`rounded-lg px-2.5 py-1 transition ${
          lang === "th"
            ? "bg-primary-gradient text-white"
            : "ss-muted hover:text-current"
        }`}
      >
        TH
      </button>
    </div>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      onClick={toggleTheme}
      className="flex h-9 w-9 items-center justify-center rounded-xl border transition hover:bg-black/5 dark:hover:bg-white/10"
      style={{ borderColor: "var(--color-card-border)" }}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun size={18} className="text-warning" />
      ) : (
        <Moon size={18} className="text-brand-purple" />
      )}
    </button>
  );
}
