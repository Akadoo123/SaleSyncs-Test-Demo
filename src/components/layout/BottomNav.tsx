"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { bottomNav } from "@/data/nav";

export function BottomNav() {
  const { t } = useApp();
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t backdrop-blur-xl lg:hidden"
      style={{
        borderColor: "var(--color-card-border)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      {bottomNav.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition ${
              active ? "text-brand-blue" : "ss-muted"
            }`}
          >
            <Icon size={20} />
            <span className="truncate">{t(`nav.${item.key}`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
