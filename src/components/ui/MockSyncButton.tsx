"use client";

import React, { useState } from "react";
import { Check, Loader2, RefreshCw, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export function MockSyncButton({
  label,
  icon: Icon = RefreshCw,
}: {
  label: string;
  icon?: LucideIcon;
}) {
  const { t } = useApp();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const run = () => {
    if (state === "loading") return;
    setState("loading");
    setTimeout(() => {
      setState("done");
    }, 1100);
  };

  return (
    <div className="flex flex-col gap-1">
      <button onClick={run} className="ss-btn-secondary" disabled={state === "loading"}>
        {state === "loading" ? (
          <Loader2 size={16} className="animate-spin" />
        ) : state === "done" ? (
          <Check size={16} className="text-success" />
        ) : (
          <Icon size={16} />
        )}
        {label}
      </button>
      {state === "done" && (
        <span className="text-xs text-success">{t("common.lastSynced")}</span>
      )}
    </div>
  );
}
