"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useTranslations } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText)
}

function VisionPanel({
  label,
  text,
  index,
  accentClass,
  dotClass,
  panelRef,
}: {
  label: string
  text: string
  index: string
  accentClass: string
  dotClass: string
  panelRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div ref={panelRef} className="relative">
      {/* Ghost index */}
      <div className="absolute -top-4 right-0 pointer-events-none select-none" aria-hidden>
        <span className="text-[12vw] md:text-[10vw] font-cygrotesk font-black text-white/[0.025] leading-none">
          {index}
        </span>
      </div>

      <div className="relative z-10 space-y-7">
        {/* Label row */}
        <div className="flex items-center gap-3">
          <div
            className={`w-5 h-5 rounded-full border flex items-center justify-center ${accentClass}`}
          >
            <div className={`w-2 h-2 rounded-full ${dotClass}`} />
          </div>
          <span
            className={`font-poppins text-[10px] tracking-[0.45em] uppercase font-bold ${accentClass.split(" ")[0]}`}
          >
            {label}
          </span>
        </div>

        {/* Big heading */}
        <h2 className="text-6xl md:text-8xl font-cygrotesk font-black text-white leading-none tracking-tighter uppercase">
          {label}
        </h2>

        {/* Description */}
        <p className="text-zinc-300 font-neue-haas text-lg md:text-xl leading-relaxed max-w-lg">
          {text}
        </p>
      </div>
    </div>
  )
}

export function AboutVision() {
  const t = useTranslations("About.vision")
  const sectionRef = useRef<HTMLElement>(null)
  const visionRef = useRef<HTMLDivElement>(null)
  const misionRef = useRef<HTMLDivElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLParagraphElement>(null)
  const quoteWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Eyebrow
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

      // Vertical divider draws downward
      gsap.from(dividerRef.current, {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.6,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      })

      // Vision panel: from left
      gsap.from(visionRef.current, {
        opacity: 0,
        x: -70,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: visionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      })

      // Mission panel: from right
      gsap.from(misionRef.current, {
        opacity: 0,
        x: 70,
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: misionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      })

      // Quote: word-by-word reveal
      if (quoteRef.current) {
        const split = new SplitText(quoteRef.current, { type: "words" })
        gsap.from(split.words, {
          opacity: 0,
          y: 24,
          stagger: 0.07,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: quoteWrapRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })

        // Line under quote
        gsap.from(".quote-line", {
          scaleX: 0,
          transformOrigin: "center",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: quoteWrapRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        })

        return () => split.revert()
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div ref={eyebrowRef} className="mb-20 flex items-center gap-4">
          <span className="w-12 h-px bg-primary shrink-0" />
          <span className="text-primary font-poppins text-[10px] tracking-[0.45em] uppercase font-semibold">
            {t("eyebrow")}
          </span>
        </div>

        {/* Two-panel grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-0">
          {/* Vertical divider */}
          <div
            ref={dividerRef}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
          />

          {/* VISION */}
          <div className="lg:pr-20">
            <VisionPanel
              panelRef={visionRef}
              label={t("visionLabel")}
              text={t("visionText")}
              index="01"
              accentClass="border-primary/50 text-primary"
              dotClass="bg-primary"
            />
          </div>

          {/* MISSION */}
          <div className="lg:pl-20">
            <VisionPanel
              panelRef={misionRef}
              label={t("misionLabel")}
              text={t("misionText")}
              index="02"
              accentClass="border-[#e87121]/50 text-[#e87121]"
              dotClass="bg-[#e87121]"
            />
          </div>
        </div>

        {/* Quote */}
        <div ref={quoteWrapRef} className="mt-28 pt-16 border-t border-white/[0.06] text-center space-y-6">
          <div className="quote-line h-px w-16 bg-primary/40 mx-auto" />
          <p
            ref={quoteRef}
            className="text-2xl md:text-4xl font-cygrotesk font-light text-zinc-300 italic tracking-tight"
          >
            &ldquo;{t("quote")}&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
