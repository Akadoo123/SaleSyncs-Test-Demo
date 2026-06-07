"use client";

import React from "react";
import { CheckCircle2, Info, AlertTriangle, XCircle } from "lucide-react";
import { useApp } from "@/components/AppProvider";

const icons = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
};
const colors = {
  success: "text-success",
  info: "text-brand-blue",
  warning: "text-warning",
  error: "text-danger",
};

export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[80] flex flex-col gap-2 sm:bottom-6">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className="ss-card pointer-events-auto flex animate-fade-in items-center gap-3 px-4 py-3 shadow-glow"
          >
            <Icon size={18} className={colors[toast.type]} />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
