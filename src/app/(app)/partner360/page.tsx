"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  UserCircle,
  Database,
  Upload,
  LineChart as LineIcon,
  Lightbulb,
  Save,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card, ChartCard } from "@/components/ui/Primitives";
import { StatusBadge } from "@/components/ui/Badges";
import { SelectField, TextAreaField } from "@/components/forms/FormField";
import { MockSyncButton } from "@/components/ui/MockSyncButton";
import {
  IntegrationBadge,
} from "@/components/ui/Primitives";
import { partners, reorderTrend, erpOrders } from "@/data/mockData";

const partner = partners[0]; // Center B

const axisStyle = { fontSize: 11, fill: "var(--color-muted)" };

export default function Partner360Page() {
  const { t, toast } = useApp();

  const [form, setForm] = useState({
    decisionMaker: "",
    dmInfluence: "",
    politicalMap: "",
    relationship: "",
    motivation: "",
    painPoint: "",
    competitorPressure: "",
    note: "",
  });
  const [saved, setSaved] = useState<string | null>(null);

  const set = (k: keyof typeof form) => (v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const opt = (vals: string[]) => vals.map((v) => ({ value: v, label: v }));

  const save = () => {
    toast(t("partner.insightSaved"));
    const summary =
      form.note ||
      [form.relationship, form.motivation, form.painPoint]
        .filter(Boolean)
        .join(" · ") ||
      "Insight recorded";
    setSaved(summary);
  };

  return (
    <PageShell>
      <PageHeader
        title={t("partner.title")}
        subtitle={partner.name}
        icon={UserCircle}
        badge={<StatusBadge status={partner.status} />}
      />

      {/* Overview */}
      <Card className="mb-6">
        <h3 className="mb-4 text-sm font-bold">{t("partner.overview")}</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <Field label={t("partner.partnerName")} value={partner.name} />
          <Field label={t("partner.partnerType")} value="Car care / service center" />
          <Field label={t("partner.province")} value={partner.province} />
          <Field label={t("partner.machineInstalled")} value="6 months ago" />
          <Field label={t("scenario.lastReorder")} value={`${partner.lastReorderDays} ${t("partner.days")}`} />
          <Field label={t("partner.healthScore")} value={`${partner.healthScore} / 100`} highlight="red" />
          <Field label={t("partner.monthlyOpportunity")} value={`THB ${partner.opportunity.toLocaleString()}`} highlight="green" />
          <div>
            <p className="ss-muted text-xs">{t("common.status")}</p>
            <div className="mt-1.5"><StatusBadge status={partner.status} /></div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1.1 Qualitative */}
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Lightbulb size={18} className="text-brand-green" />
            <h3 className="text-sm font-bold">{t("partner.qualTitle")}</h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField label={t("partner.decisionMaker")} value={form.decisionMaker} onChange={set("decisionMaker")} options={opt(["Owner", "Service Manager", "Frontline SA", "Technician", "Purchasing", "Unknown"])} />
            <SelectField label={t("partner.dmInfluence")} value={form.dmInfluence} onChange={set("dmInfluence")} options={opt(["High", "Medium", "Low", "Blocker", "Champion"])} />
            <SelectField label={t("partner.politicalMap")} value={form.politicalMap} onChange={set("politicalMap")} options={opt(["Owner-led", "Manager-led", "Frontline-led", "Purchasing-led", "Unknown"])} />
            <SelectField label={t("partner.relationship")} value={form.relationship} onChange={set("relationship")} options={opt(["Strong", "Normal", "Weak", "At risk", "New contact needed"])} />
            <SelectField label={t("partner.motivation")} value={form.motivation} onChange={set("motivation")} options={opt(["Highly motivated", "Needs incentive", "Needs training", "Not interested", "Unknown"])} />
            <SelectField label={t("partner.painPoint")} value={form.painPoint} onChange={set("painPoint")} options={opt(["Low customer demand", "Staff not selling", "Price objection", "Competitor promotion", "Machine not used", "No campaign material", "Other"])} />
            <SelectField label={t("partner.competitorPressure")} value={form.competitorPressure} onChange={set("competitorPressure")} options={opt(["None", "Low", "Medium", "High"])} />
          </div>
          <div className="mt-4">
            <TextAreaField label={t("partner.freeNote")} value={form.note} onChange={set("note")} placeholder={t("common.addNote")} />
          </div>
          <button onClick={save} className="ss-btn-primary mt-4 w-full">
            <Save size={16} /> {t("partner.saveInsight")}
          </button>

          <div className="mt-4 rounded-xl border border-brand-green/30 bg-brand-green/10 p-3">
            <p className="text-xs font-bold text-brand-green">
              {t("partner.latestInsight")}
            </p>
            <p className="mt-1 text-sm">
              {saved || <span className="ss-muted">{t("partner.noInsight")}</span>}
            </p>
          </div>
        </Card>

        {/* 1.2 Quantitative */}
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Database size={18} className="text-brand-blue" />
            <h3 className="text-sm font-bold">{t("partner.quantTitle")}</h3>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <IntegrationBadge label="ERP" />
            <IntegrationBadge label="POS" />
            <IntegrationBadge label="Google Analytics" />
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3">
            <Field label={t("partner.avgCycle")} value={`32 ${t("partner.days")}`} />
            <Field label={t("partner.totalYtd")} value="THB 63,000" />
            <Field label={t("partner.paymentStatus")} value={t("partner.paid")} highlight="green" />
            <Field label={t("partner.serviceTrafficEst")} value={t("common.high")} />
            <Field label={t("partner.campaignTraffic")} value={t("common.none")} />
            <Field label={t("partner.posCount")} value="412 / mo" />
          </div>

          <ChartCard title={t("partner.reorderTrend")} className="!p-0 !border-0 !bg-transparent !backdrop-blur-none">
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={reorderTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-card-border)" />
                <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
                <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
                <Tooltip
                  content={({ active, payload, label }: any) =>
                    active && payload?.length ? (
                      <div className="ss-card px-3 py-2 text-xs">
                        <p className="font-bold">{label}</p>
                        <p>{payload[0].value} sets</p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="sets" fill="#5B7CFA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* ERP order table */}
          <div className="mt-4 overflow-x-auto">
            <p className="ss-label">{t("partner.erpHistory")}</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="ss-muted text-left text-xs">
                  <th className="py-1.5">{t("common.date")}</th>
                  <th className="py-1.5">Sets</th>
                  <th className="py-1.5">Amount</th>
                  <th className="py-1.5">{t("common.status")}</th>
                </tr>
              </thead>
              <tbody>
                {erpOrders.map((o, i) => (
                  <tr key={i} className="border-t" style={{ borderColor: "var(--color-card-border)" }}>
                    <td className="py-1.5">{o.date}</td>
                    <td className="py-1.5">{o.sets}</td>
                    <td className="py-1.5">THB {o.amount.toLocaleString()}</td>
                    <td className="py-1.5 text-success">{t("partner.paid")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <MockSyncButton label={t("partner.mockSyncErp")} icon={Database} />
            <MockSyncButton label={t("partner.mockImportCsv")} icon={Upload} />
            <MockSyncButton label={t("partner.mockConnectGa")} icon={LineIcon} />
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

function Field({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: "green" | "red";
}) {
  return (
    <div>
      <p className="ss-muted text-xs">{label}</p>
      <p
        className={`mt-1 text-sm font-bold ${
          highlight === "green" ? "text-brand-green" : highlight === "red" ? "text-danger" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
