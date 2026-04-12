"use client"

import { useTranslations } from "next-intl"
import { useRef, useEffect, useMemo } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutManifesto() {
  const t = useTranslations("About.manifesto")
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const wordsContainerRef = useRef<HTMLDivElement>(null)
  const accentRef = useRef<HTMLParagraphElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const wordRefs = useRef<HTMLSpanElement[]>([])

  const words = useMemo(() => t("content").split(" "), [t])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        !sectionRef.current ||
        !wordsContainerRef.current ||
        !accentRef.current ||
        !valuesRef.current
      )
        return

      const innerWords = wordRefs.current.filter(Boolean)
      if (innerWords.length === 0) return

      // Set initial states
      gsap.set(innerWords, { yPercent: 110 })
      gsap.set(accentRef.current, { opacity: 0, y: 30 })

      // Eyebrow reveal
      gsap.from(eyebrowRef.current, {
        opacity: 0,
        x: -30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: eyebrowRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })

      // Main timeline: word reveal + accent fade-in
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          pin: false,
        },
      })

      // Stagger word reveals (0% to ~70% of timeline)
      innerWords.forEach((word, i) => {
        tl.to(
          word,
          {
            yPercent: 0,
            duration: 0.1,
            ease: "none",
          },
          i * 0.08
        )
      })

      // Calculate when words finish
      const wordsEnd = innerWords.length * 0.08 + 0.1

      // Accent phrase fade in after words complete
      tl.to(
        accentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "none",
        },
        wordsEnd + 0.1
      )

      // Values grid: staggered fade-up after the sticky section
      gsap.from(".manifesto-value", {
        opacity: 0,
        y: 50,
        stagger: 0.18,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Values border-top line draw
      gsap.from(".values-border", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [words.length])

  return (
    <section
      ref={sectionRef}
      className="relative bg-transparent"
      style={{ height: "300vh" }}
    >
      {/* Sticky screen */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center px-6 md:px-16 lg:px-24"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Eyebrow */}
          <div ref={eyebrowRef} className="mb-12 md:mb-16 flex items-center gap-4">
            <span className="w-12 h-px bg-primary shrink-0" />
            <span className="text-primary font-poppins text-[10px] tracking-[0.45em] uppercase font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          {/* Main manifesto text with vertical word reveal */}
          <div ref={wordsContainerRef} className="max-w-5xl">
            <p className="text-4xl md:text-6xl lg:text-7xl font-cygrotesk font-bold tracking-tighter leading-tight text-white">
              {words.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="inline-flex overflow-hidden align-bottom"
                >
                  <span
                    ref={(el) => {
                      if (el) wordRefs.current[i] = el
                    }}
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {i < words.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </p>

            {/* Accent phrase */}
            <p
              ref={accentRef}
              className="mt-8 text-2xl md:text-3xl lg:text-4xl font-cygrotesk font-bold tracking-tight text-primary"
            >
              {t("accent")}
            </p>
          </div>
        </div>
      </div>

      {/* Values grid - positioned after the sticky scroll area */}
      <div
        ref={valuesRef}
        className="relative z-10 px-6 md:px-16 lg:px-24 pb-32 pt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="values-border h-px w-full bg-white/[0.06] mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {(
              [
                {
                  icon: "\u2192",
                  title: t("values.vision"),
                  desc: t("values.visionDesc"),
                },
                {
                  icon: "\u25C8",
                  title: t("values.precision"),
                  desc: t("values.precisionDesc"),
                },
                {
                  icon: "\u2726",
                  title: t("values.squad"),
                  desc: t("values.squadDesc"),
                },
              ] as const
            ).map(({ icon, title, desc }) => (
              <div key={title} className="manifesto-value space-y-4">
                <div className="w-11 h-11 rounded-xl bg-primary/[0.08] border border-primary/20 flex items-center justify-center text-primary text-base font-bold select-none">
                  {icon}
                </div>
                <h4 className="text-white font-cygrotesk font-bold uppercase tracking-widest text-xs">
                  {title}
                </h4>
                <p className="text-zinc-500 text-sm font-neue-haas leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
