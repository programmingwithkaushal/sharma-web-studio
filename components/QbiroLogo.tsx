"use client";

import React from "react";

export default function QbiroLogo({
  size = "md",
  showSubtext = true,
}: {
  size?: "sm" | "md" | "lg";
  showSubtext?: boolean;
}) {
  const iconSize = size === "sm" ? "w-7 h-7" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const svgSize = size === "sm" ? "w-4 h-4" : size === "lg" ? "w-6 h-6" : "w-5 h-5";
  const textSize = size === "sm" ? "text-lg" : size === "lg" ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl";

  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Precision Geometric Q Monogram */}
      <div
        className={`${iconSize} rounded-none border border-black/20 dark:border-white/20 bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center group-hover:border-[#101112] dark:group-hover:border-[#C5F36A] fast-ease relative overflow-hidden shrink-0`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={`${svgSize} text-[#101112] dark:text-[#F5F4F0] group-hover:text-[#101112] dark:group-hover:text-[#C5F36A] transition-colors`}
        >
          {/* Architectural Outer Frame */}
          <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" />
          {/* Inner Optical Core */}
          <rect
            x="9.5"
            y="9.5"
            width="9"
            height="9"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          {/* Signature Q Tangent Diagonal Beam */}
          <line
            x1="17"
            y1="17"
            x2="28"
            y2="28"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="square"
          />
          {/* Precision Accent Terminal */}
          <rect
            x="23"
            y="23"
            width="5"
            height="5"
            className="fill-[#101112] dark:fill-[#C5F36A]"
          />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-display font-black ${textSize} tracking-tight text-[#101112] dark:text-[#F5F4F0] uppercase select-none group-hover:text-[#101112] dark:group-hover:text-[#C5F36A] transition-colors leading-none`}
        >
          QBIRO
        </span>
        {showSubtext && (
          <span className="font-mono text-[9px] text-[#646669] dark:text-[#A5A5A0] tracking-widest uppercase mt-1">
            Digital Atelier • Kaushal &amp; Akhilesh
          </span>
        )}
      </div>
    </div>
  );
}
