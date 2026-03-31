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
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!titleRef.current) return

    const split = new SplitText(titleRef.current, { type: "words,chars" })
    
    gsap.from(split.chars, {
      opacity: 0,
      scale: 0.5,
      y: 20,
      stagger: 0.02,
      duration: 0.8,
      ease: "back.out(2)",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    })

    return () => {
      split.revert()
    }
  }, [])

  return (
    <section className="relative py-40 px-6 overflow-hidden bg-transparent">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-t from-primary/10 to-transparent z-0 pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        <h2 
          ref={titleRef}
          className="text-4xl md:text-7xl font-cygrotesk font-bold text-white tracking-tighter leading-tight"
        >
          {t("title")}
        </h2>

        <div className="flex justify-center pt-8">
          <MagneticButton>
            <Link 
              href={`/${locale}/contacto`}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
            >
              {/* Liquid Glass Overlay Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
              
              <span className="relative z-10 font-cygrotesk uppercase tracking-widest text-sm">
                {t("button")}
              </span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              
              {/* Secondary Liquid Glass layer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/[0.05] backdrop-blur-sm" />
            </Link>
          </MagneticButton>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  )
}
