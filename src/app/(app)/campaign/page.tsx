"use client";

import React, { useState } from "react";
import {
  Megaphone,
  Image as ImageIcon,
  MessageSquare,
  Gift,
  QrCode,
  Upload,
  Check,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card, ProgressBar } from "@/components/ui/Primitives";

const checklistItems = [
  { key: "posm", icon: ImageIcon },
  { key: "saBriefed", icon: MessageSquare },
  { key: "lineSent", icon: MessageSquare },
  { key: "qrActive", icon: QrCode },
  { key: "promoExplained", icon: Gift },
];

const assets = [
  { key: "poster", icon: ImageIcon, color: "text-brand-blue bg-brand-blue/15" },
  { key: "lineTemplate", icon: MessageSquare, color: "text-brand-green bg-brand-green/15" },
  { key: "incentiveCard", icon: Gift, color: "text-brand-purple bg-brand-purple/15" },
  { key: "qrCoupon", icon: QrCode, color: "text-brand-cyan bg-brand-cyan/15" },
];

export default function CampaignPage() {
  const { t } = useApp();
  const [done, setDone] = useState<Record<string, boolean>>({
    saBriefed: true,
    lineSent: true,
    qrActive: true,
    promoExplained: true,
  });

  const toggle = (key: string) =>
    setDone((p) => ({ ...p, [key]: !p[key] }));

  const completed = checklistItems.filter((i) => done[i.key]).length;
  const score = Math.round((completed / checklistItems.length) * 100);

  return (
    <PageShell>
      <PageHeader
        title={t("campaign.title")}
        subtitle={t("campaign.subtitle")}
        icon={Megaphone}
      />

      {/* Campaign header */}
      <Card className="mb-6 overflow-hidden !p-0">
        <div className="bg-primary-gradient px-6 py-4">
          <p className="text-xs font-semibold text-white/80">
            {t("campaign.campaignName")}
          </p>
          <h2 className="text-xl font-extrabold text-white">
            {t("campaign.campaignNameVal")}
          </h2>
          <p className="mt-1 text-sm text-white/90">
            {t("campaign.targetPartner")}: Center B Auto Care
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Assets */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">{t("campaign.assets")}</h3>
          <div className="grid grid-cols-2 gap-3">
            {assets.map((a) => (
              <div
                key={a.key}
                className="flex flex-col items-center gap-2 rounded-xl border p-4 text-center"
                style={{ borderColor: "var(--color-card-border)" }}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${a.color}`}>
                  <a.icon size={20} />
                </div>
                <span className="text-xs font-semibold">{t(`campaign.${a.key}`)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Checklist */}
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold">{t("campaign.checklist")}</h3>
            <span className="ss-muted text-xs">{completed}/{checklistItems.length}</span>
          </div>
          <div className="space-y-2">
            {checklistItems.map((item) => {
              const isDone = !!done[item.key];
              return (
                <button
                  key={item.key}
                  onClick={() => toggle(item.key)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${
                    isDone
                      ? "border-success/40 bg-success/10"
                      : "hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                  style={!isDone ? { borderColor: "var(--color-card-border)" } : {}}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                      isDone
                        ? "border-success bg-success text-white"
                        : "border-current ss-muted"
                    }`}
                  >
                    {isDone && <Check size={14} />}
                  </span>
                  <item.icon size={16} className={isDone ? "text-success" : "ss-muted"} />
                  <span className={isDone ? "font-semibold" : ""}>
                    {t(`campaign.${item.key}`)}
                  </span>
                </button>
              );
            })}
          </div>

          <button className="ss-btn-secondary mt-4 w-full border-dashed">
            <Upload size={15} /> {t("campaign.uploadProof")}
          </button>
        </Card>
      </div>

      {/* Output */}
      <Card className="mt-6 border-brand-green/30">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <p className="ss-muted text-xs">{t("campaign.activationScore")}</p>
            <p className="mt-1 text-3xl font-black text-brand-green">{score}%</p>
            <div className="mt-2">
              <ProgressBar value={score} color="#22C55E" />
            </div>
          </div>
          <div className="rounded-xl border border-warning/30 bg-warning/10 p-3">
            <p className="text-xs font-bold text-warning">⚠ {t("campaign.missingAction")}</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green/10 p-3">
            <TrendingUp size={20} className="text-brand-green" />
            <p className="text-sm font-bold text-brand-green">
              {t("campaign.expectedUplift")}
            </p>
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
