"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const BG_STYLE_DARK = {
  zIndex: 0,
  background: [
    "radial-gradient(ellipse 72% 48% at 86% 8%, rgba(255,31,45,0.72) 0%, rgba(186,24,27,0.42) 36%, transparent 68%)",
    "radial-gradient(ellipse 62% 42% at 12% 0%, rgba(102,7,8,0.88) 0%, rgba(102,7,8,0.36) 42%, transparent 72%)",
    "radial-gradient(ellipse 48% 34% at 72% 76%, rgba(164,22,26,0.34) 0%, transparent 70%)",
    "linear-gradient(180deg, #161a1d 0%, #0b090a 48%, #0b090a 100%)",
  ].join(", "),
} as const;

const BG_STYLE_LIGHT = {
  zIndex: 0,
  background: [
    "radial-gradient(ellipse 72% 48% at 86% 8%, rgba(255,31,45,0.58) 0%, rgba(186,24,27,0.34) 38%, transparent 68%)",
    "radial-gradient(ellipse 62% 42% at 12% 0%, rgba(102,7,8,0.88) 0%, rgba(102,7,8,0.32) 42%, transparent 72%)",
    "linear-gradient(180deg, #161a1d 0%, #0b090a 50%, #0b090a 100%)",
  ].join(", "),
} as const;

const OVERLAY_DARK = {
  background:
    "linear-gradient(180deg, rgba(11,9,10,0.02) 0%, rgba(11,9,10,0.08) 55%, rgba(11,9,10,0.42) 100%)",
} as const;

const OVERLAY_LIGHT = {
  background:
    "linear-gradient(180deg, rgba(11,9,10,0.02) 0%, rgba(11,9,10,0.1) 55%, rgba(11,9,10,0.44) 100%)",
} as const;

const GRAIN_STYLE = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  backgroundRepeat: "repeat" as const,
  backgroundSize: "180px 180px",
} as const;

const CONTENT_Z = { zIndex: 1 } as const;

interface HeroCredoWrapperProps {
  children: React.ReactNode;
}

export function HeroCredoWrapper({ children }: HeroCredoWrapperProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <div className="relative w-full">
      <div
        className="fixed inset-0 pointer-events-none transform-gpu z-0"
        style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,31,45,0.34),transparent_34%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_12%,rgba(186,24,27,0.42),transparent_32%)]" />
        <div
          className="absolute inset-0"
          style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT}
        />
        <div
          className={`absolute inset-0 ${isDark ? "opacity-[0.03]" : "opacity-[0.018]"}`}
          style={GRAIN_STYLE}
        />
      </div>

      <div className="relative z-10" style={CONTENT_Z}>
        {children}
      </div>
    </div>
  );
}
