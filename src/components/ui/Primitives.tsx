"use client";

import React from "react";
import { useApp } from "@/components/AppProvider";
import { Watermark } from "@/components/brand/Watermark";
import type { LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  badge,
  action,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        {Icon && (
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-gradient text-white shadow-glow">
            <Icon size={20} />
          </div>
        )}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {title}
            </h1>
            {badge}
          </div>
          {subtitle && <p className="ss-muted mt-1 text-sm">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Card({
  children,
  className = "",
  hover = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`ss-card p-5 ${hover ? "ss-card-hover cursor-pointer" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  icon: Icon,
  accent = "blue",
  delta,
}: {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  accent?: "blue" | "green" | "purple" | "amber" | "red" | "cyan";
  delta?: string;
}) {
  const accents: Record<string, string> = {
    blue: "text-brand-blue bg-brand-blue/15",
    green: "text-brand-green bg-brand-green/15",
    purple: "text-brand-purple bg-brand-purple/15",
    amber: "text-warning bg-warning/15",
    red: "text-danger bg-danger/15",
    cyan: "text-brand-cyan bg-brand-cyan/15",
  };
  return (
    <div className="ss-card ss-card-hover p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="ss-muted text-xs font-medium leading-tight">
          {label}
        </span>
        {Icon && (
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${accents[accent]}`}
          >
            <Icon size={16} />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {value}
        </span>
        {delta && (
          <span className="mb-1 text-xs font-semibold text-success">
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}

export function ChartCard({
  title,
  children,
  className = "",
  action,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={`ss-card p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto max-w-7xl animate-fade-in px-4 py-6 sm:px-6 lg:px-8">
      <Watermark className="-z-10" position="right" />
      {children}
    </div>
  );
}

export function ProgressBar({
  value,
  color = "#5B7CFA",
  label,
}: {
  value: number;
  color?: string;
  label?: string;
}) {
  return (
    <div>
      {label && (
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="ss-muted">{label}</span>
          <span className="font-semibold">{value}/100</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function IntegrationBadge({ label }: { label: string }) {
  return (
    <span className="ss-chip" style={{ color: "var(--color-muted)" }}>
      <span className="h-1.5 w-1.5 rounded-full bg-success" />
      {label}
    </span>
  );
}
