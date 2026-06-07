"use client";

import React, { useState } from "react";
import { Calculator, FileDown, User } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { SelectField, InputField } from "@/components/forms/FormField";

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="ss-muted">{label}</span>
        <span className="font-bold text-brand-blue">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-black/10 accent-brand-blue dark:bg-white/10"
      />
    </div>
  );
}

export default function CommissionPage() {
  const { t } = useApp();
  const [ctype, setCtype] = useState("ctFixed");
  const [tier, setTier] = useState("");
  const [target, setTarget] = useState("100");
  const [incentive, setIncentive] = useState("50");

  const [sales, setSales] = useState(120000);
  const [centers, setCenters] = useState(8);
  const [conversion, setConversion] = useState(18);

  const estCommission = Math.round(sales * 0.08 + centers * 350 + conversion * 120);
  const estUplift = Math.round(sales * (conversion / 100) * 1.4);

  return (
    <PageShell>
      <PageHeader
        title={t("commission.title")}
        subtitle={t("commission.subtitle")}
        icon={Calculator}
        badge={<ModuleBadge isCore={false} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Rule setup */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">{t("commission.ruleSetup")}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              label={t("commission.commissionType")}
              value={ctype}
              onChange={setCtype}
              options={[
                { value: "ctFixed", label: t("commission.ctFixed") },
                { value: "ctPercent", label: t("commission.ctPercent") },
                { value: "ctTiered", label: t("commission.ctTiered") },
                { value: "ctCampaign", label: t("commission.ctCampaign") },
              ]}
            />
            <SelectField
              label={t("commission.salesTier")}
              value={tier}
              onChange={setTier}
              options={[
                { value: "bronze", label: "Bronze" },
                { value: "silver", label: "Silver" },
                { value: "gold", label: "Gold" },
              ]}
            />
            <InputField label={t("commission.target")} value={target} onChange={setTarget} type="number" />
            <InputField label={t("commission.incentiveAmount")} value={incentive} onChange={setIncentive} type="number" />
          </div>

          {/* Result */}
          <div className="mt-5 rounded-xl border border-brand-green/30 bg-brand-green/10 p-4">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
              <User size={15} /> {t("commission.result")}
            </h4>
            <div className="space-y-2 text-sm">
              <Row label={t("commission.salesRep")} value="Somchai" />
              <Row label={t("commission.baseSales")} value="THB 120,000" />
              <Row label={t("commission.campaignIncentive")} value="THB 4,500" />
              <div className="border-t pt-2" style={{ borderColor: "var(--color-card-border)" }}>
                <Row label={t("commission.totalCommission")} value="THB 12,300" highlight />
              </div>
            </div>
          </div>
        </Card>

        {/* Simulator */}
        <Card>
          <h3 className="mb-5 text-sm font-bold">{t("commission.simulator")}</h3>
          <div className="space-y-5">
            <Slider label={t("commission.monthlySales")} value={sales} onChange={setSales} min={0} max={500000} step={10000} format={(v) => `THB ${v.toLocaleString()}`} />
            <Slider label={t("commission.activeCenters")} value={centers} onChange={setCenters} min={1} max={50} step={1} format={(v) => `${v}`} />
            <Slider label={t("commission.campaignConversion")} value={conversion} onChange={setConversion} min={0} max={60} step={1} format={(v) => `${v}%`} />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border p-3" style={{ borderColor: "var(--color-card-border)" }}>
              <p className="ss-muted text-xs">{t("commission.estCommission")}</p>
              <p className="mt-1 text-xl font-black text-brand-blue">
                THB {estCommission.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-brand-green/30 bg-brand-green/10 p-3">
              <p className="ss-muted text-xs">{t("commission.estUplift")}</p>
              <p className="mt-1 text-xl font-black text-brand-green">
                THB {estUplift.toLocaleString()}
              </p>
            </div>
          </div>

          <button className="ss-btn-secondary mt-4 w-full">
            <FileDown size={15} /> {t("commission.payoutPreview")}
          </button>
        </Card>
      </div>
    </PageShell>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="ss-muted">{label}</span>
      <span className={`font-bold ${highlight ? "text-lg text-brand-green" : ""}`}>
        {value}
      </span>
    </div>
  );
}
