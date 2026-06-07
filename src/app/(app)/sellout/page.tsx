"use client";

import React, { useState } from "react";
import { ShoppingBag, QrCode, Eye } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { selloutFunnel, redemptions } from "@/data/mockData";

const colors = ["#5B7CFA", "#38BDF8", "#8B5CF6", "#9AD67A", "#22C55E"];

export default function SelloutPage() {
  const { t } = useApp();
  const [showProof, setShowProof] = useState(false);

  const maxVal = 320;

  return (
    <PageShell>
      <PageHeader
        title={t("sellout.title")}
        subtitle={t("sellout.subtitle")}
        icon={ShoppingBag}
        action={
          <button onClick={() => setShowProof(true)} className="ss-btn-primary">
            <Eye size={16} /> {t("sellout.viewProof")}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Funnel */}
        <Card className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold">{t("sellout.funnel")}</h3>
          <div className="space-y-3">
            {selloutFunnel.map((stage, i) => {
              const width =
                i === 0 ? 100 : Math.max((stage.value / maxVal) * 100, 12);
              const prev = i > 0 ? selloutFunnel[i - 1].value : stage.value;
              const conv = i > 0 ? Math.round((stage.value / prev) * 100) : 100;
              return (
                <div key={stage.key}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-semibold">{t(`sellout.${stage.key}`)}</span>
                    <span className="font-bold">
                      {stage.label || stage.value}
                      {i > 0 && (
                        <span className="ss-muted ml-2 text-xs font-normal">
                          {conv}% {t("sellout.conversion")}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="h-9 w-full overflow-hidden rounded-xl bg-black/5 dark:bg-white/5">
                    <div
                      className="flex h-full items-center justify-end rounded-xl px-3 text-xs font-bold text-white transition-all duration-700"
                      style={{ width: `${width}%`, backgroundColor: colors[i] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Stats */}
        <div className="space-y-4">
          <Card className="border-brand-green/30 text-center">
            <p className="ss-muted text-xs">{t("sellout.servicesCompleted")}</p>
            <p className="mt-1 text-4xl font-black text-brand-green">42</p>
          </Card>
          <Card className="text-center">
            <p className="ss-muted text-xs">{t("sellout.campaignRoi")}</p>
            <p className="mt-1 text-4xl font-black text-brand-blue">3.2x</p>
          </Card>
          <Card>
            <div className="flex items-center justify-between text-sm">
              <span className="ss-muted">{t("sellout.qrScans")}</span>
              <span className="font-bold">320</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="ss-muted">{t("sellout.couponsClaimed")}</span>
              <span className="font-bold">86</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="ss-muted">{t("sellout.repeatUsage")}</span>
              <span className="font-bold">9</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Redemption list */}
      <Card className="mt-6">
        <h3 className="mb-4 text-sm font-bold">{t("sellout.redemptionList")}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="ss-muted text-left text-xs">
                <th className="py-2">{t("sellout.customer")}</th>
                <th className="py-2">{t("sellout.service")}</th>
                <th className="py-2">{t("common.date")}</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {redemptions.map((r, i) => (
                <tr key={i} className="border-t" style={{ borderColor: "var(--color-card-border)" }}>
                  <td className="py-2.5 font-semibold">{r.customer}</td>
                  <td className="py-2.5">{r.service}</td>
                  <td className="py-2.5 ss-muted">{r.date}</td>
                  <td className="py-2.5">
                    <span className="ss-chip text-success">
                      <QrCode size={11} /> Redeemed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={showProof}
        onClose={() => setShowProof(false)}
        title={t("sellout.viewProof")}
        footer={
          <button onClick={() => setShowProof(false)} className="ss-btn-primary">
            {t("common.close")}
          </button>
        }
      >
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-2xl bg-white p-3">
            <QrCode size={100} className="text-black" />
          </div>
          <p className="text-sm font-semibold">42 services completed · THB 15,000 recovered</p>
          <p className="ss-muted text-xs">B2C redemption verified via QR + POS</p>
        </div>
      </Modal>
    </PageShell>
  );
}
