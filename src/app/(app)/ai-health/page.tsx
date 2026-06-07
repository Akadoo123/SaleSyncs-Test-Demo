"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from "recharts";
import { Activity, AlertCircle, TrendingUp, Brain, Sparkles } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import {
  PageHeader,
  PageShell,
  Card,
  ProgressBar,
} from "@/components/ui/Primitives";
import { StatusBadge } from "@/components/ui/Badges";
import { healthBreakdown } from "@/data/mockData";

export default function AiHealthPage() {
  const { t } = useApp();
  const [showDiagnosis, setShowDiagnosis] = useState(false);

  const radarData = healthBreakdown.map((b) => ({
    metric: t(`aiHealth.${b.key}`),
    value: b.value,
  }));

  const reasons = ["reason1", "reason2", "reason3", "reason4"];

  return (
    <PageShell>
      <PageHeader
        title={t("aiHealth.title")}
        subtitle={t("aiHealth.subtitle")}
        icon={Activity}
        badge={<StatusBadge status="dormant" />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Score */}
        <Card className="flex flex-col items-center justify-center text-center">
          <p className="ss-muted text-sm font-semibold">
            {t("partner.healthScore")}
          </p>
          <div className="relative my-4 flex h-40 w-40 items-center justify-center">
            <svg className="h-40 w-40 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-card-border)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#EF4444"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - 28 / 100)}`}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black text-danger">28</span>
              <span className="ss-muted text-xs">/ 100</span>
            </div>
          </div>
          <StatusBadge status="dormant" />
          <button
            onClick={() => setShowDiagnosis(true)}
            className="ss-btn-primary mt-5 w-full"
          >
            <Brain size={16} /> {t("aiHealth.explainBtn")}
          </button>
        </Card>

        {/* Radar */}
        <Card className="lg:col-span-2">
          <h3 className="mb-2 text-sm font-bold">{t("aiHealth.breakdown")}</h3>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData} outerRadius="72%">
              <PolarGrid stroke="var(--color-card-border)" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{ fontSize: 10, fill: "var(--color-muted)" }}
              />
              <Radar
                dataKey="value"
                stroke="#5B7CFA"
                fill="#5B7CFA"
                fillOpacity={0.35}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Risk reasons */}
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center gap-2">
            <AlertCircle size={18} className="text-danger" />
            <h3 className="text-sm font-bold">{t("aiHealth.riskReasons")}</h3>
          </div>
          <ul className="space-y-2">
            {reasons.map((r) => (
              <li
                key={r}
                className="flex items-start gap-2 rounded-xl border border-danger/20 bg-danger/5 p-3 text-sm"
              >
                <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
                {t(`aiHealth.${r}`)}
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-3">
            <h3 className="text-sm font-bold">{t("aiHealth.breakdown")}</h3>
            {healthBreakdown.map((b) => (
              <ProgressBar
                key={b.key}
                value={b.value}
                label={t(`aiHealth.${b.key}`)}
                color={b.value < 40 ? "#EF4444" : b.value < 70 ? "#F59E0B" : "#22C55E"}
              />
            ))}
          </div>
        </Card>

        {/* Opportunity */}
        <Card className="border-brand-green/30">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp size={18} className="text-brand-green" />
            <h3 className="text-sm font-bold">{t("aiHealth.opportunity")}</h3>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-brand-green/30 bg-brand-green/10 p-4">
              <p className="ss-muted text-xs">{t("aiHealth.recoverSets")}</p>
              <p className="mt-1 text-2xl font-black text-brand-green">5 sets</p>
            </div>
            <div className="rounded-xl border border-brand-green/30 bg-brand-green/10 p-4">
              <p className="ss-muted text-xs">{t("aiHealth.estRevenue")}</p>
              <p className="mt-1 text-2xl font-black text-brand-green">
                THB 15,000
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* AI diagnosis card */}
      {showDiagnosis && (
        <Card className="mt-6 animate-fade-in border-brand-purple/40 shadow-glow">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-gradient text-white">
              <Sparkles size={16} />
            </div>
            <h3 className="text-sm font-bold">{t("aiHealth.diagnosisTitle")}</h3>
          </div>
          <p className="text-sm leading-relaxed">{t("aiHealth.diagnosis")}</p>
        </Card>
      )}
    </PageShell>
  );
}
