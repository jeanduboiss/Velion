"use client";

import { useEffect } from "react";

const GRAIN_STYLE = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  backgroundRepeat: "repeat" as const,
  backgroundSize: "180px 180px",
} as const;

export function ShowcaseStaticBackground() {
  useEffect(() => {
    const previousMode = document.body.getAttribute("data-background");
    document.body.setAttribute("data-background", "black");

    return () => {
      if (previousMode) {
        document.body.setAttribute("data-background", previousMode);
        return;
      }

      document.body.removeAttribute("data-background");
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[#0B090A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_72%_48%_at_86%_8%,rgba(255,31,45,0.72)_0%,rgba(186,24,27,0.42)_36%,transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_42%_at_12%_0%,rgba(102,7,8,0.88)_0%,rgba(102,7,8,0.36)_42%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_34%_at_72%_76%,rgba(164,22,26,0.34)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,31,45,0.34),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,9,10,0.02)_0%,rgba(11,9,10,0.08)_48%,rgba(11,9,10,0.42)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(11,9,10,0.12)_70%,rgba(11,9,10,0.32)_100%)]" />

      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={GRAIN_STYLE} />
      </div>
    </div>
  );
}
