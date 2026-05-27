"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { pageHeroImages } from "@/data/page-hero-images";

const row1 = [...pageHeroImages, ...pageHeroImages];
const row2 = [...pageHeroImages, ...pageHeroImages];

interface PageHeroProps {
  title: string;
  eyebrow: string;
  titleAccent?: string;
  scrollLabel?: string;
  variant?: "default" | "showcase";
}

export function PageHero({
  title,
  eyebrow,
  titleAccent,
  scrollLabel = "Scroll",
  variant = "default",
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isShowcaseVariant = variant === "showcase";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.44], [0, -40]);
  const heroOp = useTransform(scrollYProgress, [0, 0.36], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(metaRef.current, { opacity: 0, y: 14 });
      gsap.set(scrollRef.current, { opacity: 0 });

      gsap
        .timeline({ defaults: { ease: "power4.out" }, delay: 0.1 })
        .to(metaRef.current, { opacity: 1, y: 0, duration: 0.9 })
        .to(scrollRef.current, { opacity: 1, duration: 0.7 }, "-=0.4");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const carouselTransform = isShowcaseVariant
    ? "rotateX(15deg) rotateZ(7deg) translateY(132px)"
    : "rotateX(15deg) rotateZ(10deg) translateY(120px)";

  const carouselFilter = isShowcaseVariant
    ? "blur(8px) brightness(0.72) saturate(0.88)"
    : "blur(8px) brightness(0.7)";

  return (
    <>
      <style>{`
        @keyframes hero-scroll-left  { to   { transform: translateX(-50%) } }
        @keyframes hero-scroll-right { from { transform: translateX(-50%) } to { transform: translateX(0%) } }
      `}</style>
      <section
        ref={sectionRef}
        className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden antialiased [perspective:1100px] [transform-style:preserve-3d]"
      >
        {/* 3D carousel background — plain div, no Framer Motion overhead */}
        <div
          style={{
            transform: carouselTransform,
            opacity: isShowcaseVariant ? 0.2 : 0.4,
            filter: carouselFilter,
          }}
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none"
        >
          {isShowcaseVariant && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,56,59,0.035),transparent_54%)] z-[1]" />
          )}
          <div
            className={`absolute bottom-0 left-0 right-0 h-48 z-10 pointer-events-none ${isShowcaseVariant ? "bg-gradient-to-t from-black/45 to-transparent" : "bg-gradient-to-t from-black to-transparent"}`}
          />

          {/* CSS animation — compositor thread, zero JS per frame */}
          <div
            style={{ animation: "hero-scroll-left 35s linear infinite" }}
            className="flex items-stretch gap-5 mb-5 w-fit will-change-transform"
          >
            {row1.map((image, i) => (
              <div key={`r1-${i}`} className="flex-shrink-0">
                <div
                  style={{
                    width: "clamp(280px, 26vw, 420px)",
                    height: "clamp(190px, 18vw, 270px)",
                  }}
                  className={`relative overflow-hidden rounded-2xl ${isShowcaseVariant ? "border border-white/[0.05] shadow-[0_24px_80px_rgba(0,0,0,0.28)]" : "border border-white/[0.07]"}`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className={
                      isShowcaseVariant
                        ? "object-cover brightness-[0.56] saturate-[0.9]"
                        : "object-cover brightness-50"
                    }
                    sizes="420px"
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            style={{ animation: "hero-scroll-right 40s linear infinite" }}
            className="flex items-stretch gap-5 w-fit will-change-transform"
          >
            {row2.map((image, i) => (
              <div key={`r2-${i}`} className="flex-shrink-0">
                <div
                  style={{
                    width: "clamp(280px, 26vw, 420px)",
                    height: "clamp(190px, 18vw, 270px)",
                  }}
                  className={`relative overflow-hidden rounded-2xl ${isShowcaseVariant ? "border border-white/[0.05] shadow-[0_24px_80px_rgba(0,0,0,0.28)]" : "border border-white/[0.07]"}`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className={
                      isShowcaseVariant
                        ? "object-cover brightness-[0.56] saturate-[0.9]"
                        : "object-cover brightness-50"
                    }
                    sizes="420px"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <motion.div
          style={{ y: heroY, opacity: heroOp }}
          className="relative z-20 flex flex-col items-center text-center gap-6 px-5 sm:px-8"
        >
          <div ref={metaRef} className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-sans text-[9px] tracking-[0.45em] text-primary font-semibold">
              {eyebrow}
            </span>
            <span className="w-6 h-px bg-primary shrink-0" />
          </div>

          <h1
            className="font-title font-medium leading-[0.92] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}
          >
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
              duration={60}
              delay={600}
              showCursor={!titleAccent}
              cursorStyle="line"
              startOnView={false}
            >
              {title}
            </TypingAnimation>
            {titleAccent && (
              <TypingAnimation
                as="span"
                className="block font-title font-medium leading-[0.92] tracking-[-0.04em] bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D] bg-clip-text text-transparent"
                duration={60}
                delay={600 + title.length * 60}
                showCursor={true}
                cursorStyle="line"
                startOnView={false}
              >
                {titleAccent}
              </TypingAnimation>
            )}
          </h1>
        </motion.div>

        {/* Scroll indicator */}
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-0 right-0 z-20 flex flex-col items-center gap-3"
        >
          <span className="font-sans text-[9px] tracking-[0.3em] text-white/30">
            {scrollLabel}
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <defs>
                <linearGradient
                  id="page-hero-arrow-grad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FF1F2D" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FF1F2D" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                d="M6 9l8 8 8-8"
                stroke="url(#page-hero-arrow-grad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 15l8 8 8-8"
                stroke="url(#page-hero-arrow-grad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.4"
              />
            </svg>
          </motion.div>
        </div>
      </section>
    </>
  );
}
