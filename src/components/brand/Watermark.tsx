"use client";

import React from "react";

/**
 * Large translucent abstract "M" brand watermark.
 * Subtle in both themes; positioned absolutely behind content.
 */
export function Watermark({
  className = "",
  position = "right",
}: {
  className?: string;
  position?: "right" | "center";
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className={`absolute ${
          position === "right"
            ? "-right-20 top-1/2 -translate-y-1/2"
            : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        } h-[120%] w-auto opacity-[0.06] dark:opacity-[0.08]`}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wm-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5B7CFA" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#9AD67A" />
          </linearGradient>
        </defs>
        <path
          d="M20 170V40l40 55 40-55v130"
          stroke="url(#wm-grad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M100 95l40-55v130"
          stroke="url(#wm-grad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
