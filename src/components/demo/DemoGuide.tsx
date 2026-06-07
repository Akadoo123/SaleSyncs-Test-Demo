"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, X, Compass, ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";

const steps = [
  { route: "/dashboard" },
  { route: "/partner360" },
  { route: "/partner360" },
  { route: "/ai-health" },
  { route: "/recommendations" },
  { route: "/action-board" },
  { route: "/field-checkin" },
  { route: "/visit-log" },
  { route: "/campaign" },
  { route: "/sellout" },
  { route: "/revenue-recovery" },
  { route: "/addons/fraud" },
];

export function DemoGuide() {
  const {
    t,
    walkthroughActive,
    walkthroughStep,
    setWalkthroughStep,
    stopWalkthrough,
  } = useApp();
  const router = useRouter();

  if (!walkthroughActive) return null;

  const stepNum = walkthroughStep + 1;
  const current = steps[walkthroughStep];

  const go = (idx: number) => {
    setWalkthroughStep(idx);
    router.push(steps[idx].route);
  };

  const next = () => {
    if (walkthroughStep < steps.length - 1) go(walkthroughStep + 1);
    else stopWalkthrough();
  };
  const prev = () => {
    if (walkthroughStep > 0) go(walkthroughStep - 1);
  };

  return (
    <div className="fixed bottom-24 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:bottom-6 sm:left-6 sm:translate-x-0">
      <div className="ss-card animate-fade-in border-brand-blue/40 p-5 shadow-glow">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-gradient text-white">
              <Compass size={16} />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">
                {t("walkthrough.title")}
              </p>
              <p className="ss-muted text-[11px]">
                {t("walkthrough.step")} {stepNum} {t("walkthrough.of")}{" "}
                {steps.length}
              </p>
            </div>
          </div>
          <button
            onClick={stopWalkthrough}
            className="ss-muted rounded-lg p-1.5 transition hover:bg-black/10 dark:hover:bg-white/10"
            aria-label={t("common.close")}
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress dots */}
        <div className="mb-4 flex gap-1">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i <= walkthroughStep
                  ? "bg-primary-gradient"
                  : "bg-black/10 dark:bg-white/10"
              }`}
            />
          ))}
        </div>

        <h4 className="text-base font-bold">
          {t(`walkthrough.s${stepNum}t`)}
        </h4>
        <p className="ss-muted mt-1 text-sm">{t(`walkthrough.s${stepNum}d`)}</p>

        <button
          onClick={() => router.push(current.route)}
          className="ss-btn-secondary mt-3 w-full"
        >
          <ArrowRight size={15} />
          {t("walkthrough.goToPage")}
        </button>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={prev}
            disabled={walkthroughStep === 0}
            className="ss-btn-secondary flex-1 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
            {t("common.back")}
          </button>
          <button onClick={next} className="ss-btn-primary flex-1">
            {walkthroughStep === steps.length - 1
              ? t("walkthrough.finish")
              : t("common.next")}
            {walkthroughStep < steps.length - 1 && <ChevronRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
