"use client";

import React, { useState } from "react";
import { Search, Star, Play, ArrowRight, Loader2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card, IntegrationBadge } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { leads } from "@/data/mockData";

export default function LeadScraperPage() {
  const { t, toast } = useApp();
  const [scanning, setScanning] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const run = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setRevealed(true);
      toast(t("leads.scraped"));
    }, 1200);
  };

  const convert = () => toast(t("leads.converted"));

  return (
    <PageShell>
      <PageHeader
        title={t("leads.title")}
        subtitle={t("leads.subtitle")}
        icon={Search}
        badge={<ModuleBadge isCore={false} />}
        action={
          <button onClick={run} className="ss-btn-primary" disabled={scanning}>
            {scanning ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
            {t("leads.runScraper")}
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <IntegrationBadge label="Public Web Scraper" />
        <IntegrationBadge label="Google Maps" />
      </div>

      {/* Filters */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: t("partner.province"), opts: ["All", "Bangkok", "Chiang Mai", "Rayong"] },
          { label: t("leads.category"), opts: ["All", "Car care", "Service center", "Dealer"] },
          { label: t("leads.leadScore"), opts: ["All", "80+", "70-80", "<70"] },
        ].map((f) => (
          <div key={f.label}>
            <label className="ss-label">{f.label}</label>
            <select className="ss-input">
              {f.opts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <Card className={revealed ? "" : "opacity-60"}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="ss-muted text-left text-xs">
                <th className="py-2">{t("leads.leadName")}</th>
                <th className="py-2">{t("leads.location")}</th>
                <th className="py-2">{t("leads.category")}</th>
                <th className="py-2">{t("common.rating")}</th>
                <th className="py-2">{t("leads.estPotential")}</th>
                <th className="py-2">{t("leads.leadScore")}</th>
                <th className="py-2">{t("common.status")}</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-t" style={{ borderColor: "var(--color-card-border)" }}>
                  <td className="py-3 font-semibold">{l.name}</td>
                  <td className="py-3">{l.location}</td>
                  <td className="py-3">{l.category}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1">
                      <Star size={12} className="fill-warning text-warning" /> {l.rating}
                    </span>
                  </td>
                  <td className="py-3">{l.potential}</td>
                  <td className="py-3">
                    <span className="font-bold text-brand-green">{l.score}</span>
                  </td>
                  <td className="py-3">
                    <span className="ss-chip text-brand-blue">{t(`leads.${l.status}`)}</span>
                  </td>
                  <td className="py-3">
                    <button onClick={convert} className="ss-btn-secondary !px-2 !py-1 !text-xs">
                      {t("leads.convert")} <ArrowRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {revealed && (
          <div className="mt-4 rounded-xl border border-brand-green/30 bg-brand-green/10 p-3 text-sm">
            <span className="font-bold text-brand-green">{t("leads.scraped")}</span>
            <span className="ss-muted"> · {t("leads.nextStep")}: Premium Auto Spa Rama 9 (score 88)</span>
          </div>
        )}
      </Card>
    </PageShell>
  );
}
