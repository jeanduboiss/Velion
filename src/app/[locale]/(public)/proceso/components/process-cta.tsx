"use client"

import { useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { useLocale } from "next-intl"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MagneticButton } from "@/components/motion/magnetic-button"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

const METRICS = [
  { value: "4",    label: "Fases definidas",        accent: "text-primary" },
  { value: "100%", label: "Transparencia total",    accent: "text-amber-400" },
  { value: "2+",   label: "Años perfeccionándolo",  accent: "text-sky-400" },
  { value: "0",    label: "Sorpresas negativas",    accent: "text-emerald-400" },
]

export function ProcessCTA() {
  const t      = useTranslations("home.process.cta")
  const locale = useLocale()

  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const btnRef     = useRef<HTMLDivElement>(null)
  const statsRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      /* Rule */
      gsap.from(".proc-cta-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      /* Eyebrow */
      gsap.from(".proc-cta-eyebrow", {
        opacity: 0,
        x: -20,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      })

      /* Title SplitText */
      if (titleRef.current) {
        splitInstance = new SplitText(titleRef.current, { type: "words,chars" })
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 120,
          stagger: 0.018,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      /* Stats */
      gsap.from(".proc-cta-stat", {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })

      /* Button */
      gsap.from(btnRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: btnRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)

    return () => {
      splitInstance?.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 pt-0 pb-32 md:pb-44 overflow-hidden bg-transparent"
    >
      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[55%] bg-gradient-to-t from-primary/10 via-primary/[0.03] to-transparent pointer-events-none" />

      <div className="proc-cta-rule h-px w-full bg-white/[0.07] mb-16" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left: text + CTA */}
        <div className="space-y-8">
          <div className="proc-cta-eyebrow flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          <div className="overflow-hidden">
            <h2
              ref={titleRef}
              className="font-cygrotesk font-black text-white leading-none tracking-tighter"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 5rem)" }}
            >
              {t("title")}{" "}
              <em className="not-italic font-black text-primary">
                {t("titleAccent")}
              </em>{" "}
              <em className="not-italic italic font-light text-zinc-500">
                {t("titleSuffix")}
              </em>
            </h2>
          </div>

          <p className="font-neue-haas text-zinc-400 text-[15px] leading-relaxed max-w-md">
            {t("description")}
          </p>

          <div ref={btnRef}>
            <MagneticButton strength={0.4}>
              <Link
                href={`/${locale}/contacto`}
                className="group relative inline-flex items-center gap-3 px-9 py-5 bg-primary text-white font-bold rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <span className="relative z-10 font-cygrotesk uppercase tracking-widest text-sm">
                  {t("button")}
                </span>
                <ArrowUpRight className="relative z-10 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Right: process metrics */}
        <div ref={statsRef} className="space-y-8">
          <p className="font-poppins text-[9px] tracking-[0.4em] uppercase text-zinc-600">
            El proceso en números
          </p>

          <div className="grid grid-cols-2 gap-6">
            {METRICS.map(({ value, label, accent }) => (
              <div
                key={label}
                className="proc-cta-stat p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] space-y-2"
              >
                <span
                  className={`font-cygrotesk font-black leading-none block ${accent}`}
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                >
                  {value}
                </span>
                <span className="font-poppins text-[9px] tracking-[0.2em] uppercase text-zinc-600 block">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
