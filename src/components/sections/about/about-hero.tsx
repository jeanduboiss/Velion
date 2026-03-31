"use client"

import { useTranslations } from "next-intl"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect } from "react"
import gsap from "gsap"

export function AboutHero() {
  const t = useTranslations("About.hero")
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Referencias para cada parte del texto
  const line1Ref = useRef<HTMLDivElement>(null)
  const line2LRef = useRef<HTMLDivElement>(null)
  const line2RRef = useRef<HTMLDivElement>(null)
  const line3Ref = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  
  // Parallax y opacidad al hacer scroll
  const y1 = useTransform(scrollY, [0, 500], [0, -100])
  const y2 = useTransform(scrollY, [0, 500], [0, -200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "expo.inOut", duration: 2.5 } })

    // Estado Inicial: Amontonados en el centro (Screenshot 2)
    // Aplicamos offsets asimétricos para compensar la longitud de los textos y evitar el caos de la Screenshot 3
    gsap.set(line1Ref.current, { x: "10vw", opacity: 0, filter: "blur(15px)" })
    gsap.set(line2LRef.current, { x: "35vw", opacity: 0, filter: "blur(15px)" }) 
    gsap.set(line2RRef.current, { x: "-12vw", opacity: 0, filter: "blur(15px)" }) 
    gsap.set(line3Ref.current, { x: "-10vw", opacity: 0, filter: "blur(15px)" })

    // Animación de entrada y apertura hacia los extremos (Screenshot 1)
    tl.to([line1Ref.current, line2LRef.current, line2RRef.current, line3Ref.current], {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.5,
      stagger: 0.05,
      ease: "power4.out"
    })
    .to([line1Ref.current, line2LRef.current, line2RRef.current, line3Ref.current], {
      x: 0, // Regresan a sus posiciones naturales en los bordes del grid
      duration: 2,
      ease: "expo.inOut",
    }, "+=0.2")
    .from(subtitleRef.current, {
      opacity: 0,
      y: 20,
      duration: 1.5,
      ease: "power3.out"
    }, "-=1.5")

  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-4 bg-transparent"
    >
      {/* Background Watermark */}
      <span className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.span 
          style={{ y: y2 }}
          className="text-[34vw] font-bold text-white/[0.01] select-none leading-none uppercase"
        >
          velion
        </motion.span>
      </span>

      {/* Main Hero Text Content */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <div className="grid grid-cols-2 w-full max-w-[95vw] gap-y-0 md:gap-y-[0.05em]">
          
          {/* Row 1: DISEÑAMOS PÁGINAS (Aligned Left) */}
          <div className="flex justify-start">
            <div 
              ref={line1Ref}
              className="text-4xl md:text-6xl lg:text-8xl font-neue-haas font-medium tracking-tighter text-white uppercase whitespace-nowrap leading-none"
            >
              {t("line1")}
            </div>
          </div>
          <div />

          {/* Row 2: QUE (Left) | HACEN LA (Right) */}
          <div className="flex justify-start">
            <div 
              ref={line2LRef}
              className="text-4xl md:text-6xl lg:text-8xl font-neue-haas font-medium tracking-tighter text-white uppercase whitespace-nowrap leading-none pr-[0.1em]"
            >
              {t("line2Left")}
            </div>
          </div>
          <div className="flex justify-end">
            <div 
              ref={line2RRef}
              className="text-4xl md:text-6xl lg:text-8xl font-neue-haas font-medium tracking-tighter text-white uppercase whitespace-nowrap leading-none pl-[0.1em]"
            >
              {t("line2Right")}
            </div>
          </div>

          {/* Row 3: VISIÓN REALIDAD (Aligned Right) */}
          <div />
          <div className="flex justify-end">
            <div 
              ref={line3Ref}
              className="text-4xl md:text-6xl lg:text-8xl font-neue-haas font-medium tracking-tighter text-white uppercase whitespace-nowrap leading-none"
            >
              {t("line3")}
            </div>
          </div>

        </div>
      </motion.div>

      {/* Subtitle / Description */}
      <motion.div 
        style={{ y: y1, opacity }}
        ref={subtitleRef}
        className="relative z-10 max-w-2xl mx-auto text-center mt-12 md:mt-24 px-6"
      >
        <p className="text-[10px] md:text-[11px] text-zinc-500 font-neue-haas leading-relaxed tracking-[0.5em] uppercase max-w-md mx-auto opacity-60">
          {t("subtitle")}
        </p>
      </motion.div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0 opacity-10" />
    </section>
  )
}
