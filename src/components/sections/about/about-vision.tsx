"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useTranslations } from "next-intl";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/*
 Patrón Foudre 3 columnas:
 - Left: título sticky
 - Center: panel fijo con cartas que transicionan (Vision → Misión)
 - Right: descripción que cambia synced al scroll
*/

const PANELS = [
  {
    index: "01",
    labelKey: "visionLabel" as const,
    textKey: "visionText" as const,
    accent: "#FF1F2D",
  },
  {
    index: "02",
    labelKey: "misionLabel" as const,
    textKey: "misionText" as const,
    accent: "#FF1F2D",
  },
];

export function AboutVision() {
  const t = useTranslations("About.vision");
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const card0Ref = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const desc0Ref = useRef<HTMLDivElement>(null);
  const desc1Ref = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        // Eyebrow entrance
        gsap.from(eyebrowRef.current, {
          opacity: 0,
          x: -40,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });

        // Main scroll-driven timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });

        // Divider draws in
        gsap.set(dividerRef.current, {
          scaleY: 0,
          transformOrigin: "top center",
        });
        tl.to(
          dividerRef.current,
          {
            scaleY: 1,
            duration: 0.3,
            ease: "none",
          },
          0,
        );

        // Card 1 (Vision) — visible initially, fades out at midpoint
        gsap.set(card0Ref.current, { opacity: 1, y: 0, scale: 1 });
        gsap.set(card1Ref.current, { opacity: 0, y: 40, scale: 0.96 });
        gsap.set(desc0Ref.current, { opacity: 1, y: 0 });
        gsap.set(desc1Ref.current, { opacity: 0, y: 30 });

        // Phase 1: Vision card holds (0 → 0.4)
        // Phase 2: Crossfade Vision → Misión (0.4 → 0.6)
        tl.to(
          card0Ref.current,
          {
            opacity: 0,
            y: -30,
            scale: 0.96,
            duration: 0.2,
            ease: "none",
          },
          0.4,
        ).to(
          card1Ref.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.2,
            ease: "none",
          },
          0.4,
        );

        // Right side descriptions crossfade
        tl.to(
          desc0Ref.current,
          {
            opacity: 0,
            y: -20,
            duration: 0.2,
            ease: "none",
          },
          0.4,
        ).to(
          desc1Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: "none",
          },
          0.45,
        );

        // Phase 3: Quote reveals at end (0.7 → 0.9)
        gsap.set(quoteRef.current, { opacity: 0, y: 40 });
        tl.to(
          quoteRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: "none",
          },
          0.7,
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile: simple stagger
    mm.add("(max-width: 1023px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(eyebrowRef.current, {
          opacity: 0,
          x: -30,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: eyebrowRef.current, start: "top 88%" },
        });
        [card0Ref, card1Ref].forEach((ref) => {
          gsap.from(ref.current, {
            opacity: 0,
            y: 60,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: { trigger: ref.current, start: "top 82%" },
          });
        });
        gsap.from(quoteRef.current, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: quoteRef.current, start: "top 85%" },
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about-vision"
      ref={sectionRef}
      className="relative bg-transparent lg:h-[250vh]"
    >
      {/* Sticky viewport container */}
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-32 lg:py-0 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto w-full">
          {/* Eyebrow */}
          <div
            ref={eyebrowRef}
            className="mb-16 lg:mb-20 flex items-center gap-4"
          >
            <span className="w-12 h-px bg-primary shrink-0" />
            <span className="text-primary font-sans text-[10px] tracking-[0.45em] uppercase font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          {/* 3-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-12 lg:gap-0">
            {/* LEFT — Title (sticky on desktop) */}
            <div className="lg:pr-16">
              <h2
                ref={titleRef}
                className="text-5xl md:text-6xl lg:text-7xl font-title font-black text-white tracking-tighter leading-none uppercase"
              >
                {t("visionLabel")}
                <br />
                <span className="text-white/20">&</span>
                <br />
                {t("misionLabel")}
              </h2>
            </div>

            {/* CENTER — Vertical divider + fixed panel with cards */}
            <div className="hidden lg:flex flex-col items-center relative">
              <div
                ref={dividerRef}
                className="w-px h-full bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
              />
            </div>

            {/* RIGHT — Description panels + center cards */}
            <div className="lg:pl-16 space-y-12 lg:space-y-0">
              {/* Center cards stacked */}
              <div ref={centerRef} className="relative lg:mb-12">
                {PANELS.map((panel, i) => (
                  <div
                    key={panel.index}
                    ref={i === 0 ? card0Ref : card1Ref}
                    className={`${i === 1 ? "lg:absolute lg:inset-0" : ""} rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-8 lg:p-10`}
                  >
                    {/* Index + Label */}
                    <div className="flex items-center gap-4 mb-6">
                      <span
                        className="text-[11px] font-mono tracking-wider font-bold"
                        style={{ color: panel.accent }}
                      >
                        {panel.index}
                      </span>
                      <div
                        className="w-8 h-px"
                        style={{ backgroundColor: panel.accent }}
                      />
                      <span
                        className="font-sans text-[10px] tracking-[0.4em] uppercase font-bold"
                        style={{ color: panel.accent }}
                      >
                        {t(panel.labelKey)}
                      </span>
                    </div>

                    {/* Big heading inside card */}
                    <h3 className="text-3xl md:text-4xl font-title font-black text-white tracking-tighter leading-none uppercase mb-6">
                      {t(panel.labelKey)}
                    </h3>

                    {/* Description inside card (mobile) */}
                    <p className="lg:hidden text-zinc-400 font-sans text-base leading-relaxed">
                      {t(panel.textKey)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop: synced descriptions */}
              <div className="hidden lg:block relative min-h-[120px]">
                <div ref={desc0Ref}>
                  <p className="text-zinc-300 font-sans text-lg leading-relaxed max-w-md">
                    {t("visionText")}
                  </p>
                </div>
                <div ref={desc1Ref} className="absolute inset-0">
                  <p className="text-zinc-300 font-sans text-lg leading-relaxed max-w-md">
                    {t("misionText")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote — reveals at end of scroll */}
          <div
            ref={quoteRef}
            className="mt-20 lg:mt-24 pt-12 border-t border-white/[0.06] text-center"
          >
            <div className="w-16 h-px bg-primary/40 mx-auto mb-6" />
            <p className="text-2xl md:text-4xl font-title font-light text-zinc-300 tracking-tight">
              &ldquo;{t("quote")}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
