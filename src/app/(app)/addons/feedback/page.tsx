"use client";

import React, { useState } from "react";
import { MessageSquareHeart, Star, Send, ThumbsUp, Minus, ThumbsDown, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PageHeader, PageShell, Card } from "@/components/ui/Primitives";
import { ModuleBadge } from "@/components/ui/Badges";
import { SelectField, TextAreaField } from "@/components/forms/FormField";
import { reviews } from "@/data/mockData";

const reviewIcon: Record<string, { icon: LucideIcon; color: string }> = {
  positive: { icon: ThumbsUp, color: "text-success" },
  neutral: { icon: Minus, color: "text-warning" },
  complaint: { icon: ThumbsDown, color: "text-danger" },
};

export default function FeedbackPage() {
  const { t, toast } = useApp();
  const [rating, setRating] = useState("");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");

  const submit = () => {
    toast(t("feedback.surveySent"));
    setRating("");
    setReason("");
    setNote("");
  };

  return (
    <PageShell>
      <PageHeader
        title={t("feedback.title")}
        subtitle={t("feedback.subtitle")}
        icon={MessageSquareHeart}
        badge={<ModuleBadge isCore={false} />}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="text-center">
          <p className="ss-muted text-xs">{t("feedback.npsScore")}</p>
          <p className="mt-1 text-4xl font-black text-brand-green">64</p>
        </Card>
        <Card className="text-center">
          <p className="ss-muted text-xs">{t("feedback.satisfaction")}</p>
          <p className="mt-1 flex items-center justify-center gap-1 text-3xl font-black text-warning">
            4.5 <Star size={20} className="fill-warning" />
          </p>
        </Card>
        <Card className="col-span-2 flex items-center justify-around">
          <div className="text-center">
            <ThumbsUp size={20} className="mx-auto text-success" />
            <p className="mt-1 text-lg font-bold">72%</p>
          </div>
          <div className="text-center">
            <Minus size={20} className="mx-auto text-warning" />
            <p className="mt-1 text-lg font-bold">20%</p>
          </div>
          <div className="text-center">
            <ThumbsDown size={20} className="mx-auto text-danger" />
            <p className="mt-1 text-lg font-bold">8%</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Reviews */}
        <div className="space-y-3 lg:col-span-2">
          <h3 className="text-sm font-bold">{t("feedback.reviews")}</h3>
          {reviews.map((r, i) => {
            const conf = reviewIcon[r.type];
            const Icon = conf.icon;
            return (
              <Card key={i}>
                <div className="flex items-start gap-3">
                  <Icon size={18} className={conf.color} />
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          size={12}
                          className={s < r.rating ? "fill-warning text-warning" : "ss-muted"}
                        />
                      ))}
                      <span className="ss-muted ml-2 text-xs">{t(`feedback.${r.type}`)}</span>
                    </div>
                    <p className="mt-1.5 text-sm">{r.text}</p>
                  </div>
                </div>
              </Card>
            );
          })}

          {/* AI output */}
          <Card className="border-brand-purple/40">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Output label={t("feedback.sentimentSummary")} value="Mostly positive (72%)" />
              <Output label={t("feedback.complaintInsight")} value="Staff explanation gap" />
              <Output label={t("feedback.suggestedImprovement")} value="SA upselling training" />
            </div>
          </Card>
        </div>

        {/* Survey form */}
        <Card>
          <h3 className="mb-4 text-sm font-bold">{t("feedback.survey")}</h3>
          <div className="space-y-4">
            <SelectField
              label={t("feedback.ratingLabel")}
              value={rating}
              onChange={setRating}
              options={[5, 4, 3, 2, 1].map((n) => ({ value: `${n}`, label: `${n} ★` }))}
            />
            <SelectField
              label={t("feedback.reasonLabel")}
              value={reason}
              onChange={setReason}
              options={[
                { value: "fast", label: t("feedback.rFast") },
                { value: "smell", label: t("feedback.rSmell") },
                { value: "price", label: t("feedback.rPrice") },
                { value: "wait", label: t("feedback.rWait") },
                { value: "staff", label: t("feedback.rStaff") },
                { value: "other", label: t("feedback.rOther") },
              ]}
            />
            <TextAreaField
              label={t("feedback.fbText")}
              value={note}
              onChange={setNote}
              placeholder={t("common.addNote")}
            />
            <button onClick={submit} className="ss-btn-primary w-full">
              <Send size={15} /> {t("feedback.submitSurvey")}
            </button>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

function Output({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="ss-muted text-[10px] font-bold uppercase tracking-wide">{label}</p>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}
