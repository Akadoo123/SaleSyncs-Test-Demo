"use client";

import React, { useState } from "react";
import { Swords, Sparkles, Loader2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge, SeverityBadge } from "@/components/ui/Badges";
import { competitorAlerts } from "@/data/mockData";

export default function CompetitorPage() {
  const { t } = useApp();
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 1100);
  };

  const responses: Record<string, string> = {
    c1: t("competitor.counter"),
    c2: "Increase LINE OA frequency for Watch centers",
    c3: "Share Air4 result video to partner staff groups",
  };

  return (
    <PageShell>
      <PageHeader
        title={t("competitor.title")}
        subtitle={t("competitor.subtitle")}
        icon={Swords}
        badge={<ModuleBadge isCore={false} />}
        action={
          <button onClick={generate} className="ss-btn-primary" disabled={loading}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {t("competitor.generate")}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Alerts */}
        <div className="space-y-3 lg:col-span-2">
          {competitorAlerts.map((c) => (
            <Card key={c.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold">{t(c.titleKey)}</h3>
                  <p className="ss-muted mt-1 text-xs">
                    {t("common.source")}: {c.source} · {c.date}
                  </p>
                </div>
                <SeverityBadge level={c.severity} />
              </div>
              <div className="mt-3 rounded-lg border border-brand-blue/30 bg-brand-blue/10 p-2.5 text-xs">
                <span className="font-bold text-brand-blue">{t("competitor.suggestedResponse")}: </span>
                {responses[c.id]}
              </div>
            </Card>
          ))}
        </div>

        {/* AI output */}
        <div className="space-y-4">
          {generated ? (
            <>
              <Card className="animate-fade-in border-brand-purple/40">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles size={16} className="text-brand-purple" />
                  <h3 className="text-sm font-bold">{t("competitor.aiSummary")}</h3>
                </div>
                <p className="text-sm leading-relaxed">{t("competitor.summary")}</p>
              </Card>
              <Card className="animate-fade-in">
                <h3 className="mb-2 text-sm font-bold">{t("competitor.salesScript")}</h3>
                <p className="text-sm italic ss-muted">{t("competitor.script")}</p>
              </Card>
              <Card className="animate-fade-in border-brand-green/30">
                <h3 className="mb-2 text-sm font-bold">{t("competitor.counterCampaign")}</h3>
                <p className="text-sm">{t("competitor.counter")}</p>
              </Card>
            </>
          ) : (
            <Card className="flex h-full min-h-[200px] flex-col items-center justify-center text-center">
              <Sparkles size={28} className="ss-muted mb-2" />
              <p className="ss-muted text-sm">{t("competitor.generate")}</p>
            </Card>
          )}
        </div>
      </div>
    </PageShell>
  );
}
