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
import { Wrench, AlertTriangle, Ticket, Activity, GraduationCap, Save, Camera } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { SelectField } from "@/components/forms/FormField";
import { equipmentWeekly } from "@/data/mockData";

const axisStyle = { fontSize: 11, fill: "var(--color-muted)" };

export default function EquipmentPage() {
  const { t, toast } = useApp();
  const [condition, setCondition] = useState("");
  const [stock, setStock] = useState("");
  const [confidence, setConfidence] = useState("");

  const opt = [
    { value: "good", label: t("equipment.good") },
    { value: "ok", label: t("equipment.ok") },
    { value: "needsAttention", label: t("equipment.needsAttention") },
  ];

  return (
    <PageShell>
      <PageHeader
        title={t("equipment.title")}
        subtitle={t("equipment.subtitle")}
        icon={Wrench}
        badge={<ModuleBadge isCore={false} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Machine profile */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">AIR4-M-1028</h3>
          <div className="space-y-3 text-sm">
            <Row label={t("equipment.serialNo")} value="AIR4-M-1028" />
            <Row label={t("equipment.installedAt")} value="Center B" />
            <Row label={t("equipment.installedAgo")} value="6 months ago" />
            <Row label={t("equipment.lastUsage")} value="18 days ago" />
            <div className="flex items-center justify-between">
              <span className="ss-muted">{t("equipment.usageStatus")}</span>
              <span className="inline-flex items-center rounded-full border border-danger/30 bg-danger/15 px-2.5 py-0.5 text-xs font-semibold text-danger">
                {t("equipment.lowUsage")}
              </span>
            </div>
          </div>
        </Card>

        {/* Usage chart */}
        <Card className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold">{t("equipment.weeklyCount")}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={equipmentWeekly}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-card-border)" />
              <XAxis dataKey="week" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip
                content={({ active, payload, label }: any) =>
                  active && payload?.length ? (
                    <div className="ss-card px-3 py-2 text-xs">
                      <p className="font-bold">{label}</p>
                      <p>{payload[0].value} services</p>
                    </div>
                  ) : null
                }
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Maintenance checklist */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">{t("equipment.maintenance")}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField label={t("equipment.condition")} value={condition} onChange={setCondition} options={opt} />
            <SelectField label={t("equipment.chemicalStock")} value={stock} onChange={setStock} options={opt} />
            <SelectField label={t("equipment.techConfidence")} value={confidence} onChange={setConfidence} options={opt} />
            <div>
              <label className="ss-label">{t("equipment.photoProof")}</label>
              <button className="ss-btn-secondary w-full border-dashed">
                <Camera size={15} /> {t("campaign.uploadProof")}
              </button>
            </div>
          </div>
          <button onClick={() => toast(t("equipment.checkSaved"))} className="ss-btn-primary mt-4 w-full">
            <Save size={16} /> {t("equipment.saveCheck")}
          </button>
        </Card>

        {/* Output */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-danger/30">
            <AlertTriangle size={20} className="mb-2 text-danger" />
            <p className="ss-muted text-xs">{t("equipment.idleAlert")}</p>
            <p className="mt-1 text-sm font-bold text-danger">18 days idle</p>
          </Card>
          <Card>
            <Ticket size={20} className="mb-2 text-brand-blue" />
            <p className="ss-muted text-xs">{t("equipment.maintenanceTicket")}</p>
            <p className="mt-1 text-sm font-bold">#MT-2048</p>
          </Card>
          <Card>
            <Activity size={20} className="mb-2 text-warning" />
            <p className="ss-muted text-xs">{t("equipment.usageScore")}</p>
            <p className="mt-1 text-2xl font-black text-warning">40/100</p>
          </Card>
          <Card>
            <GraduationCap size={20} className="mb-2 text-brand-green" />
            <p className="ss-muted text-xs">{t("equipment.suggestedTraining")}</p>
            <p className="mt-1 text-sm font-bold">Machine adoption</p>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="ss-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
