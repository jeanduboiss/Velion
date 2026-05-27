"use client";

import { useRef, useState, useCallback, useEffect, memo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { ArrowUpRight } from "lucide-react";

// Plugins GSAP registrados centralmente en lenis-provider.tsx

/* ─── Icon sources (same CDNs as tech-stack.tsx) ─── */

const CDN = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons";
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

type StackItem = {
  name: string;
  src: string;
  color?: string;
  useImg?: boolean;
};
type MemberStack = {
  name: string;
  roleKey: "jean" | "lucas" | "fernando" | "juan";
  items: StackItem[];
};

/* ─── Stacks por miembro ─── */

const MEMBER_STACKS: MemberStack[] = [
  {
    name: "Jean",
    roleKey: "jean",
    items: [
      {
        name: "TypeScript",
        src: `${DEV}/typescript/typescript-original.svg`,
        useImg: true,
      },
      { name: "React", src: `${DEV}/react/react-original.svg`, useImg: true },
      { name: "Next.js", src: `${CDN}/nextdotjs.svg`, color: "#FFFFFF" },
      {
        name: "Supabase",
        src: `${DEV}/supabase/supabase-original.svg`,
        useImg: true,
      },
      {
        name: "Node.js",
        src: `${DEV}/nodejs/nodejs-original.svg`,
        useImg: true,
      },
      {
        name: "Docker",
        src: `${DEV}/docker/docker-original.svg`,
        useImg: true,
      },
      {
        name: "AWS",
        src: `${DEV}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
        useImg: true,
      },
      { name: "GitHub", src: `${CDN}/github.svg`, color: "#FFFFFF" },
      { name: "Prisma", src: `${CDN}/prisma.svg`, color: "#FFFFFF" },
    ] as StackItem[],
  },
  {
    name: "Lucas",
    roleKey: "lucas",
    items: [
      { name: "React", src: `${DEV}/react/react-original.svg`, useImg: true },
      { name: "Next.js", src: `${CDN}/nextdotjs.svg`, color: "#FFFFFF" },
      { name: "Three.js", src: `${CDN}/threedotjs.svg`, color: "#FFFFFF" },
      { name: "GSAP", src: `${CDN}/greensock.svg`, color: "#88CE02" },
      { name: "Tailwind", src: `${CDN}/tailwindcss.svg`, color: "#06B6D4" },
      { name: "Figma", src: `${DEV}/figma/figma-original.svg`, useImg: true },
      { name: "Flutter", src: `${CDN}/flutter.svg`, color: "#02569B" },
      {
        name: "TypeScript",
        src: `${DEV}/typescript/typescript-original.svg`,
        useImg: true,
      },
      { name: "Framer", src: `${CDN}/framer.svg`, color: "#0055FF" },
    ] as StackItem[],
  },
  {
    name: "Fernando",
    roleKey: "fernando",
    items: [
      {
        name: "Analytics",
        src: `${CDN}/googleanalytics.svg`,
        color: "#E37400",
      },
      { name: "SEO", src: `${CDN}/google.svg`, color: "#4285F4" },
      { name: "Meta Ads", src: `${CDN}/meta.svg`, color: "#0081FB" },
      { name: "Notion", src: `${CDN}/notion.svg`, color: "#FFFFFF" },
      { name: "Slack", src: `${CDN}/slack.svg`, color: "#4A154B" },
      { name: "HubSpot", src: `${CDN}/hubspot.svg`, color: "#FF7A59" },
      { name: "Mailchimp", src: `${CDN}/mailchimp.svg`, color: "#FFE01B" },
      { name: "Stripe", src: `${CDN}/stripe.svg`, color: "#635BFF" },
      { name: "Zapier", src: `${CDN}/zapier.svg`, color: "#FF4A00" },
    ] as StackItem[],
  },
  {
    name: "Juan",
    roleKey: "juan",
    items: [
      { name: "Figma", src: `${DEV}/figma/figma-original.svg`, useImg: true },
      {
        name: "Photoshop",
        src: `${DEV}/photoshop/photoshop-original.svg`,
        useImg: true,
      },
      {
        name: "Illustrator",
        src: `${DEV}/illustrator/illustrator-original.svg`,
        useImg: true,
      },
      {
        name: "After Effects",
        src: `${DEV}/aftereffects/aftereffects-original.svg`,
        useImg: true,
      },
      {
        name: "Premiere",
        src: `${DEV}/premierepro/premierepro-original.svg`,
        useImg: true,
      },
      {
        name: "Blender",
        src: `${DEV}/blender/blender-original.svg`,
        useImg: true,
      },
      { name: "Canva", src: `${CDN}/canva.svg`, color: "#00C4CC" },
      { name: "Framer", src: `${CDN}/framer.svg`, color: "#0055FF" },
      { name: "Webflow", src: `${CDN}/webflow.svg`, color: "#4353FF" },
    ] as StackItem[],
  },
];

/* ─── Arc layout ─── */

const ARC_LAYOUT = [
  { leftPct: 48, topPx: -200, size: 75 },
  { leftPct: 59, topPx: -240, size: 80 },
  { leftPct: 71, topPx: -220, size: 95 },
  { leftPct: 83, topPx: -140, size: 105 },
  { leftPct: 91, topPx: 0, size: 115 },
  { leftPct: 83, topPx: 140, size: 105 },
  { leftPct: 71, topPx: 250, size: 95 },
  { leftPct: 59, topPx: 300, size: 80 },
  { leftPct: 48, topPx: 280, size: 75 },
];

function getOpacity(i: number, total: number): number {
  if (i === 0 || i === total - 1) return 0.15;
  if (i === 1 || i === total - 2) return 0.4;
  return 1;
}

/* ─── Icon renderer ─── */

const StackIcon = memo(function StackIcon({
  item,
  size,
}: {
  item: StackItem;
  size: number;
}) {
  const iconSize = Math.round(size * 0.55);
  if (item.useImg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.src}
        alt={item.name}
        width={iconSize}
        height={iconSize}
        className="object-contain"
        loading="lazy"
      />
    );
  }
  return (
    <div
      style={{
        width: iconSize,
        height: iconSize,
        WebkitMaskImage: `url(${item.src})`,
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskImage: `url(${item.src})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        backgroundColor: item.color || "#fff",
      }}
    />
  );
});

/* ─── Component ─── */

export function AboutStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const locale = useLocale();
  const t = useTranslations("About.stack");

  const [activeMember, setActiveMember] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const orbitOffsetRef = useRef(0);

  const activeMemberRef = useRef(0);

  // Swap icon layers via GSAP only (no React re-render for circles)
  const swapLayers = useCallback((fromIdx: number, toIdx: number) => {
    if (!sectionRef.current) return;
    const fromLayers = sectionRef.current.querySelectorAll(
      `.member-layer-${fromIdx}`,
    );
    const toLayers = sectionRef.current.querySelectorAll(
      `.member-layer-${toIdx}`,
    );
    gsap.to(fromLayers, { opacity: 0, duration: 0.4, ease: "power2.in" });
    gsap.to(toLayers, {
      opacity: 1,
      duration: 0.4,
      delay: 0.2,
      ease: "power2.out",
    });
  }, []);

  // Navigate to a member
  const goToMember = useCallback(
    (index: number) => {
      const newIdx =
        ((index % MEMBER_STACKS.length) + MEMBER_STACKS.length) %
        MEMBER_STACKS.length;
      const prevIdx = activeMemberRef.current;
      if (newIdx === prevIdx) return;

      activeMemberRef.current = newIdx;

      // Animate name transition
      if (nameRef.current) {
        gsap.to(nameRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            setActiveMember(newIdx);
            gsap.fromTo(
              nameRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
            );
          },
        });
      }

      if (roleRef.current) {
        gsap.to(roleRef.current, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            gsap.to(roleRef.current, { opacity: 1, duration: 0.3, delay: 0.1 });
          },
        });
      }

      // Swap icon layers (no DOM remount)
      swapLayers(prevIdx, newIdx);

      // Reset auto-rotate timer
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        goToMember(activeMemberRef.current + 1);
      }, 5000);
    },
    [swapLayers],
  );

  // Auto-rotate on mount
  useEffect(() => {
    timerRef.current = setInterval(() => {
      goToMember(activeMemberRef.current + 1);
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [goToMember]);

  // Status cycling — re-initializes when member changes so GSAP targets fresh DOM nodes
  useEffect(() => {
    if (!statusRef.current) return;
    const items =
      statusRef.current.querySelectorAll<HTMLElement>(".status-item");
    if (items.length <= 1) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items[0], { opacity: 1, y: 0 });
      gsap.set(Array.from(items).slice(1), { opacity: 0 });
      return;
    }

    let cur = 0;
    gsap.set(items, { opacity: 0, y: 8 });
    gsap.set(items[0], { opacity: 1, y: 0 });

    const cycle = () => {
      const prev = cur;
      cur = (cur + 1) % items.length;
      gsap.to(items[prev], { opacity: 0, y: -8, duration: 0.3 });
      gsap.fromTo(
        items[cur],
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, delay: 0.15 },
      );
    };

    const id = setInterval(cycle, 3000);
    return () => {
      clearInterval(id);
      gsap.killTweensOf(items);
    };
  }, [activeMember]);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Initial entrance
        const circles = sectionRef.current!.querySelectorAll(".stack-circle");
        circles.forEach((circle, i) => {
          const target = parseFloat(
            (circle as HTMLElement).dataset.opacity || "1",
          );
          gsap.fromTo(
            circle,
            { opacity: 0, scale: 0.5 },
            {
              opacity: target,
              scale: 1,
              duration: 0.7,
              delay: i * 0.04,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 55%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        // Logo & pill entrance
        gsap.fromTo(
          ".stack-logo, .stack-logo-inner",
          { opacity: 0, scale: 0.5 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 55%",
              toggleActions: "play none none none",
            },
          },
        );

        // Text entrance
        gsap.fromTo(
          ".stack-text",
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 55%",
              toggleActions: "play none none none",
            },
          },
        );

        // Particles
        const particles =
          sectionRef.current!.querySelectorAll(".stack-particle");
        particles.forEach((p, i) => {
          gsap.to(p, {
            opacity: 0.05 + Math.random() * 0.2,
            scale: 1 + Math.random() * 0.5,
            duration: 2 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            delay: i * 0.3,
            ease: "sine.inOut",
          });
        });

        // Orbital rotation of icons
        const orbitCircles = Array.from(
          sectionRef.current!.querySelectorAll(".stack-circle"),
        ) as HTMLElement[];
        const totalPositions = ARC_LAYOUT.length;

        const rotateOrbit = () => {
          orbitOffsetRef.current =
            (orbitOffsetRef.current + 1) % totalPositions;

          orbitCircles.forEach((circle, i) => {
            const prevIdx =
              (i + orbitOffsetRef.current - 1 + totalPositions) %
              totalPositions;
            const targetIdx = (i + orbitOffsetRef.current) % totalPositions;
            const pos = ARC_LAYOUT[targetIdx];
            const opacity = getOpacity(targetIdx, totalPositions);
            const crossingGap =
              (prevIdx === totalPositions - 1 && targetIdx === 0) ||
              (prevIdx === 0 && targetIdx === totalPositions - 1);

            if (crossingGap) {
              gsap.to(circle, {
                opacity: 0,
                scale: 0.5,
                duration: 0.4,
                ease: "power2.in",
                onComplete: () => {
                  gsap.set(circle, {
                    left: `${pos.leftPct}%`,
                    top: `calc(50% + ${pos.topPx}px)`,
                    width: pos.size,
                    height: pos.size,
                  });
                  gsap.to(circle, {
                    opacity,
                    scale: 1,
                    duration: 0.6,
                    ease: "power2.out",
                  });
                },
              });
            } else {
              gsap.to(circle, {
                left: `${pos.leftPct}%`,
                top: `calc(50% + ${pos.topPx}px)`,
                width: pos.size,
                height: pos.size,
                opacity,
                duration: 1,
                ease: "power2.inOut",
              });
            }
          });
        };

        const orbitInterval = setInterval(rotateOrbit, 3000);

        return () => clearInterval(orbitInterval);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const circles = sectionRef.current!.querySelectorAll(".stack-circle");
        circles.forEach((c) =>
          gsap.set(c, {
            opacity: parseFloat((c as HTMLElement).dataset.opacity || "1"),
            scale: 1,
          }),
        );
        gsap.set(".stack-text, .stack-logo, .stack-logo-inner", {
          opacity: 1,
          x: 0,
          scale: 1,
        });
      });
    },
    { scope: sectionRef },
  );

  const member = MEMBER_STACKS[activeMember];
  const currentItems = member.items;

  return (
    <section
      id="about-stack"
      ref={sectionRef}
      className="relative pt-64 md:pt-80 pb-72 md:pb-96 lg:pb-[28rem] px-5 sm:px-8 md:px-12 lg:px-16 bg-transparent overflow-visible"
    >
      {/* Glow */}
      <div className="pointer-events-none absolute top-1/3 right-[15%] w-[500px] h-[500px] rounded-full bg-[#FF1F2D] opacity-[0.03] blur-[120px]" />

      <div className="mx-auto max-w-7xl relative">
        {/* Text — left side */}
        <div className="stack-text relative z-10 max-w-[30vw] min-w-[300px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-5 h-[1px] bg-[#FF1F2D]" />
            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FF1F2D]">
              {t("eyebrow")}
            </span>
          </div>

          {/* Title with arrows */}
          <div className="flex items-center gap-4 mb-3">
            <button
              onClick={() => goToMember(activeMember - 1)}
              aria-label={t("prevMember")}
              className="w-10 h-10 rounded-full border border-white/[0.1] bg-white/[0.03] flex items-center justify-center text-white/40 hover:text-[#FF1F2D] hover:border-[#FF1F2D]/30 transition-colors shrink-0"
            >
              <CaretLeft size={18} weight="bold" />
            </button>

            <h2
              className="font-title text-white leading-tight tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
            >
              {t("titlePrefix")}{" "}
              <span
                ref={nameRef}
                className="font-sans bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D] bg-clip-text text-transparent inline-block"
              >
                {member.name}
              </span>
            </h2>

            <button
              onClick={() => goToMember(activeMember + 1)}
              aria-label={t("nextMember")}
              className="w-10 h-10 rounded-full border border-white/[0.1] bg-white/[0.03] flex items-center justify-center text-white/40 hover:text-[#FF1F2D] hover:border-[#FF1F2D]/30 transition-colors shrink-0"
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>

          {/* Role */}
          <p
            ref={roleRef}
            className="font-sans text-[12px] tracking-[0.2em] uppercase text-[#FF1F2D]/60 mb-8"
          >
            {t(`roles.${member.roleKey}`)}
          </p>

          {/* Description */}
          <p className="font-sans text-base md:text-lg text-white/45 leading-relaxed mb-10">
            {t("description")}
          </p>

          <Link href={`/${locale}/servicios`}>
            <motion.div
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              variants={{
                rest: { scale: 1, boxShadow: "0 0 0px 0px rgba(194,33,15,0)" },
                hover: {
                  scale: 1.03,
                  boxShadow: "0 8px 28px 0px rgba(194,33,15,0.45)",
                },
                tap: { scale: 0.97 },
              }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="group/btn relative h-12 px-7 rounded-xl flex items-center gap-2.5 bg-primary overflow-hidden cursor-pointer w-fit"
            >
              <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
              <span className="relative z-10 text-[14px] font-semibold text-white">
                {t("cta")}
              </span>
              <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
            </motion.div>
          </Link>

          {/* Member dots */}
          <div className="flex items-center gap-2 mt-8">
            {MEMBER_STACKS.map((m, i) => (
              <button
                key={m.name}
                onClick={() => goToMember(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeMember ? "bg-[#FF1F2D] w-6" : "bg-white/20 hover:bg-white/40"}`}
              />
            ))}
          </div>

          {/* Status cycling */}
          <div ref={statusRef} className="mt-8 relative h-6">
            {member.items.slice(0, 6).map((item, i) => (
              <div
                key={`${member.name}-${i}`}
                className="status-item absolute inset-0 flex items-center gap-2.5"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[13px] text-white/35 font-sans">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Arc — desktop only */}
        <div className="hidden lg:block">
          {/* Particles */}
          {[
            { x: "42%", y: "calc(50% - 180px)", s: 3 },
            { x: "70%", y: "calc(50% - 280px)", s: 2 },
            { x: "85%", y: "calc(50% - 150px)", s: 4 },
            { x: "52%", y: "calc(50% + 200px)", s: 2 },
            { x: "83%", y: "calc(50% + 260px)", s: 3 },
            { x: "45%", y: "calc(50% + 100px)", s: 2 },
            { x: "72%", y: "calc(50% + 180px)", s: 3 },
            { x: "63%", y: "calc(50% - 100px)", s: 2 },
          ].map((p, i) => (
            <div
              key={`particle-${i}`}
              className="absolute rounded-full bg-white/[0.15] pointer-events-none stack-particle"
              style={{ left: p.x, top: p.y, width: p.s, height: p.s }}
            />
          ))}

          {/* Center pill box */}
          <div
            className="stack-logo absolute z-5 border border-white/[0.06] bg-white/[0.02] pointer-events-none"
            style={{
              left: "calc(66% - 66px)",
              top: "calc(50% - 66px)",
              width: "calc(91% - 66% + 66px + 66px)",
              height: 132,
              borderRadius: 66,
              opacity: 0,
            }}
          />

          {/* Velion logo with glow ring */}
          <div
            className="stack-logo-inner absolute flex items-center justify-center z-20"
            style={{
              left: "66%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 115,
              height: 115,
              opacity: 0,
            }}
          >
            <div
              className="absolute inset-[-3px] rounded-full animate-spin pointer-events-none"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0%, #FF1F2D 25%, transparent 50%, #FF1F2D 75%, transparent 100%)",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
                animationDuration: "4s",
              }}
            />
            <div className="absolute inset-0 rounded-full border border-[#FF1F2D]/20" />
            <div className="absolute inset-0 rounded-full bg-[#FF1F2D]/[0.06]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logos/Velion-03.svg"
              alt="Velion"
              className="relative z-10 w-16 h-16 brightness-0 invert"
            />
          </div>

          {/* Arc circles — all member layers pre-rendered, only active visible */}
          {ARC_LAYOUT.map((pos, i) => {
            const opacity = getOpacity(i, ARC_LAYOUT.length);
            return (
              <div
                key={i}
                className="stack-circle absolute"
                data-opacity={opacity}
                style={{
                  left: `${pos.leftPct}%`,
                  top: `calc(50% + ${pos.topPx}px)`,
                  width: pos.size,
                  height: pos.size,
                  transform: "translate(-50%, -50%)",
                  opacity: 0,
                }}
              >
                <div className="w-full h-full rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center relative overflow-hidden">
                  {MEMBER_STACKS.map((member, mIdx) => {
                    const item = member.items[i % member.items.length];
                    return (
                      <div
                        key={mIdx}
                        className={`absolute inset-0 flex items-center justify-center member-layer-${mIdx}`}
                        style={{ opacity: mIdx === 0 ? 1 : 0 }}
                      >
                        <StackIcon item={item} size={pos.size} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet grid */}
        <div className="hidden md:grid lg:hidden grid-cols-5 gap-6 mt-16">
          {currentItems.slice(0, 10).map((item) => (
            <div
              key={item.name}
              className="stack-circle flex flex-col items-center gap-3"
            >
              <div className="w-20 h-20 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center">
                <StackIcon item={item} size={80} />
              </div>
              <span className="text-[11px] text-white/40 font-sans">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile scroll */}
        <div
          className="flex gap-5 overflow-x-auto pb-4 md:hidden mt-12 -mx-5 px-5"
          style={{ scrollbarWidth: "none" }}
        >
          {currentItems.slice(0, 8).map((item) => (
            <div
              key={item.name}
              className="stack-circle shrink-0 flex flex-col items-center gap-2.5"
            >
              <div
                className="rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center"
                style={{ width: 72, height: 72 }}
              >
                <StackIcon item={item} size={72} />
              </div>
              <span className="text-[11px] text-white/40 font-sans whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
