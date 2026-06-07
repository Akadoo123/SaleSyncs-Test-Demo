"use client";

import React, { useState } from "react";
import { ClipboardList, Save, CheckCircle2, Clock, Bell } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { SelectField, TextAreaField } from "@/components/forms/FormField";

interface LogEntry {
  outcome: string;
  person: string;
  time: string;
  note: string;
}

export default function VisitLogPage() {
  const { t, toast } = useApp();

  const [form, setForm] = useState({
    outcome: "",
    person: "",
    discussion: "",
    objection: "",
    followup: "",
    note: "",
    pain: "",
    next: "",
  });
  const [timeline, setTimeline] = useState<LogEntry[]>([
    {
      outcome: "Need follow-up",
      person: "Service Manager",
      time: "2 days ago",
      note: "Discussed reorder, manager waiting on owner decision.",
    },
  ]);

  const set = (k: keyof typeof form) => (v: string) =>
    setForm((p) => ({ ...p, [k]: v }));
  const opt = (vals: { v: string; l: string }[]) =>
    vals.map((x) => ({ value: x.v, label: x.l }));

  const save = () => {
    toast(t("visit.logSaved"));
    setTimeline((prev) => [
      {
        outcome: form.outcome || "Logged",
        person: form.person || "—",
        time: "Just now",
        note: form.note || form.next || "Visit logged.",
      },
      ...prev,
    ]);
    setForm({
      outcome: "",
      person: "",
      discussion: "",
      objection: "",
      followup: "",
      note: "",
      pain: "",
      next: "",
    });
  };

  return (
    <PageShell>
      <PageHeader
        title={t("visit.title")}
        subtitle={t("visit.subtitle")}
        icon={ClipboardList}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField label={t("visit.outcome")} value={form.outcome} onChange={set("outcome")} options={opt([{ v: "Positive", l: "Positive" }, { v: "Neutral", l: "Neutral" }, { v: "At risk", l: "At risk" }, { v: "Need follow-up", l: "Need follow-up" }, { v: "Not available", l: "Not available" }])} />
            <SelectField label={t("visit.personMet")} value={form.person} onChange={set("person")} options={opt([{ v: "Owner", l: "Owner" }, { v: "Service Manager", l: "Service Manager" }, { v: "SA", l: "SA" }, { v: "Technician", l: "Technician" }, { v: "Purchasing", l: "Purchasing" }])} />
            <SelectField label={t("visit.discussion")} value={form.discussion} onChange={set("discussion")} options={opt([{ v: "Reorder", l: "Reorder" }, { v: "Training", l: "Training" }, { v: "Campaign", l: "Campaign" }, { v: "Complaint", l: "Complaint" }, { v: "Competitor", l: "Competitor" }, { v: "Machine issue", l: "Machine issue" }, { v: "Payment", l: "Payment" }])} />
            <SelectField label={t("visit.objection")} value={form.objection} onChange={set("objection")} options={opt([{ v: "Price too high", l: "Price too high" }, { v: "Low customer demand", l: "Low customer demand" }, { v: "Staff forgot to promote", l: "Staff forgot to promote" }, { v: "Waiting for owner decision", l: "Waiting for owner decision" }, { v: "Competitor cheaper", l: "Competitor cheaper" }, { v: "No objection", l: "No objection" }])} />
            <SelectField label={t("visit.followup")} value={form.followup} onChange={set("followup")} options={opt([{ v: "Tomorrow", l: "Tomorrow" }, { v: "3 days", l: "3 days" }, { v: "7 days", l: "7 days" }, { v: "14 days", l: "14 days" }, { v: "Next month", l: "Next month" }])} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4">
            <TextAreaField label={t("visit.visitNote")} value={form.note} onChange={set("note")} placeholder={t("common.addNote")} rows={2} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextAreaField label={t("visit.painDetail")} value={form.pain} onChange={set("pain")} rows={2} />
              <TextAreaField label={t("visit.nextAction")} value={form.next} onChange={set("next")} rows={2} />
            </div>
          </div>
          <button onClick={save} className="ss-btn-primary mt-4 w-full">
            <Save size={16} /> {t("visit.saveLog")}
          </button>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="ss-chip text-success">
              <CheckCircle2 size={12} /> {t("visit.followupCreated")}
            </span>
            <span className="ss-chip text-brand-blue">
              <Bell size={12} /> {t("visit.healthUpdated")}
            </span>
          </div>
        </Card>

        {/* Timeline */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">{t("visit.timeline")}</h3>
          <div className="space-y-4">
            {timeline.map((entry, i) => (
              <div key={i} className="relative pl-6">
                <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary-gradient">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                {i < timeline.length - 1 && (
                  <span
                    className="absolute left-[7px] top-5 h-full w-0.5"
                    style={{ background: "var(--color-card-border)" }}
                  />
                )}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{entry.outcome}</span>
                  <span className="ss-muted flex items-center gap-1 text-xs">
                    <Clock size={11} /> {entry.time}
                  </span>
                </div>
                <p className="ss-muted text-xs">{entry.person}</p>
                <p className="mt-1 text-sm">{entry.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
