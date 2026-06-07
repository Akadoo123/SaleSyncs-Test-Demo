"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Plus,
  MessageSquare,
  Zap,
  Gauge,
  User,
  CalendarClock,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { recommendations } from "@/data/mockData";

export default function RecommendationsPage() {
  const { t, toast } = useApp();
  const [showMsg, setShowMsg] = useState(false);
  const [created, setCreated] = useState<string[]>([]);

  const createTask = (id: string) => {
    if (created.includes(id)) return;
    setCreated((p) => [...p, id]);
    toast(t("reco.taskCreated"));
  };

  return (
    <PageShell>
      <PageHeader
        title={t("reco.title")}
        subtitle={t("reco.subtitle")}
        icon={Sparkles}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {recommendations.map((r, i) => (
          <Card key={r.id} className="flex flex-col">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-gradient text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-sm font-bold leading-snug">{t(r.titleKey)}</h3>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Metric icon={Zap} label={t("common.impact")} value={`${r.impact}`} color="text-brand-green" />
              <Metric icon={Gauge} label={t("common.effort")} value={`${r.effort}`} color="text-warning" />
              <Metric icon={User} label={t("common.owner")} value={r.owner} />
              <Metric icon={CalendarClock} label={t("common.dueDate")} value={r.due} />
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => createTask(r.id)}
                className={`flex-1 ${created.includes(r.id) ? "ss-btn-secondary" : "ss-btn-primary"}`}
                disabled={created.includes(r.id)}
              >
                <Plus size={15} />
                {created.includes(r.id) ? t("actionBoard.accepted") : t("reco.createTask")}
              </button>
              <button onClick={() => setShowMsg(true)} className="ss-btn-secondary">
                <MessageSquare size={15} /> {t("reco.previewMsg")}
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={showMsg}
        onClose={() => setShowMsg(false)}
        title={t("reco.msgTitle")}
        footer={
          <button onClick={() => setShowMsg(false)} className="ss-btn-primary">
            {t("common.close")}
          </button>
        }
      >
        <div className="rounded-xl border bg-brand-green/5 p-4" style={{ borderColor: "var(--color-card-border)" }}>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#06C755] text-xs font-bold text-white">
              L
            </div>
            <span className="text-xs font-semibold ss-muted">LINE OA · Air4</span>
          </div>
          <p className="text-sm leading-relaxed">{t("reco.msgTemplate")}</p>
        </div>
      </Modal>
    </PageShell>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  color = "",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div
      className="rounded-xl border p-2.5"
      style={{ borderColor: "var(--color-card-border)" }}
    >
      <div className="ss-muted flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide">
        <Icon size={11} /> {label}
      </div>
      <p className={`mt-0.5 text-sm font-bold ${color}`}>{value}</p>
    </div>
  );
}
