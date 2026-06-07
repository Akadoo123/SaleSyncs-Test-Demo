"use client";

import React from "react";
import { useApp } from "@/components/AppProvider";
import type { PartnerStatus } from "@/data/mockData";

const statusStyles: Record<PartnerStatus | "reactivated", string> = {
  healthy: "bg-success/15 text-success border-success/30",
  watch: "bg-warning/15 text-warning border-warning/30",
  dormant: "bg-danger/15 text-danger border-danger/30",
  growth: "bg-brand-blue/15 text-brand-blue border-brand-blue/30",
  reactivated: "bg-success/15 text-success border-success/30",
};

export function StatusBadge({
  status,
}: {
  status: PartnerStatus | "reactivated";
}) {
  const { t } = useApp();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {t(`status.${status}`)}
    </span>
  );
}

export function ModuleBadge({ isCore }: { isCore: boolean }) {
  const { t } = useApp();
  if (isCore) {
    return (
      <span className="inline-flex items-center rounded-full border border-brand-green/40 bg-brand-green/15 px-2.5 py-0.5 text-xs font-semibold text-brand-green">
        {t("common.core")}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-brand-purple/60 bg-brand-purple/10 px-2.5 py-0.5 text-xs font-semibold text-brand-purple">
      {t("common.addon")}
    </span>
  );
}

export function SeverityBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    high: "bg-danger/15 text-danger border-danger/30",
    medium: "bg-warning/15 text-warning border-warning/30",
    low: "bg-brand-blue/15 text-brand-blue border-brand-blue/30",
  };
  const { t } = useApp();
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        map[level] || map.low
      }`}
    >
      {t(`common.${level}`)}
    </span>
  );
}
