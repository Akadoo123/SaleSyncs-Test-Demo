"use client";

import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  Play,
  Camera,
  Square,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Route,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";

const routeStops = ["Center A Premium Wash", "Center B Auto Care", "Center C Fast Service"];

export default function FieldCheckinPage() {
  const { t, toast } = useApp();
  const [step, setStep] = useState(0); // 0 idle, 1 visiting, 2 checked-in, 3 photo, 4 ended

  const checkin = () => {
    setStep(2);
    toast(t("field.checkinDone"));
  };

  return (
    <PageShell>
      <PageHeader
        title={t("field.title")}
        subtitle={t("field.subtitle")}
        icon={MapPin}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Phone mockup */}
        <div className="flex justify-center">
          <div
            className="w-full max-w-[340px] rounded-[2.5rem] border-4 p-3 shadow-glow"
            style={{
              borderColor: "var(--color-card-border)",
              backgroundColor: "var(--color-bg-soft)",
            }}
          >
            <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-black/20 dark:bg-white/20" />
            <Card className="!rounded-[1.8rem]">
              <p className="ss-muted text-xs font-bold uppercase tracking-wide">
                {t("field.todayRoute")}
              </p>
              <div className="mt-3 space-y-2">
                {routeStops.map((stop, i) => (
                  <div
                    key={stop}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-sm ${
                      i === 1
                        ? "border-brand-blue/50 bg-brand-blue/10 font-bold"
                        : ""
                    }`}
                    style={i !== 1 ? { borderColor: "var(--color-card-border)" } : {}}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        i === 1 ? "bg-brand-blue text-white" : "bg-black/10 dark:bg-white/10"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="truncate">{stop}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                <button
                  onClick={() => setStep(Math.max(step, 1))}
                  className="ss-btn-secondary w-full !py-2"
                  disabled={step >= 1}
                >
                  <Play size={15} /> {t("field.startVisit")}
                </button>
                <button
                  onClick={checkin}
                  className="ss-btn-primary w-full !py-2"
                  disabled={step < 1 || step >= 2}
                >
                  <Navigation size={15} /> {t("field.checkin")}
                </button>
                <button
                  onClick={() => setStep(Math.max(step, 3))}
                  className="ss-btn-secondary w-full !py-2"
                  disabled={step < 2}
                >
                  <Camera size={15} /> {t("field.uploadPhoto")}
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="ss-btn-secondary w-full !py-2"
                  disabled={step < 2}
                >
                  <Square size={15} /> {t("field.endVisit")}
                </button>
              </div>
            </Card>
          </div>
        </div>

        {/* Map + result */}
        <div className="space-y-6">
          <Card className="overflow-hidden !p-0">
            <div
              className="relative flex h-56 items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(91,124,250,0.15), rgba(154,214,122,0.12))",
              }}
            >
              {/* fake map grid */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--color-card-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-card-border) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              {/* route line */}
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <path
                  d="M 50 200 Q 150 100 200 130 T 340 60"
                  fill="none"
                  stroke="#5B7CFA"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />
              </svg>
              {[
                { x: "12%", y: "82%", n: 1 },
                { x: "55%", y: "52%", n: 2, active: true },
                { x: "88%", y: "22%", n: 3 },
              ].map((pin) => (
                <div
                  key={pin.n}
                  className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold text-white shadow-lg ${
                    pin.active ? "bg-brand-blue ring-4 ring-brand-blue/30" : "bg-brand-purple"
                  }`}
                  style={{ left: pin.x, top: pin.y }}
                >
                  {pin.n}
                </div>
              ))}
              <span className="ss-card absolute bottom-3 left-3 px-2.5 py-1 text-xs font-semibold">
                <Route size={12} className="mr-1 inline text-brand-blue" />
                {t("field.mapPlaceholder")}
              </span>
            </div>
          </Card>

          {step >= 2 && (
            <Card className="animate-fade-in border-success/30">
              <h3 className="mb-3 text-sm font-bold">Center B Auto Care</h3>
              <div className="space-y-2.5">
                <ResultRow icon={CheckCircle2} label={t("field.gpsVerified")} ok />
                <ResultRow icon={Clock} label={t("field.timestamp")} value="14:32, 8 Jun 2026" />
                <ResultRow
                  icon={ImageIcon}
                  label={t("field.photoAttached")}
                  ok={step >= 3}
                  value={step >= 3 ? "1 photo" : "—"}
                />
                <ResultRow icon={Route} label={t("field.routeCompliance")} value={t("field.onRoute")} ok />
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageShell>
  );
}

function ResultRow({
  icon: Icon,
  label,
  value,
  ok,
}: {
  icon: LucideIcon;
  label: string;
  value?: string;
  ok?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="flex items-center gap-2">
        <Icon size={15} className={ok ? "text-success" : "ss-muted"} />
        {label}
      </span>
      <span className={`font-semibold ${ok && !value ? "text-success" : ""}`}>
        {value || (ok ? "✓" : "")}
      </span>
    </div>
  );
}
