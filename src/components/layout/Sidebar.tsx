"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { mainNav, addonNav } from "@/data/nav";
import { Logo } from "@/components/brand/Logo";

function NavLink({
  href,
  icon: Icon,
  label,
  active,
  onClick,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
        active
          ? "bg-primary-gradient text-white shadow-glow"
          : "ss-muted hover:bg-black/5 hover:text-current dark:hover:bg-white/5"
      }`}
    >
      <Icon size={18} />
      <span className="truncate">{label}</span>
    </Link>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useApp();
  const pathname = usePathname();

  return (
    <nav className="flex h-full flex-col gap-1 overflow-y-auto px-3 py-4">
      <p className="ss-muted px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest">
        {t("nav.sectionMain")}
      </p>
      {mainNav.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          icon={item.icon}
          label={t(`nav.${item.key}`)}
          active={pathname === item.href}
          onClick={onNavigate}
        />
      ))}

      <p className="ss-muted px-3 pb-1 pt-4 text-[10px] font-bold uppercase tracking-widest">
        {t("nav.sectionAddons")}
      </p>
      {addonNav.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          icon={item.icon}
          label={t(`nav.${item.key}`)}
          active={pathname === item.href}
          onClick={onNavigate}
        />
      ))}

      <div className="ss-card mt-4 p-3 text-center text-xs">
        <p className="ss-muted">{t("common.poweredBy")}</p>
      </div>
    </nav>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Desktop */}
      <aside
        className="hidden w-64 shrink-0 border-r lg:block"
        style={{ borderColor: "var(--color-card-border)" }}
      >
        <div className="sticky top-16 h-[calc(100vh-4rem)]">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={onClose}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-72 border-r transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            borderColor: "var(--color-card-border)",
            backgroundColor: "var(--color-bg)",
          }}
        >
          <div
            className="flex h-16 items-center justify-between border-b px-4"
            style={{ borderColor: "var(--color-card-border)" }}
          >
            <Logo size={30} />
            <button onClick={onClose} className="ss-muted p-2" aria-label="Close">
              <X size={20} />
            </button>
          </div>
          <SidebarContent onNavigate={onClose} />
        </aside>
      </div>
    </>
  );
}
