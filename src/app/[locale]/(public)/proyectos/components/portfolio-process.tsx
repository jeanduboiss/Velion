"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText)
}

const PHASES = [
  {
    num: "01",
    title: "Descubrimiento",
    desc: "Antes de escribir código, entendemos el negocio. Objetivos, usuarios, competencia — todo define las decisiones de ingeniería.",
    accent: "text-primary",
  },
  {
    num: "02",
    title: "Diseño",
    desc: "Wireframes, prototipos interactivos y sistemas visuales coherentes. Cada pixel tiene una razón de existir antes de ser implementado.",
    accent: "text-zinc-300",
  },
  {
    num: "03",
    title: "Construcción",
    desc: "Ingeniería de alto rendimiento. Código limpio, arquitectura escalable y animaciones que hacen memorable cada interacción.",
    accent: "text-amber-400",
  },
  {
    num: "04",
    title: "Lanzamiento",
    desc: "El deploy no es el final. Monitoreo, optimización continua y soporte. Construimos para que escale contigo.",
    accent: "text-sky-400",
  },
]

export function PortfolioProcess() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      /* Rule */
      gsap.from(".process-rule", {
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
      gsap.from(".process-eyebrow", {
        opacity: 0,
        x: -24,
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
          yPercent: 110,
          stagger: 0.022,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        })
      }

      /* Phase cards batch reveal */
      ScrollTrigger.batch(".phase-card", {
        onEnter: (batch) =>
          gsap.from(batch, {
            opacity: 0,
            y: 60,
            stagger: 0.16,
            duration: 1.1,
            ease: "power4.out",
          }),
        start: "top 86%",
        once: true,
      })

      /* Vertical connectors draw down */
      gsap.from(".phase-connector", {
        scaleY: 0,
        transformOrigin: "top center",
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".phase-grid",
          start: "top 80%",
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
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 py-24 md:py-36 overflow-hidden bg-transparent"
    >
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top rule */}
        <div className="process-rule h-px w-full bg-white/[0.07] mb-14" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div className="space-y-5">
            <div className="process-eyebrow flex items-center gap-4">
              <span className="w-8 h-px bg-primary shrink-0" />
              <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
                Cómo construimos
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                ref={titleRef}
                className="font-cygrotesk font-black text-white leading-none tracking-tighter"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)" }}
              >
                El proceso Velion
              </h2>
            </div>
          </div>

          <p className="font-neue-haas text-zinc-500 text-[14px] leading-relaxed max-w-xs">
            Cuatro fases que convierten una idea en un producto digital que dura.
          </p>
        </div>

        {/* Phases grid */}
        <div className="phase-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {PHASES.map((phase, i) => (
            <div key={phase.num} className="phase-card relative">
              {/* Connector line between cards (desktop) */}
              {i < PHASES.length - 1 && (
                <div className="phase-connector hidden lg:block absolute top-9 left-[calc(100%-1px)] w-full h-px bg-white/[0.06] z-10" />
              )}

              <div className="lg:pr-8">
                {/* Number node */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center ${phase.accent === "text-primary" ? "border-primary/50 bg-primary/10" : phase.accent === "text-amber-400" ? "border-amber-400/40 bg-amber-400/10" : phase.accent === "text-sky-400" ? "border-sky-400/40 bg-sky-400/10" : "border-white/20 bg-white/5"}`}>
                    <span className={`font-poppins text-[9px] font-bold ${phase.accent}`}>
                      {phase.num}
                    </span>
                  </div>
                  <span
                    className="font-cygrotesk font-black text-white/[0.04] leading-none select-none"
                    style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
                    aria-hidden
                  >
                    {phase.num}
                  </span>
                </div>

                <h3 className={`font-cygrotesk font-bold uppercase tracking-widest text-sm mb-3 ${phase.accent}`}>
                  {phase.title}
                </h3>
                <p className="font-neue-haas text-zinc-500 text-[13px] leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
