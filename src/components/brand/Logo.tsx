"use client";

import React from "react";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center rounded-xl"
      style={{
        width: size,
        height: size,
        background:
          "linear-gradient(135deg, #5B7CFA 0%, #8B5CF6 45%, #9AD67A 100%)",
        boxShadow: "0 6px 18px rgba(91,124,250,0.35)",
      }}
      aria-hidden
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized "M" mark */}
        <path
          d="M3 20V5l6 7 6-7v15"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
        />
        <path
          d="M15 12l6-7v15"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

export function Logo({
  size = 36,
  showText = true,
  textClass = "",
}: {
  size?: number;
  showText?: boolean;
  textClass?: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark size={size} />
      {showText && (
        <span
          className={`font-extrabold tracking-tight ${textClass}`}
          style={{ fontSize: size * 0.5 }}
        >
          SaleSyncs
        </span>
      )}
    </div>
  );
}
