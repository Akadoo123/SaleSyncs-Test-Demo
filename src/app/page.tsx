"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  Sparkles,
  MapPin,
  ShoppingBag,
  ArrowRight,
  PlayCircle,
  Factory,
  Store,
  UserCog,
  Users,
  ChevronRight,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Logo } from "@/components/brand/Logo";
import { Watermark } from "@/components/brand/Watermark";
import { LanguageToggle, ThemeToggle } from "@/components/layout/Toggles";
import { StatusBadge } from "@/components/ui/Badges";

export default function LandingPage() {
  const { t } = useApp();

  const valueCards = [
    { icon: Activity, title: t("landing.vc1Title"), desc: t("landing.vc1Desc"), accent: "text-brand-green bg-brand-green/15" },
    { icon: Sparkles, title: t("landing.vc2Title"), desc: t("landing.vc2Desc"), accent: "text-brand-purple bg-brand-purple/15" },
    { icon: MapPin, title: t("landing.vc3Title"), desc: t("landing.vc3Desc"), accent: "text-brand-blue bg-brand-blue/15" },
    { icon: ShoppingBag, title: t("landing.vc4Title"), desc: t("landing.vc4Desc"), accent: "text-brand-cyan bg-brand-cyan/15" },
  ];

  const flowNodes = [
    { icon: Factory, label: t("landing.flowManufacturer") },
    { icon: Store, label: t("landing.flowPartner") },
    { icon: UserCog, label: t("landing.flowFrontline") },
    { icon: Users, label: t("landing.flowEndUser") },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Top bar */}
      <header className="relative z-20 flex items-center justify-between px-4 py-4 sm:px-8">
        <Logo size={36} />
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-8 sm:pt-16">
        <Watermark className="-z-0" position="right" />
        {/* Divider lines */}
        <div
          className="pointer-events-none absolute inset-0 -z-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 119px, var(--color-card-border) 120px)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <span className="ss-chip mx-auto mb-6 w-fit border-brand-blue/40 text-brand-blue">
            <Sparkles size={13} /> {t("product.positioning")}
          </span>

          <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">
            SaleSyncs
          </h1>

          <p className="ss-muted mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
            {t("landing.subtitle")
              .split(/(B2B2C AI CRM|vertical SaaS|Vertical SaaS)/g)
              .map((part, i) =>
                /B2B2C AI CRM|vertical SaaS|Vertical SaaS/.test(part) ? (
                  <span key={i} className="font-bold text-brand-green">
                    {part}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
          </p>

          <p className="ss-muted mx-auto mt-4 max-w-xl text-sm">
            {t("product.tagline")}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/dashboard" className="ss-btn-primary w-full px-6 py-3 text-base sm:w-auto">
              <PlayCircle size={18} /> {t("landing.cta")}
            </Link>
            <Link href="/flow" className="ss-btn-secondary w-full px-6 py-3 text-base sm:w-auto">
              {t("landing.secondaryCta")} <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mini flow */}
          <div className="mt-12">
            <p className="ss-muted mb-4 text-xs font-bold uppercase tracking-widest">
              {t("landing.miniFlow")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {flowNodes.map((node, i) => (
                <React.Fragment key={i}>
                  <div className="ss-card flex items-center gap-2 px-3 py-2 sm:px-4">
                    <node.icon size={18} className="text-brand-blue" />
                    <span className="text-xs font-semibold sm:text-sm">
                      {node.label}
                    </span>
                  </div>
                  {i < flowNodes.length - 1 && (
                    <ChevronRight size={16} className="ss-muted shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value cards */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-8">
        <h2 className="mb-6 text-center text-sm font-bold uppercase tracking-widest ss-muted">
          {t("landing.valueCards")}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueCards.map((card, i) => (
            <div key={i} className="ss-card ss-card-hover p-5">
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}
              >
                <card.icon size={22} />
              </div>
              <h3 className="text-base font-bold">{card.title}</h3>
              <p className="ss-muted mt-1.5 text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo scenario card */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 pb-20 sm:px-8">
        <div className="ss-card overflow-hidden p-0">
          <div className="bg-primary-gradient px-6 py-3">
            <p className="text-sm font-bold text-white">
              {t("landing.scenarioTitle")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3 lg:grid-cols-5">
            <ScenarioItem label={t("scenario.partner")} value="Center B" />
            <div>
              <p className="ss-muted text-xs">{t("scenario.currentStatus")}</p>
              <div className="mt-1.5">
                <StatusBadge status="dormant" />
              </div>
            </div>
            <ScenarioItem label={t("scenario.lastReorder")} value={t("scenario.lastReorderVal")} />
            <ScenarioItem label={t("scenario.opportunity")} value={t("scenario.opportunityVal")} highlight />
            <ScenarioItem label={t("scenario.recommended")} value={t("scenario.recommendedVal")} />
          </div>
          <div className="border-t px-6 py-4" style={{ borderColor: "var(--color-card-border)" }}>
            <p className="ss-muted text-sm italic">“{t("landing.microcopy1")}”</p>
          </div>
        </div>
        <p className="ss-muted mt-8 text-center text-xs">
          {t("landing.builtFor")}
        </p>
      </section>
    </div>
  );
}

function ScenarioItem({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="ss-muted text-xs">{label}</p>
      <p
        className={`mt-1.5 text-sm font-bold ${
          highlight ? "text-brand-green" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
