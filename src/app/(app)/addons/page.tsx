"use client";

import React from "react";
import Link from "next/link";
import { Puzzle, ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { addonNav } from "@/data/nav";
import { modules } from "@/data/modules";

export default function AddonsPage() {
  const { t } = useApp();

  // Map nav addon routes to module ids for descriptions.
  const routeToId: Record<string, string> = {};
  modules.forEach((m) => (routeToId[m.route] = m.id));

  return (
    <PageShell>
      <PageHeader
        title={t("addons.title")}
        subtitle={t("addons.subtitle")}
        icon={Puzzle}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {addonNav.map((item) => {
          const id = routeToId[item.href];
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="ss-card ss-card-hover flex flex-col border-dashed border-brand-purple/50 p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple/15 text-brand-purple">
                  <Icon size={20} />
                </div>
                <ModuleBadge isCore={false} />
              </div>
              <h3 className="text-sm font-bold">
                {id ? `${id} · ` : ""}
                {t(`nav.${item.key}`)}
              </h3>
              {id && (
                <p className="ss-muted mt-1 text-xs leading-relaxed">
                  {t(`moduleDesc.${id}`)}
                </p>
              )}
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-purple">
                {t("common.viewDemo")} <ArrowRight size={13} />
              </span>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
