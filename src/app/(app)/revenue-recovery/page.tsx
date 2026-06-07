"use client";

import React from "react";
import {
  TrendingUp,
  ArrowRight,
  Sparkles,
  Calendar,
  DollarSign,
  Megaphone,
  Gift,
  ShoppingBag,
  Plus,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { StatusBadge } from "@/components/ui/Badges";

export default function RevenueRecoveryPage() {
  const { t } = useApp();

  const rows = [
    { icon: Calendar, label: t("revenue.lastReorder"), before: t("revenue.reorderBefore"), after: t("revenue.reorderAfter") },
    { icon: DollarSign, label: t("revenue.monthlyRevenue"), before: t("revenue.revBefore"), after: t("revenue.revAfter"), highlight: true },
    { icon: Megaphone, label: t("revenue.campaign"), before: t("revenue.campBefore"), after: t("revenue.campAfter") },
    { icon: Gift, label: t("revenue.frontlineIncentive"), before: t("revenue.notActive"), after: t("revenue.active") },
    { icon: ShoppingBag, label: t("revenue.b2cRedemptions"), before: "0", after: "42" },
    { icon: Plus, label: t("revenue.upsell"), before: "—", after: t("revenue.upsellAfter") },
  ];

  return (
    <PageShell>
      <PageHeader
        title={t("revenue.title")}
        subtitle={t("revenue.subtitle")}
        icon={TrendingUp}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Before */}
        <Card className="border-danger/30">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-danger">{t("revenue.before")}</h3>
            <StatusBadge status="dormant" />
          </div>
          <div className="space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-2 border-b pb-2 text-sm last:border-0" style={{ borderColor: "var(--color-card-border)" }}>
                <span className="ss-muted flex items-center gap-2">
                  <r.icon size={14} /> {r.label}
                </span>
                <span className="font-semibold">{r.before}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* After */}
        <Card className="border-success/40 shadow-glow-green">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-success">{t("revenue.after")}</h3>
            <StatusBadge status="reactivated" />
          </div>
          <div className="space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-2 border-b pb-2 text-sm last:border-0" style={{ borderColor: "var(--color-card-border)" }}>
                <span className="ss-muted flex items-center gap-2">
                  <r.icon size={14} /> {r.label}
                </span>
                <span className={`font-bold ${r.highlight ? "text-success" : ""}`}>
                  {r.after}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Big arrow / result */}
      <div className="mt-6 flex items-center justify-center gap-4 text-center">
        <div className="ss-card flex items-center gap-2 px-4 py-2 text-sm font-bold text-danger">
          THB 0
        </div>
        <ArrowRight size={28} className="text-brand-blue" />
        <div className="ss-card flex items-center gap-2 bg-primary-gradient px-4 py-2 text-sm font-bold text-white">
          THB 15,000 / mo
        </div>
      </div>

      {/* Success message */}
      <Card className="mt-6 overflow-hidden border-none !p-0">
        <div className="flex flex-col items-center gap-3 bg-primary-gradient px-6 py-10 text-center text-white">
          <Sparkles size={36} />
          <h2 className="text-2xl font-black sm:text-3xl">
            {t("revenue.successMsg")}
          </h2>
          <p className="text-sm text-white/90">{t("common.poweredBy")}</p>
        </div>
      </Card>
    </PageShell>
  );
}
