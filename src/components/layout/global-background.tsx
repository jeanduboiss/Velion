"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const BG_STYLE_DARK = {
  background: [
    "radial-gradient(ellipse 72% 48% at 86% 8%, rgba(255,31,45,0.72) 0%, rgba(186,24,27,0.42) 36%, transparent 68%)",
    "radial-gradient(ellipse 62% 42% at 12% 0%, rgba(102,7,8,0.88) 0%, rgba(102,7,8,0.36) 42%, transparent 72%)",
    "radial-gradient(ellipse 48% 34% at 72% 76%, rgba(164,22,26,0.34) 0%, rgba(102,7,8,0.12) 38%, transparent 70%)",
    "radial-gradient(ellipse 54% 40% at 16% 72%, rgba(22,26,29,0.9) 0%, transparent 64%)",
    "linear-gradient(180deg, #161a1d 0%, #0b090a 42%, #0b090a 100%)",
  ].join(", "),
} as const;

const BG_STYLE_LIGHT = {
  background: [
    "radial-gradient(ellipse 72% 48% at 86% 8%, rgba(255,31,45,0.58) 0%, rgba(186,24,27,0.34) 38%, transparent 68%)",
    "radial-gradient(ellipse 62% 42% at 12% 0%, rgba(102,7,8,0.88) 0%, rgba(102,7,8,0.32) 42%, transparent 72%)",
    "radial-gradient(ellipse 44% 32% at 72% 78%, rgba(164,22,26,0.26) 0%, transparent 68%)",
    "linear-gradient(180deg, #161a1d 0%, #0b090a 48%, #0b090a 100%)",
  ].join(", "),
} as const;

const OVERLAY_STYLE_DARK = {
  background:
    "linear-gradient(180deg, rgba(11,9,10,0.02) 0%, rgba(11,9,10,0.08) 48%, rgba(11,9,10,0.42) 100%)",
} as const;

const OVERLAY_STYLE_LIGHT = {
  background:
    "linear-gradient(180deg, rgba(11,9,10,0.02) 0%, rgba(11,9,10,0.1) 55%, rgba(11,9,10,0.44) 100%)",
} as const;

const GRAIN_STYLE = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  backgroundRepeat: "repeat" as const,
  backgroundSize: "180px 180px",
} as const;

export function GlobalBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isBlackMode, setIsBlackMode] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Monitor body attribute for background mode
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-background"
        ) {
          const mode = document.body.getAttribute("data-background");
          setIsBlackMode(mode === "black");
        }
      });
    });

    observer.observe(document.body, { attributes: true });

    // Initial check
    const initialMode = document.body.getAttribute("data-background");
    setIsBlackMode(initialMode === "black");

    return () => observer.disconnect();
  }, []);

  // Default to dark until mounted to avoid flash
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <div
      className={`fixed inset-0 z-[-1] pointer-events-none overflow-hidden transition-colors duration-700 ${isDark ? "bg-[#0B090A]" : "bg-[#161A1D]"} ${isBlackMode ? "!bg-[#0B090A]" : ""}`}
      style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
    >
      {!isBlackMode && (
        <>
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,31,45,0.34),transparent_34%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(186,24,27,0.42),transparent_32%)]" />
            <div
              className="absolute inset-0 z-0 pointer-events-none"
              style={isDark ? OVERLAY_STYLE_DARK : OVERLAY_STYLE_LIGHT}
              aria-hidden="true"
            />
          </div>

          {/* Film grain */}
          <div
            className={`absolute inset-0 z-[1] pointer-events-none transition-opacity duration-700 ${isDark ? "opacity-[0.03]" : "opacity-[0.015]"}`}
          >
            <div className="absolute inset-0" style={GRAIN_STYLE} />
          </div>

          <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(11,9,10,0.14)_0%,transparent_26%,transparent_74%,rgba(11,9,10,0.16)_100%)] transition-opacity duration-700 opacity-100" />
        </>
      )}
    </div>
  );
}
