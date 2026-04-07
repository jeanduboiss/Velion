"use client"

import { useTranslations } from "next-intl"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutManifesto() {
  const t = useTranslations("About.manifesto")
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!textRef.current) return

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

      // Word-by-word scrub reveal
      const words = textRef.current.innerText.split(" ")
      textRef.current.innerHTML = words
        .map(
          (word) =>
            `<span class="inline-block whitespace-pre">${word} </span>`
        )
        .join("")

      const spans = textRef.current.querySelectorAll("span")

      gsap.fromTo(
        spans,
        { opacity: 0.12, filter: "blur(4px)", color: "#52525b" },
        {
          opacity: 1,
          filter: "blur(0px)",
          color: "#ffffff",
          stagger: 0.06,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 25%",
            scrub: 1.8,
          },
        }
      )

      // Values grid: staggered from bottom
      gsap.from(".manifesto-value", {
        opacity: 0,
        y: 50,
        stagger: 0.18,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 82%",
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
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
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
        <div ref={eyebrowRef} className="mb-16 flex items-center gap-4">
          <span className="w-12 h-px bg-primary shrink-0" />
          <span className="text-primary font-poppins text-[10px] tracking-[0.45em] uppercase font-semibold">
            {t("eyebrow")}
          </span>
        </div>

        {/* Main scrub text */}
        <div ref={containerRef} className="max-w-5xl">
          <p
            ref={textRef}
            className="text-3xl md:text-5xl lg:text-6xl font-neue-haas font-light leading-tight text-zinc-600"
          >
            {t("content")}
          </p>
        </div>

        {/* Three values */}
        <div ref={valuesRef} className="mt-24">
          <div className="values-border h-px w-full bg-white/[0.06] mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {(
              [
                { icon: "→", title: t("values.vision"), desc: t("values.visionDesc") },
                { icon: "◈", title: t("values.precision"), desc: t("values.precisionDesc") },
                { icon: "✦", title: t("values.squad"), desc: t("values.squadDesc") },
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
