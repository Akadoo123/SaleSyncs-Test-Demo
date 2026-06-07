"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { GitBranch, ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { Drawer } from "@/components/ui/Modal";
import { modules, moduleDetails, type ModuleDef } from "@/data/modules";

export default function FlowPage() {
  const { t, lang } = useApp();
  const router = useRouter();
  const [selected, setSelected] = useState<ModuleDef | null>(null);

  return (
    <PageShell>
      <PageHeader
        title={t("flow.title")}
        subtitle={t("flow.subtitle")}
        icon={GitBranch}
      />

      {/* Legend */}
      <div className="mb-5 flex flex-wrap gap-3">
        <span className="flex items-center gap-2 text-xs">
          <ModuleBadge isCore /> <span className="ss-muted">— {t("nav.sectionMain")}</span>
        </span>
        <span className="flex items-center gap-2 text-xs">
          <ModuleBadge isCore={false} /> <span className="ss-muted">— {t("nav.sectionAddons")}</span>
        </span>
      </div>

      {/* Module grid (scrollable flow feel) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelected(m)}
            className={`ss-card ss-card-hover group relative flex flex-col p-4 text-left ${
              m.isCore
                ? "border-brand-green/30"
                : "border-dashed border-brand-purple/50"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span
                className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm font-extrabold ${
                  m.isCore
                    ? "bg-brand-green/15 text-brand-green"
                    : "bg-brand-purple/15 text-brand-purple"
                }`}
              >
                {m.id}
              </span>
              <ModuleBadge isCore={m.isCore} />
            </div>
            <h3 className="text-sm font-bold leading-snug">
              {t(`modules.${m.id}`)}
            </h3>
            <p className="ss-muted mt-1 text-xs leading-relaxed">
              {t(`moduleDesc.${m.id}`)}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
              {t("common.viewDemo")} <ArrowRight size={13} />
            </span>
          </button>
        ))}
      </div>

      {/* Detail drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.id} · ${t(`modules.${selected.id}`)}` : ""}
        footer={
          selected && (
            <button
              onClick={() => router.push(selected.route)}
              className="ss-btn-primary w-full"
            >
              {t("flow.jumpToScreen")} <ArrowRight size={16} />
            </button>
          )
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ModuleBadge isCore={selected.isCore} />
            </div>
            <div>
              <p className="ss-label">{t("flow.drawerWhat")}</p>
              <p className="text-sm">{t(`moduleDesc.${selected.id}`)}</p>
            </div>
            {moduleDetails[selected.id] && (
              <div className="space-y-3">
                <DetailRow label={t("common.input")} value={moduleDetails[selected.id].input[lang]} />
                <DetailRow label={t("common.inputSource")} value={moduleDetails[selected.id].source[lang]} />
                <DetailRow label={t("common.output")} value={moduleDetails[selected.id].output[lang]} />
                <DetailRow label={t("common.usedFor")} value={moduleDetails[selected.id].usedFor[lang]} />
              </div>
            )}
          </div>
        )}
      </Drawer>
    </PageShell>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-xl border p-3"
      style={{ borderColor: "var(--color-card-border)" }}
    >
      <p className="ss-muted text-[10px] font-bold uppercase tracking-wide">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-medium">{value}</p>
    </div>
  );
}
