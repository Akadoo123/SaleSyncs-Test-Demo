"use client";

import React, { useState } from "react";
import { ShieldAlert, ScanLine, Loader2, FileSearch } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge, SeverityBadge } from "@/components/ui/Badges";
import { fraudAlerts } from "@/data/mockData";

export default function FraudPage() {
  const { t, toast } = useApp();
  const [scanning, setScanning] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const scan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setRevealed(true);
      toast(t("fraud.scanned"), "warning");
    }, 1300);
  };

  return (
    <PageShell>
      <PageHeader
        title={t("fraud.title")}
        subtitle={t("fraud.subtitle")}
        icon={ShieldAlert}
        badge={<ModuleBadge isCore={false} />}
        action={
          <button onClick={scan} className="ss-btn-primary" disabled={scanning}>
            {scanning ? <Loader2 size={16} className="animate-spin" /> : <ScanLine size={16} />}
            {t("fraud.runScan")}
          </button>
        }
      />

      <div className="space-y-3">
        {fraudAlerts.map((f) => (
          <Card
            key={f.id}
            className={`transition ${revealed ? "animate-fade-in" : "opacity-50"} ${
              f.level === "high" ? "border-danger/40" : ""
            }`}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold">{t(f.titleKey)}</h3>
                  <SeverityBadge level={f.level} />
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-danger/20 bg-danger/5 p-2.5 text-xs">
                    <span className="font-bold text-danger">{t("fraud.evidence")}: </span>
                    {t(f.evidenceKey)}
                  </div>
                  <div className="rounded-lg border border-brand-blue/20 bg-brand-blue/5 p-2.5 text-xs">
                    <span className="font-bold text-brand-blue">{t("fraud.suggestedAction")}: </span>
                    {t(f.actionKey)}
                  </div>
                </div>
              </div>
              <span
                className={`ss-chip shrink-0 ${
                  f.status === "open" ? "text-danger" : "text-warning"
                }`}
              >
                {f.status}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {revealed && (
        <Card className="mt-6 animate-fade-in border-brand-purple/40">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <FileSearch size={18} className="text-brand-purple" />
              <div>
                <h3 className="text-sm font-bold">{t("fraud.auditTrail")}</h3>
                <p className="ss-muted text-xs">{t("fraud.managerReview")}</p>
              </div>
            </div>
            <span className="ss-chip text-warning">4 flags · 2 high risk</span>
          </div>
        </Card>
      )}
    </PageShell>
  );
}
