"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

interface Step {
  mainHeading: string
  subHeading: string
  description: string
  expandedSections: Array<{ heading: string; body: string }>
}

const STEP_CONFIG = [
  {
    text:   "text-primary",
    border: "border-primary/30",
    pill:   "bg-primary/10",
    glow:   "bg-primary/20",
    dot:    "bg-primary",
    color:  "#c2210f",
  },
  {
    text:   "text-amber-400",
    border: "border-amber-400/30",
    pill:   "bg-amber-400/10",
    glow:   "bg-amber-400/20",
    dot:    "bg-amber-400",
    color:  "#fbbf24",
  },
  {
    text:   "text-sky-400",
    border: "border-sky-400/30",
    pill:   "bg-sky-400/10",
    glow:   "bg-sky-400/20",
    dot:    "bg-sky-400",
    color:  "#38bdf8",
  },
  {
    text:   "text-emerald-400",
    border: "border-emerald-400/30",
    pill:   "bg-emerald-400/10",
    glow:   "bg-emerald-400/20",
    dot:    "bg-emerald-400",
    color:  "#34d399",
  },
]

/* ─── Individual step row ─── */
function StepRow({ step, index }: { step: Step; index: number }) {
  const rowRef   = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const arcRef   = useRef<SVGCircleElement>(null)
  const reversed = index % 2 !== 0
  const cfg      = STEP_CONFIG[index]
  const numLabel = (index + 1).toString().padStart(2, "0")

  /* Arc progress: step 1 = 25%, step 2 = 50%, etc. */
  const arcProgress  = ((index + 1) / 4)
  const arcCircumference = 283
  const arcFinalOffset   = arcCircumference - arcCircumference * arcProgress

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      /* Top rule */
      gsap.from(`.step-rule-${index}`, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      /* Visual panel clip-path reveal */
      const clipFrom = reversed
        ? "inset(0 0 0 100% round 20px)"
        : "inset(0 100% 0 0 round 20px)"

      gsap.fromTo(
        `.step-visual-${index}`,
        { clipPath: clipFrom, opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0% round 20px)",
          opacity: 1,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      )

      /* SVG arc draw */
      if (arcRef.current) {
        gsap.from(arcRef.current, {
          attr: { strokeDashoffset: arcCircumference },
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 76%",
            toggleActions: "play none none reverse",
          },
        })
      }

      /* Watermark number */
      gsap.from(`.step-watermark-${index}`, {
        opacity: 0,
        scale: 0.85,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      /* Title SplitText */
      if (titleRef.current) {
        splitInstance = new SplitText(titleRef.current, { type: "words,chars" })
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 105,
          stagger: 0.02,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        })
      }

      /* Info items */
      gsap.from(`.step-info-item-${index}`, {
        opacity: 0,
        y: 28,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      /* Sub-sections */
      gsap.from(`.step-sub-${index}`, {
        opacity: 0,
        x: reversed ? 24 : -24,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.step-subs-${index}`,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
    }, rowRef)

    return () => {
      splitInstance?.revert()
      ctx.revert()
    }
  }, [index, reversed, arcFinalOffset])

  /* ── Visual panel ── */
  const visualPanel = (
    <div
      className={`step-visual-${index} relative h-[380px] md:h-[500px] rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02]`}
      style={{ clipPath: "inset(0 0% 0 0% round 20px)" }}
    >
      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className={`w-56 h-56 ${cfg.glow} rounded-full blur-[90px] opacity-50`} />
      </div>

      {/* SVG progress arc */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 200 200"
        aria-hidden
      >
        {/* Guide ring */}
        <circle
          cx="100" cy="100" r="45"
          fill="none"
          stroke="white"
          strokeWidth="0.4"
          strokeDasharray="4 3"
        />
        {/* Progress arc */}
        <circle
          ref={arcRef}
          cx="100" cy="100" r="45"
          fill="none"
          stroke={cfg.color}
          strokeWidth="1.5"
          strokeDasharray={arcCircumference}
          strokeDashoffset={arcFinalOffset}
          style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
        />
        {/* Dot grid decorative */}
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 40}
              cy={20 + row * 40}
              r="0.8"
              fill="white"
              opacity="0.3"
            />
          ))
        )}
      </svg>

      {/* Large watermark number */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`step-watermark-${index} font-cygrotesk font-black leading-none select-none ${cfg.text}`}
          style={{ fontSize: "clamp(9rem, 22vw, 16rem)", opacity: 0.07 }}
          aria-hidden
        >
          {numLabel}
        </span>
      </div>

      {/* Top-left: phase counter */}
      <div className="absolute top-5 left-5">
        <span className={`font-poppins text-[8px] tracking-[0.4em] uppercase ${cfg.text} font-semibold`}>
          {numLabel} / 04
        </span>
      </div>

      {/* Bottom-right: subheading */}
      <div className="absolute bottom-5 right-5">
        <span className="font-poppins text-[8px] tracking-[0.3em] uppercase text-zinc-700">
          {step.subHeading}
        </span>
      </div>

      {/* Progress indicator dots */}
      <div className="absolute bottom-5 left-5 flex gap-1.5">
        {STEP_CONFIG.map((_, k) => (
          <div
            key={k}
            className={`w-1 h-1 rounded-full transition-none ${k <= index ? cfg.dot : "bg-white/[0.08]"}`}
          />
        ))}
      </div>
    </div>
  )

  /* ── Info panel ── */
  const infoPanel = (
    <div className={`flex flex-col justify-center gap-7 ${reversed ? "lg:pl-6" : "lg:pr-6"}`}>
      {/* Phase tag row */}
      <div className={`step-info-item-${index} flex items-center gap-4`}>
        <span
          className="font-cygrotesk font-black text-white/[0.05] leading-none select-none"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          aria-hidden
        >
          {numLabel}
        </span>
        <span className={`font-poppins text-[9px] tracking-[0.35em] uppercase px-3 py-1 rounded-full border ${cfg.border} ${cfg.pill} ${cfg.text}`}>
          {step.subHeading}
        </span>
      </div>

      {/* Title */}
      <div className="overflow-hidden">
        <h2
          ref={titleRef}
          className="font-cygrotesk font-black text-white leading-none tracking-tighter"
          style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)" }}
        >
          {step.mainHeading}
        </h2>
      </div>

      {/* Description */}
      <p className={`step-info-item-${index} font-neue-haas text-zinc-400 text-[15px] leading-relaxed max-w-md`}>
        {step.description}
      </p>

      {/* Sub-sections */}
      <div className={`step-subs-${index} space-y-5 mt-1`}>
        {step.expandedSections.map((section, j) => (
          <div key={j} className={`step-sub-${index} group`}>
            <div className="flex items-start gap-4">
              <div className={`w-1 h-1 rounded-full mt-[7px] shrink-0 ${cfg.dot} group-hover:scale-[3] transition-transform duration-500`} />
              <div>
                <h4 className={`font-poppins text-[9px] tracking-[0.35em] uppercase ${cfg.text} font-semibold mb-1.5`}>
                  {section.heading}
                </h4>
                <p className="font-neue-haas text-zinc-600 text-[13px] leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">
                  {section.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div ref={rowRef} className="relative">
      <div className={`step-rule-${index} h-px w-full bg-white/[0.07] mb-14 md:mb-20`} />

      <div
        className={`grid grid-cols-1 items-center gap-10 lg:gap-16 ${
          reversed
            ? "lg:grid-cols-[45fr_55fr]"
            : "lg:grid-cols-[55fr_45fr]"
        }`}
      >
        {reversed ? (
          <>
            {infoPanel}
            {visualPanel}
          </>
        ) : (
          <>
            {visualPanel}
            {infoPanel}
          </>
        )}
      </div>

      <div className="mt-16 md:mt-24" />
    </div>
  )
}

/* ─── Section export ─── */
export function ProcessSteps() {
  const t     = useTranslations("home.process")
  const steps = t.raw("steps") as Step[]

  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".steps-heading", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 pt-12 pb-16 md:pb-24"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10">
        {/* Section label */}
        <div className="steps-heading flex items-center gap-4 mb-16 md:mb-24">
          <span className="w-10 h-px bg-primary shrink-0" />
          <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
            Las 4 fases
          </span>
        </div>

        {steps.map((step, i) => (
          <StepRow key={i} step={step} index={i} />
        ))}
      </div>
    </section>
  )
}
