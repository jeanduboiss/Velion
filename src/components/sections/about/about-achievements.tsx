"use client";

import { useTranslations } from "next-intl";
import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Counter({
  value,
  suffix = "",
  active,
}: {
  value: number;
  suffix?: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, value]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

const CARD_ROTATIONS = [-2, 1.5, -1, 2];

const CARD_STYLES = [
  { bg: "bg-[#0d0d0d]", border: "border-primary/20" },
  { bg: "bg-[#0f0a08]", border: "border-[#FF1F2D]/20" },
  { bg: "bg-[#0d0d0d]", border: "border-white/[0.08]" },
  { bg: "bg-[#0a0808]", border: "border-primary/20" },
];

const CARD_DESCRIPTIONS: Record<string, string> = {
  projects:
    "Plataformas, apps y sistemas construidos desde cero con arquitectura pensada para escalar.",
  clients:
    "Empresas que confian en nuestra ingenieria para impulsar su crecimiento digital.",
  years: "Iterando, aprendiendo y perfeccionando nuestro craft cada dia.",
  uptime:
    "Infraestructura resiliente con monitoreo 24/7 y respuesta inmediata.",
};

export function AboutAchievements() {
  const t = useTranslations("About.achievements");
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [activeCards, setActiveCards] = useState<Set<number>>(new Set());

  const activateCard = useCallback((index: number) => {
    setActiveCards((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  const stats = [
    { key: "projects", label: t("projects"), value: 48, suffix: "+" },
    { key: "clients", label: t("clients"), value: 25, suffix: "" },
    { key: "years", label: t("years"), value: 6, suffix: "" },
    { key: "uptime", label: t("uptime"), value: 99, suffix: ".9%" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title fade-out as first card approaches
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          opacity: 0,
          y: -60,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "15% top",
            scrub: true,
          },
        });
      }

      // Card entrance animations
      const cards = gsap.utils.toArray<HTMLElement>(".achievement-card");

      cards.forEach((card, i) => {
        // Initial state: slightly below and scaled down
        gsap.set(card, {
          opacity: 0,
          y: 80,
          scale: 0.92,
        });

        // Animate in when card reaches its sticky position
        ScrollTrigger.create({
          trigger: card,
          start: "top 75%",
          onEnter: () => {
            gsap.to(card, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              ease: "expo.out",
            });
            activateCard(i);
          },
          once: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activateCard]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-transparent"
      style={{ height: "400vh" }}
    >
      {/* Sticky title */}
      <div
        ref={titleRef}
        className="sticky top-[15vh] z-10 flex flex-col items-center px-6 pt-20 pb-16 pointer-events-none"
      >
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary/80 mb-4">
          Track Record
        </p>
        <h2 className="font-title text-5xl md:text-7xl font-bold text-white tracking-tighter text-center">
          Resultados que hablan
        </h2>
      </div>

      {/* Stacking cards container */}
      <div className="relative z-20 flex flex-col items-center gap-[30vh] px-6">
        {stats.map((stat, i) => (
          <div
            key={stat.key}
            className={`achievement-card sticky top-[20vh] w-full max-w-2xl rounded-2xl border ${CARD_STYLES[i].border} ${CARD_STYLES[i].bg} p-8 md:p-12 shadow-2xl shadow-black/40`}
            style={{
              transform: `rotate(${CARD_ROTATIONS[i]}deg)`,
              zIndex: 10 + i,
            }}
          >
            {/* Card number indicator */}
            <div className="absolute top-6 right-8 font-sans text-xs tracking-widest text-white/20">
              0{i + 1}
            </div>

            {/* Big stat number */}
            <div className="text-6xl md:text-8xl font-title font-bold text-white tracking-tighter leading-none mb-4">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                active={activeCards.has(i)}
              />
            </div>

            {/* Divider */}
            <div className="h-px w-16 bg-gradient-to-r from-primary/60 to-transparent mb-5" />

            {/* Label */}
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-white/50 mb-3">
              {stat.label}
            </p>

            {/* Description */}
            <p className="font-sans text-base md:text-lg text-white/40 leading-relaxed max-w-md">
              {CARD_DESCRIPTIONS[stat.key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
