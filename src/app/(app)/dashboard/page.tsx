"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Eye,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  ShoppingBag,
  ShieldAlert,
  PlayCircle,
  ChevronRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
} from "recharts";
import { useApp } from "@/components/AppProvider";
import {
  PageHeader,
  KpiCard,
  ChartCard,
  PageShell,
} from "@/components/ui/Primitives";
import { StatusBadge } from "@/components/ui/Badges";
import {
  dashboardKpis,
  revenueTrend,
  healthDistribution,
  reorderGapTrend,
  topOpportunity,
  partners,
} from "@/data/mockData";
import type { PartnerStatus } from "@/data/mockData";

const axisStyle = { fontSize: 11, fill: "var(--color-muted)" };

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="ss-card px-3 py-2 text-xs shadow-glow">
      <p className="font-bold">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || p.fill }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { t, startWalkthrough } = useApp();
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");

  const filters: { key: string; label: string }[] = [
    { key: "all", label: t("common.all") },
    { key: "healthy", label: t("status.healthy") },
    { key: "watch", label: t("status.watch") },
    { key: "dormant", label: t("status.dormant") },
    { key: "highOpp", label: t("dashboard.filterHighOpp") },
  ];

  const filtered = partners.filter((p) => {
    if (filter === "all") return true;
    if (filter === "highOpp") return p.opportunity >= 10000;
    return p.status === filter;
  });

  return (
    <PageShell>
      <PageHeader
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
        icon={Building2}
        action={
          <button onClick={startWalkthrough} className="ss-btn-primary">
            <PlayCircle size={16} /> {t("dashboard.startWalkthrough")}
          </button>
        }
      />

      {/* KPIs */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <KpiCard label={t("dashboard.partnerCenters")} value={dashboardKpis.partnerCenters} icon={Building2} accent="blue" />
        <KpiCard label={t("dashboard.activeCenters")} value={dashboardKpis.activeCenters} icon={CheckCircle2} accent="green" />
        <KpiCard label={t("dashboard.watchAtRisk")} value={dashboardKpis.watchAtRisk} icon={Eye} accent="amber" />
        <KpiCard label={t("dashboard.dormantRisk")} value={dashboardKpis.dormantRisk} icon={AlertTriangle} accent="red" />
        <KpiCard label={t("dashboard.recoveryOpportunity")} value={dashboardKpis.recoveryOpportunity} icon={TrendingUp} accent="green" />
        <KpiCard label={t("dashboard.campaignUplift")} value={dashboardKpis.campaignUplift} icon={Sparkles} accent="purple" delta="" />
        <KpiCard label={t("dashboard.b2cRedemptions")} value={dashboardKpis.b2cRedemptions.toLocaleString()} icon={ShoppingBag} accent="cyan" />
        <KpiCard label={t("dashboard.fraudAlerts")} value={dashboardKpis.fraudAlerts} icon={ShieldAlert} accent="red" />
      </div>

      {/* Charts */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title={t("dashboard.revenueTrend")} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueTrend}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B7CFA" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#5B7CFA" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rec" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9AD67A" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#9AD67A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-card-border)" />
              <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue (M)" stroke="#5B7CFA" strokeWidth={2} fill="url(#rev)" />
              <Area type="monotone" dataKey="recovered" name="Recovered (M)" stroke="#9AD67A" strokeWidth={2} fill="url(#rec)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t("dashboard.healthDistribution")}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={healthDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {healthDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex justify-center gap-4">
            {healthDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                <span className="ss-muted">{t(`status.${d.name}`)}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title={t("dashboard.reorderGap")}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={reorderGapTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-card-border)" />
              <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="gap" name="Gap (days)" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t("dashboard.topOpportunity")} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topOpportunity} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-card-border)" horizontal={false} />
              <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="value" name="THB/month" fill="#8B5CF6" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Partner list with filters */}
      <ChartCard
        title={t("dashboard.clickHint")}
        action={
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  filter === f.key
                    ? "bg-primary-gradient border-transparent text-white"
                    : "ss-muted"
                }`}
                style={
                  filter === f.key ? {} : { borderColor: "var(--color-card-border)" }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="space-y-2">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => router.push("/partner360")}
              className="flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition hover:bg-black/5 dark:hover:bg-white/5"
              style={{ borderColor: "var(--color-card-border)" }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/15 text-sm font-bold text-brand-blue">
                  {p.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{p.name}</p>
                  <p className="ss-muted truncate text-xs">
                    {p.province} · {t("partner.healthScore")} {p.healthScore}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden text-sm font-bold text-brand-green sm:inline">
                  THB {p.opportunity.toLocaleString()}
                </span>
                <StatusBadge status={p.status as PartnerStatus} />
                <ChevronRight size={16} className="ss-muted" />
              </div>
            </button>
          ))}
        </div>
      </ChartCard>
    </PageShell>
  );
}
