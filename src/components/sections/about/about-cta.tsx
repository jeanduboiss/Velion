"use client"

import { useTranslations } from "next-intl"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MagneticButton } from "@/components/motion/magnetic-button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

export function AboutCTA() {
  const t = useTranslations("About.cta")
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const btnRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!titleRef.current || !contentRef.current) return

      // Clip-path inset reveal — opens from center
      gsap.set(sectionRef.current, {
        clipPath: "inset(20% 10% round 32px)",
      })

      gsap.set(contentRef.current, {
        opacity: 0,
        y: 40,
      })

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: 1.2,
        },
      })

      revealTl.to(sectionRef.current, {
        clipPath: "inset(0% 0% round 0px)",
        ease: "none",
      }, 0)
      .to(contentRef.current, {
        opacity: 1,
        y: 0,
        ease: "none",
      }, 0.2)

      // Title: character-by-character with 3D rotation
      const split = new SplitText(titleRef.current, { type: "words,chars" })

      gsap.from(split.chars, {
        opacity: 0,
        scale: 0,
        rotateY: 90,
        transformOrigin: "center center",
        stagger: 0.02,
        duration: 0.8,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      })

      // Button: springs up from below with bounce
      gsap.from(btnRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.5,
        rotateX: 30,
        transformPerspective: 800,
        duration: 1.2,
        ease: "elastic.out(1, 0.6)",
        scrollTrigger: {
          trigger: btnRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      })

      // Continuous subtle float on the whole content
      gsap.to(contentRef.current, {
        y: -10,
        rotateX: 1,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      })

      return () => split.revert()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about-cta"
      ref={sectionRef}
      className="relative py-40 px-6 overflow-hidden bg-transparent"
      style={{ perspective: "1200px" }}
    >
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-t from-primary/12 via-primary/4 to-transparent z-0 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto text-center space-y-14"
        style={{ transformStyle: "preserve-3d" }}
      >
        <h2
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-cygrotesk font-black text-white tracking-tighter leading-tight"
        >
          {t("title")}
        </h2>

        <div ref={btnRef} className="flex justify-center">
          <MagneticButton>
            <Link
              href={`/${locale}/contacto`}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
              <span className="relative z-10 font-cygrotesk uppercase tracking-widest text-sm">
                {t("button")}
              </span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/[0.05] backdrop-blur-sm" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
