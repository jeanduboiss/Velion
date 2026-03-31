"use client"

import { useTranslations } from "next-intl"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutManifesto() {
  const t = useTranslations("About.manifesto")
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!textRef.current) return

    const words = textRef.current.innerText.split(" ")
    textRef.current.innerHTML = words.map(word => `<span class="inline-block transition-colors duration-500">${word}&nbsp;</span>`).join("")
    
    const spanElements = textRef.current.querySelectorAll("span")

    gsap.fromTo(spanElements, 
      { 
        opacity: 0.2,
        scale: 0.9,
        filter: "blur(4px)",
        color: "#52525b" // text-zinc-600
      },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        color: "#ffffff",
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: true,
        }
      }
    )

    // Image Zoom Reveal
    gsap.fromTo(".manifesto-image-wrapper", 
      { clipPath: "inset(20% 20% 20% 20%)", scale: 0.8 },
      { 
        clipPath: "inset(0% 0% 0% 0%)", 
        scale: 1,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".manifesto-image-wrapper",
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div ref={containerRef} className="space-y-12 order-2 lg:order-1">
          <div className="space-y-4">
            <span className="text-primary font-poppins text-sm tracking-[0.2em] uppercase font-semibold">
              {t("eyebrow")}
            </span>
            <h2 className="text-4xl md:text-5xl font-cygrotesk font-bold text-white leading-tight">
              {t("title")}
            </h2>
          </div>

          <p 
            ref={textRef}
            className="text-2xl md:text-4xl font-neue-haas font-light text-zinc-500 leading-tight md:leading-snug max-w-2xl"
          >
            {t("content")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/[0.06]">
            <div className="space-y-2">
              <h4 className="text-white font-bold font-cygrotesk uppercase tracking-wider">{t("values.vision")}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{t("values.visionDesc")}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-bold font-cygrotesk uppercase tracking-wider">{t("values.precision")}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{t("values.precisionDesc")}</p>
            </div>
          </div>
        </div>

        {/* Visual Support with Zoom Reveal */}
        <div className="order-1 lg:order-2 relative aspect-[4/5] manifesto-image-wrapper overflow-hidden rounded-2xl group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
          <motion.div 
            className="absolute inset-0 bg-[url('/assets/backgrounds/hero-bg.jpg')] bg-cover bg-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "circOut" }}
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center p-12">
             <div className="border border-white/[0.1] backdrop-blur-md bg-white/[0.03] p-8 rounded-2xl max-w-xs text-center space-y-4 translate-y-20 group-hover:translate-y-0 transition-transform duration-700">
                <span className="text-primary text-xs font-bold tracking-widest uppercase">{t("values.squad")}</span>
                <p className="text-sm text-zinc-300 font-neue-haas italic">{t("values.squadDesc")}</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
