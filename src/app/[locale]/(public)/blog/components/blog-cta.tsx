"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { useTranslations } from "next-intl";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

const NEXT_TOPICS = [
  "Performance Web",
  "Design Systems",
  "Arquitectura Cloud",
  "Producto Digital",
  "TypeScript Avanzado",
  "UI de Alto Impacto",
];

export function BlogCTA() {
  const t = useTranslations("BlogPage.cta");
  const params = useParams();
  const locale = (params?.locale as string) || "es";
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      let splitInstance: InstanceType<typeof SplitText> | null = null;

      /* Rule */
      gsap.from(".cta-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      /* Eyebrow */
      gsap.from(".cta-eyebrow", {
        opacity: 0,
        x: -20,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      /* Title SplitText */
      if (titleRef.current) {
        splitInstance = new SplitText(titleRef.current, {
          type: "words,chars",
        });
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 120,
          stagger: 0.02,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Button + tags */
      gsap.from([btnRef.current, tagsRef.current], {
        opacity: 0,
        y: 28,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: btnRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      /* Tags individual stagger */
      gsap.from(".next-tag", {
        opacity: 0,
        scale: 0.85,
        stagger: 0.07,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: tagsRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      return () => splitInstance?.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative px-5 sm:px-8 md:px-12 lg:px-16 pt-4 pb-32 md:pb-44 overflow-hidden bg-transparent"
    >
      {/* Glow background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50%] bg-gradient-to-t from-primary/10 via-primary/4 to-transparent pointer-events-none" />

      <div className="cta-rule h-px w-full bg-white/[0.07] mb-16" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div className="space-y-8">
          <div className="cta-eyebrow flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          <div className="overflow-hidden">
            <h2
              ref={titleRef}
              className="font-title font-black text-white leading-none tracking-tighter"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}
            >
              {t("title")}
            </h2>
          </div>

          <p className="font-sans text-zinc-400 text-[15px] leading-relaxed max-w-md">
            {t("subtitle")}
          </p>

          <div ref={btnRef}>
            <MagneticButton>
              <Link
                href={`/${locale}/contacto`}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-bold rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <span className="relative z-10 font-title uppercase tracking-widest text-sm">
                  {t("button")}
                </span>
                <ArrowUpRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Right: upcoming topics */}
        <div className="space-y-6">
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-zinc-600">
            {t("topicsLabel")}
          </p>
          <div ref={tagsRef} className="flex flex-wrap gap-3">
            {NEXT_TOPICS.map((topic) => (
              <span
                key={topic}
                className="next-tag font-sans text-[10px] tracking-[0.18em] uppercase text-zinc-400 border border-white/[0.08] px-4 py-2 rounded-full bg-white/[0.02] hover:border-white/20 hover:text-zinc-200 transition-all duration-200 cursor-default"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* Decorative counter */}
          <div className="pt-4 flex items-end gap-3">
            <span
              className="font-title font-black text-white/[0.06] leading-none select-none"
              style={{ fontSize: "clamp(4rem, 8vw, 7rem)" }}
              aria-hidden
            >
              +{NEXT_TOPICS.length}
            </span>
            <span className="font-sans text-zinc-700 text-sm pb-3">
              temas confirmados
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
