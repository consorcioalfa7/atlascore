"use client";

import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

const sizeConfig = {
  sm: {
    main: "text-xl",
    sub: "text-xs",
    gap: "gap-0.5",
    tracking: "tracking-tight",
    aGlow: "drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]",
    cGlow: "drop-shadow-[0_0_6px_rgba(6,182,212,0.4)]",
  },
  md: {
    main: "text-lg sm:text-xl",
    sub: "text-xs sm:text-sm",
    gap: "gap-0.5",
    tracking: "tracking-tight",
    aGlow: "drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]",
    cGlow: "drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]",
  },
  lg: {
    main: "text-3xl sm:text-4xl md:text-5xl",
    sub: "text-sm sm:text-base md:text-lg",
    gap: "gap-1",
    tracking: "tracking-tighter",
    aGlow: "drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]",
    cGlow: "drop-shadow-[0_0_12px_rgba(6,182,212,0.5)]",
  },
};

export default function Logo({ size = "md" }: LogoProps) {
  const cfg = sizeConfig[size];

  return (
    <div className={`flex items-baseline ${cfg.gap}`}>
      {/* "AC" in bold stylized letters — Atlas Core */}
      <span className={`flex items-baseline ${cfg.main} font-extrabold ${cfg.tracking}`}>
        {/* A — purple glow */}
        <span
          className={`inline-block ${cfg.aGlow}`}
          style={{
            background: "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #9333ea 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          A
        </span>

        {/* C — cyan glow */}
        <span
          className={`inline-block ${cfg.cGlow}`}
          style={{
            background: "linear-gradient(135deg, #06b6d4 0%, #22d3ee 40%, #a855f7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          C
        </span>
      </span>

      {/* Text label */}
      <span
        className={`${cfg.sub} font-bold ${cfg.tracking} text-gradient-atlas opacity-90`}
      >
        Atlas Core
      </span>
    </div>
  );
}
