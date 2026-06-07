"use client";

import React, { useState } from "react";
import { KanbanSquare, Check, ArrowRight, MessageCircle } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextAreaField } from "@/components/forms/FormField";

type Column = "recommended" | "accepted" | "inProgress" | "completed" | "rejected";

interface Task {
  id: string;
  titleKey: string;
  col: Column;
}

const initialTasks: Task[] = [
  { id: "t1", titleKey: "reco.a1", col: "recommended" },
  { id: "t2", titleKey: "reco.a2", col: "accepted" },
  { id: "t3", titleKey: "reco.a3", col: "inProgress" },
  { id: "t4", titleKey: "reco.a4", col: "recommended" },
];

const columns: Column[] = [
  "recommended",
  "accepted",
  "inProgress",
  "completed",
  "rejected",
];

const colColors: Record<Column, string> = {
  recommended: "border-brand-blue/40",
  accepted: "border-brand-purple/40",
  inProgress: "border-warning/40",
  completed: "border-success/40",
  rejected: "border-danger/40",
};

export default function ActionBoardPage() {
  const { t, toast } = useApp();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [fbTask, setFbTask] = useState<Task | null>(null);
  const [fbResult, setFbResult] = useState("");
  const [fbNote, setFbNote] = useState("");

  const move = (id: string, col: Column) =>
    setTasks((prev) => prev.map((tk) => (tk.id === id ? { ...tk, col } : tk)));

  const nextAction = (task: Task) => {
    if (task.col === "recommended")
      return { label: t("actionBoard.accept"), to: "accepted" as Column };
    if (task.col === "accepted")
      return { label: t("actionBoard.inProgress"), to: "inProgress" as Column };
    if (task.col === "inProgress")
      return { label: t("actionBoard.markComplete"), to: "completed" as Column };
    return null;
  };

  const submitFeedback = () => {
    toast(t("actionBoard.feedbackSent"));
    setFbTask(null);
    setFbResult("");
    setFbNote("");
  };

  return (
    <PageShell>
      <PageHeader
        title={t("actionBoard.title")}
        subtitle={t("actionBoard.subtitle")}
        icon={KanbanSquare}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {columns.map((col) => {
          const colTasks = tasks.filter((tk) => tk.col === col);
          return (
            <div key={col} className="flex flex-col">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold">{t(`actionBoard.${col}`)}</h3>
                <span className="ss-muted rounded-full bg-black/10 px-2 py-0.5 text-xs dark:bg-white/10">
                  {colTasks.length}
                </span>
              </div>
              <div className="flex min-h-[120px] flex-col gap-3 rounded-2xl border border-dashed p-2" style={{ borderColor: "var(--color-card-border)" }}>
                {colTasks.map((tk) => {
                  const action = nextAction(tk);
                  return (
                    <div
                      key={tk.id}
                      className={`ss-card border-l-4 p-3 ${colColors[tk.col]}`}
                    >
                      <p className="text-sm font-semibold leading-snug">
                        {t(tk.titleKey)}
                      </p>
                      <div className="mt-3 flex flex-col gap-2">
                        {action && (
                          <button
                            onClick={() => move(tk.id, action.to)}
                            className="ss-btn-primary w-full !py-1.5 !text-xs"
                          >
                            {tk.col === "inProgress" ? <Check size={13} /> : <ArrowRight size={13} />}
                            {action.label}
                          </button>
                        )}
                        {tk.col === "completed" && (
                          <button
                            onClick={() => setFbTask(tk)}
                            className="ss-btn-secondary w-full !py-1.5 !text-xs"
                          >
                            <MessageCircle size={13} /> {t("actionBoard.sendFeedback")}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        open={!!fbTask}
        onClose={() => setFbTask(null)}
        title={t("actionBoard.feedbackTitle")}
        footer={
          <>
            <button onClick={() => setFbTask(null)} className="ss-btn-secondary">
              {t("common.cancel")}
            </button>
            <button onClick={submitFeedback} className="ss-btn-primary">
              {t("actionBoard.sendFeedback")}
            </button>
          </>
        }
      >
        {fbTask && (
          <div className="space-y-4">
            <p className="text-sm font-semibold">{t(fbTask.titleKey)}</p>
            <SelectField
              label={t("actionBoard.fbResult")}
              value={fbResult}
              onChange={setFbResult}
              options={[
                { value: "worked", label: t("actionBoard.fbWorked") },
                { value: "partial", label: t("actionBoard.fbPartial") },
                { value: "didnt", label: t("actionBoard.fbDidnt") },
                { value: "manager", label: t("actionBoard.fbManager") },
                { value: "refused", label: t("actionBoard.fbRefused") },
                { value: "wrong", label: t("actionBoard.fbWrong") },
              ]}
            />
            <TextAreaField
              label={t("actionBoard.fbNote")}
              value={fbNote}
              onChange={setFbNote}
              placeholder={t("common.addNote")}
            />
          </div>
        )}
      </Modal>
    </PageShell>
  );
}
