"use client";

import React from "react";
import { Menu, PlayCircle, ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useApp } from "@/components/AppProvider";
import { LanguageToggle, ThemeToggle } from "./Toggles";
import { partners } from "@/data/mockData";

export function TopNav({ onMenu }: { onMenu: () => void }) {
  const { t, startWalkthrough } = useApp();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        borderColor: "var(--color-card-border)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenu}
            className="rounded-lg p-2 transition hover:bg-black/5 dark:hover:bg-white/10 lg:hidden"
            aria-label="Menu"
          >
            <Menu size={20} />
          </button>
          <Logo size={32} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Partner selector */}
          <div
            className="hidden items-center gap-2 rounded-xl border px-3 py-1.5 text-sm md:flex"
            style={{ borderColor: "var(--color-card-border)" }}
          >
            <span className="ss-muted text-xs">{t("common.selectPartner")}:</span>
            <span className="max-w-[140px] truncate font-semibold">
              {partners[0].name}
            </span>
            <ChevronDown size={14} className="ss-muted" />
          </div>

          {/* Demo mode badge */}
          <span className="hidden items-center gap-1.5 rounded-full border border-brand-green/40 bg-brand-green/15 px-3 py-1 text-xs font-bold text-brand-green sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-brand-green" />
            {t("common.demoMode")}
          </span>

          <LanguageToggle />
          <ThemeToggle />

          <button
            onClick={startWalkthrough}
            className="ss-btn-primary hidden sm:inline-flex"
          >
            <PlayCircle size={16} />
            <span className="hidden lg:inline">{t("common.startDemo")}</span>
          </button>
          <button
            onClick={startWalkthrough}
            className="ss-btn-primary px-2.5 sm:hidden"
            aria-label={t("common.startDemo")}
          >
            <PlayCircle size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
