"use client";

import React from "react";
import { Users, Trophy, AlertTriangle, GraduationCap, Award, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { staff } from "@/data/mockData";

const motivationStyle: Record<string, string> = {
  champion: "bg-success/15 text-success border-success/30",
  watch: "bg-warning/15 text-warning border-warning/30",
  needsTraining: "bg-danger/15 text-danger border-danger/30",
};

export default function FrontlinePage() {
  const { t } = useApp();

  return (
    <PageShell>
      <PageHeader
        title={t("frontline.title")}
        subtitle={t("frontline.subtitle")}
        icon={Users}
        badge={<ModuleBadge isCore={false} />}
      />

      <Card className="mb-6">
        <h3 className="mb-4 text-sm font-bold">{t("frontline.leaderboard")}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="ss-muted text-left text-xs">
                <th className="py-2">#</th>
                <th className="py-2">{t("common.name")}</th>
                <th className="py-2">{t("common.role")}</th>
                <th className="py-2">{t("frontline.servicesSold")}</th>
                <th className="py-2">{t("frontline.incentiveEarned")}</th>
                <th className="py-2">{t("frontline.trainingStatus")}</th>
                <th className="py-2">{t("frontline.motivationLevel")}</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s, i) => (
                <tr key={s.name} className="border-t" style={{ borderColor: "var(--color-card-border)" }}>
                  <td className="py-3">
                    {i === 0 ? (
                      <Trophy size={16} className="text-warning" />
                    ) : (
                      <span className="ss-muted">{i + 1}</span>
                    )}
                  </td>
                  <td className="py-3 font-bold">{s.name}</td>
                  <td className="py-3">{s.role}</td>
                  <td className="py-3">{s.services}</td>
                  <td className="py-3 font-semibold text-brand-green">
                    {s.incentive > 0 ? `THB ${s.incentive.toLocaleString()}` : "—"}
                  </td>
                  <td className="py-3">
                    <span className={`ss-chip ${s.training === "trained" ? "text-success" : "text-warning"}`}>
                      {t(`frontline.${s.training}`)}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${motivationStyle[s.motivation]}`}>
                      {t(`frontline.${s.motivation}`)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OutputCard icon={Award} color="text-success bg-success/15" label={t("frontline.topPerformer")} value="Nok (SA)" />
        <OutputCard icon={AlertTriangle} color="text-danger bg-danger/15" label={t("frontline.needsSupport")} value="M (SA)" />
        <OutputCard icon={Trophy} color="text-warning bg-warning/15" label={t("frontline.recIncentive")} value="THB 1,500" />
        <OutputCard icon={GraduationCap} color="text-brand-blue bg-brand-blue/15" label={t("frontline.recTraining")} value="Upselling 101" />
      </div>
    </PageShell>
  );
}

function OutputCard({
  icon: Icon,
  color,
  label,
  value,
}: {
  icon: LucideIcon;
  color: string;
  label: string;
  value: string;
}) {
  return (
    <Card>
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
        <Icon size={18} />
      </div>
      <p className="ss-muted text-xs">{label}</p>
      <p className="mt-1 text-base font-bold">{value}</p>
    </Card>
  );
}
