"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { blogPosts } from "@/data/blog-posts";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

/* ─── Hero ─── */
export function BlogPortfolioHero({
  namespace = "BlogPage.hero",
}: {
  namespace?: string;
}) {
  const t = useTranslations(namespace as Parameters<typeof useTranslations>[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.44], [0, -40]);
  const heroOp = useTransform(scrollYProgress, [0, 0.36], [1, 0]);

  // Carrusel infinito: duplicamos los artículos para un bucle fluido
  const carouselPosts = [
    ...blogPosts,
    ...blogPosts,
    ...blogPosts,
    ...blogPosts,
  ];
  const row1 = carouselPosts.slice(0, 8);
  const row2 = carouselPosts.slice(4, 12);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(metaRef.current, { opacity: 0, x: -20 });
      gsap.set(statsRef.current, { opacity: 0, y: 24 });
      gsap.set(scrollRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.1,
      });

      tl.to(metaRef.current, { opacity: 1, x: 0, duration: 0.9 })
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.6")
        .to(scrollRef.current, { opacity: 1, duration: 0.7 }, "-=0.4");
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex flex-col pt-48 pb-20 overflow-hidden antialiased [perspective:1100px] [transform-style:preserve-3d]"
    >
      {/* ── 3D carrusel background (Estatico con Blur Atmosférico) ── */}
      <motion.div
        style={{
          rotateX: 15,
          rotateZ: 10,
          opacity: 0.4,
          translateY: -20,
          filter: "blur(8px) brightness(0.7)",
        }}
        className="absolute top-0 left-0 right-0 z-0 pointer-events-none"
      >
        {/* Row 1: Left to Right */}
        <motion.div
          animate={{ x: ["-25%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex flex-row-reverse items-stretch gap-5 mb-5 w-fit"
        >
          {row1.map((p, i) => (
            <div key={`r1-${i}`} className="flex-shrink-0">
              <div
                style={{
                  width: "clamp(280px, 26vw, 420px)",
                  height: "clamp(190px, 18vw, 270px)",
                }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.07]"
              >
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover brightness-50"
                    sizes="420px"
                  />
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2: Right to Left */}
        <motion.div
          animate={{ x: ["0%", "-25%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex flex-row items-stretch gap-5 w-fit"
        >
          {row2.map((p, i) => (
            <div key={`r2-${i}`} className="flex-shrink-0">
              <div
                style={{
                  width: "clamp(280px, 26vw, 420px)",
                  height: "clamp(190px, 18vw, 270px)",
                }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.07]"
              >
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover brightness-50"
                    sizes="420px"
                  />
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Header ── */}
      <motion.div
        style={{ y: heroY, opacity: heroOp }}
        className="relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pb-20 lg:pb-24"
      >
        {/* Left: heading */}
        <div className="flex flex-col gap-6">
          <div ref={metaRef} className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          <h1
            className="font-title font-medium leading-[0.92] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
          >
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
              duration={60}
              delay={600}
              showCursor={false}
              startOnView={false}
            >
              {t("headlineLine1")}
            </TypingAnimation>
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-sans font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent"
              duration={60}
              delay={600 + (t("headlineLine1")?.length || 0) * 60}
              showCursor={false}
              startOnView={false}
            >
              {t("headlineLine2")}
            </TypingAnimation>
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-sans font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent"
              duration={60}
              delay={
                600 +
                ((t("headlineLine1")?.length || 0) +
                  (t("headlineLine2")?.length || 0)) *
                  60
              }
              showCursor={true}
              cursorStyle="line"
              startOnView={false}
            >
              {t("headlineLine3")}
            </TypingAnimation>
          </h1>

          {/* Scroll hint */}
          <div ref={scrollRef} className="flex items-center gap-3 mt-4">
            <div className="relative w-px h-10 bg-white/[0.07] overflow-hidden">
              <motion.div
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 w-full h-1/2 bg-primary"
              />
            </div>
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-white">
              {t("scrollCta")}
            </span>
          </div>
        </div>

        {/* Right: Description + stats */}
        <div
          ref={statsRef}
          className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1"
        >
          <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans">
            {t("subtitle")}{" "}
            <span className="text-white/80">{t("subtitleHighlight")}</span>
          </p>

          <div className="flex items-center gap-10">
            {[
              { v: `${blogPosts.length}+`, k: t("stats.articles") },
              { v: "100%", k: t("stats.value") },
              { v: t("stats.frequencyValue"), k: t("stats.frequency") },
            ].map(({ v, k }) => (
              <div key={k} className="flex flex-col gap-0.5 lg:items-end">
                <span
                  className="font-title font-black text-white tracking-tighter leading-none"
                  style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
                >
                  {v}
                </span>
                <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-zinc-600">
                  {k}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
