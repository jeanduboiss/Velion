"use client"

import React, { useLayoutEffect, useRef, useMemo, useState, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const CDN_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons"
const DEVICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"
const ICONS_BASE = "/assets/icons"

type TechIcon = { name: string; src: string; color?: string; useImg?: boolean }

// Fila 1 — Código & Desarrollo
const row1Icons: TechIcon[] = [
  { name: "HTML5", src: `${DEVICONS}/html5/html5-original.svg`, useImg: true },
  { name: "CSS3", src: `${DEVICONS}/css3/css3-original.svg`, useImg: true },
  { name: "JavaScript", src: `${DEVICONS}/javascript/javascript-original.svg`, useImg: true },
  { name: "TypeScript", src: `${DEVICONS}/typescript/typescript-original.svg`, useImg: true },
  { name: "React", src: `${DEVICONS}/react/react-original.svg`, useImg: true },
  { name: "Next.js", src: `${CDN_BASE}/nextdotjs.svg`, color: "#FFFFFF" },
  { name: "Tailwind", src: `${CDN_BASE}/tailwindcss.svg`, color: "#06B6D4" },
  { name: "Node.js", src: `${DEVICONS}/nodejs/nodejs-original.svg`, useImg: true },
  { name: "Python", src: `${DEVICONS}/python/python-original.svg`, useImg: true },
  { name: "Flutter", src: `${CDN_BASE}/flutter.svg`, color: "#02569B" },
  { name: "Docker", src: `${DEVICONS}/docker/docker-original.svg`, useImg: true },
  { name: "Kubernetes", src: `${DEVICONS}/kubernetes/kubernetes-original.svg`, useImg: true },
  { name: "GitHub", src: `${CDN_BASE}/github.svg`, color: "#FFFFFF" },
  { name: "Firebase", src: `${DEVICONS}/firebase/firebase-original.svg`, useImg: true },
  { name: "Supabase", src: `${DEVICONS}/supabase/supabase-original.svg`, useImg: true },
  { name: "Vercel", src: `${CDN_BASE}/vercel.svg`, color: "#FFFFFF" },
  { name: "AWS", src: `${DEVICONS}/amazonwebservices/amazonwebservices-original-wordmark.svg`, useImg: true },
  { name: "Azure", src: `${DEVICONS}/azure/azure-original.svg`, useImg: true },
  { name: "Google Cloud", src: `${DEVICONS}/googlecloud/googlecloud-original.svg`, useImg: true },
  { name: "OpenAI", src: `${CDN_BASE}/openai.svg`, color: "#00A67E" },
  { name: "Gemini", src: `${ICONS_BASE}/gemini-color.svg`, useImg: true },
  { name: "Claude", src: `${CDN_BASE}/claude.svg`, color: "#D4A27F" },
  { name: "Copilot", src: `${CDN_BASE}/githubcopilot.svg`, color: "#FFFFFF" },
]

// Fila 2 — Marketing & Plataformas
const row2Icons: TechIcon[] = [
  { name: "Shopify", src: `${CDN_BASE}/shopify.svg`, color: "#7AB55C" },
  { name: "Stripe", src: `${CDN_BASE}/stripe.svg`, color: "#635BFF" },
  { name: "PayPal", src: `${CDN_BASE}/paypal.svg`, color: "#003087" },
  { name: "Notion", src: `${CDN_BASE}/notion.svg`, color: "#FFFFFF" },
  { name: "Discord", src: `${CDN_BASE}/discord.svg`, color: "#5865F2" },
  { name: "Sanity", src: `${CDN_BASE}/sanity.svg`, color: "#F03E2F" },
]

// Fila 3 — Diseño Gráfico & Audiovisual
const row3Icons: TechIcon[] = [
  { name: "Figma", src: `${DEVICONS}/figma/figma-original.svg`, useImg: true },
  { name: "Photoshop", src: `${DEVICONS}/photoshop/photoshop-original.svg`, useImg: true },
  { name: "Illustrator", src: `${DEVICONS}/illustrator/illustrator-original.svg`, useImg: true },
  { name: "After Effects", src: `${DEVICONS}/aftereffects/aftereffects-original.svg`, useImg: true },
  { name: "Premiere", src: `${DEVICONS}/premierepro/premierepro-original.svg`, useImg: true },
]

// Pre-computed arrays
const row1x4 = [...row1Icons, ...row1Icons, ...row1Icons, ...row1Icons] 
const row1x2 = [...row1Icons, ...row1Icons] 
const row2x8 = Array(8).fill(row2Icons).flat() 
const row3x8 = Array(8).fill(row3Icons).flat() 

const GLASS_BAND_STYLE: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  backdropFilter: "blur(24px) saturate(160%)",
  WebkitBackdropFilter: "blur(24px) saturate(160%)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
}

const GLASS_BAND_ACCENT_STYLE: React.CSSProperties = {
  background: "rgba(255, 85, 0, 0.05)",
  border: "1px solid rgba(255, 85, 0, 0.15)",
  backdropFilter: "blur(28px) saturate(180%)",
  WebkitBackdropFilter: "blur(28px) saturate(180%)",
  boxShadow: "0 8px 32px rgba(255, 85, 0, 0.1)",
}

const BAND_FADE_MASK: React.CSSProperties = {
  maskImage: "linear-gradient(to right, transparent, black max(6rem, 10vw), black calc(100% - max(6rem, 10vw)), transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, black max(6rem, 10vw), black calc(100% - max(6rem, 10vw)), transparent)",
}

interface ColoredIconProps {
  src: string
  color?: string
  name: string
  size?: string
  useImg?: boolean
}

const ColoredIcon = React.memo(function ColoredIcon({ src, color, name, size = "h-14 md:h-16", useImg = false }: ColoredIconProps) {
  const maskStyle = useMemo<React.CSSProperties>(() => ({
    backgroundColor: color ?? "#FFFFFF",
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  }), [src, color])

  if (useImg) {
    return (
      <img
        src={src}
        alt={name}
        className={`${size} aspect-square object-contain`}
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <div
      className={`${size} aspect-square`}
      style={maskStyle}
      role="img"
      aria-label={name}
    />
  )
})

function animateTrack(el: HTMLDivElement | null, dir: "left" | "right", dur: number, baseCount: number) {
  if (!el) return null
  const children = Array.from(el.children) as HTMLElement[]
  if (children.length <= baseCount) return null

  const setPixels = children[baseCount].offsetLeft - children[0].offsetLeft
  if (setPixels <= 0) return null

  if (dir === "left") {
    gsap.set(el, { x: 0 })
    return gsap.to(el, { x: -setPixels, duration: dur, ease: "none", repeat: -1 })
  } else {
    gsap.set(el, { x: -setPixels })
    return gsap.to(el, { x: 0, duration: dur, ease: "none", repeat: -1 })
  }
}

export function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const track1 = useRef<HTMLDivElement>(null)
  const track2 = useRef<HTMLDivElement>(null)
  const track3 = useRef<HTMLDivElement>(null)
  const t = useTranslations("home.techStack")
  
  // Lógica de Scroll para Orbes Animados - Optimizada para respuesta inmediata
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end 20%"] 
  })

  const orb1Y = useTransform(scrollYProgress, [0, 1], [-120, 120])
  const orb2Y = useTransform(scrollYProgress, [0, 1], [120, -120])
  const smoothOrb1Y = useSpring(orb1Y, { stiffness: 100, damping: 30 })
  const smoothOrb2Y = useSpring(orb2Y, { stiffness: 100, damping: 30 })

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches)
  }, [])

  const row1 = isMobile ? row1x2 : row1x4
  const row2 = row2x8
  const row3 = row3x8

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      animateTrack(track1.current, "left", 110, row1Icons.length)
      animateTrack(track2.current, "right", 125, row2Icons.length)
      animateTrack(track3.current, "left", 115, row3Icons.length)
    }, containerRef)
    return () => ctx.revert()
  }, [isMobile])

  return (
    <section
      id="techstack-section"
      ref={containerRef}
      className="relative w-full pt-24 pb-64 lg:pt-48 lg:pb-96 overflow-x-clip flex flex-col z-10 bg-transparent"
      aria-labelledby="techstack-heading"
    >
      {/* Background Animated Orbs - Posicionados para visibilidad inmediata al subir */}
      <motion.div 
        className="absolute top-[5%] left-[-15%] w-[700px] h-[700px] bg-[#ff5500]/[0.04] blur-[140px] rounded-full pointer-events-none z-0"
        style={{ y: smoothOrb1Y }}
      />
      <motion.div 
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#4968a9]/[0.03] blur-[120px] rounded-full pointer-events-none z-0"
        style={{ y: smoothOrb2Y }}
      />

      <div className="z-40 w-full relative mb-16 md:mb-24 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-5 h-[1px] bg-[#ff5500]" />
          <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
            {t("eyebrow")}
          </span>
        </div>
        <h2
          id="techstack-heading"
          className="font-title font-medium text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white mb-6"
        >
          {t("title")}{" "}
          <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
            {t("titleAccent")}
          </span>
        </h2>
        <p className="text-[16px] text-white/50 leading-relaxed max-w-xl">
          {t("subtitle")}
        </p>
      </div>

      {/* Banda 1: Liquid Glass */}
      <div className="relative z-20 flex justify-center -rotate-3 -translate-y-2 md:-translate-y-4 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full py-5 md:py-8 overflow-hidden"
          style={GLASS_BAND_STYLE}
        >
          <div className="overflow-hidden">
            <div ref={track1} className="flex w-max items-center gap-8 sm:gap-12 md:gap-20 will-change-transform">
              {row1.map((icon, i) => (
                <div key={`row1-${icon.name}-${i}`} className="flex-shrink-0">
                  <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Banda 2: Accent Liquid Glass */}
      <div className="relative z-30 flex justify-center rotate-3 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full py-5 md:py-8 overflow-hidden"
          style={GLASS_BAND_ACCENT_STYLE}
        >
          <div className="overflow-hidden">
            <div ref={track2} className="flex w-max items-center gap-14 md:gap-28 will-change-transform">
              {row2.map((icon, i) => (
                <div key={`row2-${icon.name}-${i}`} className="flex-shrink-0">
                  <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Banda 3: Liquid Glass */}
      <div className="relative z-20 flex justify-center -rotate-3 translate-y-2 md:translate-y-4 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full py-5 md:py-8 overflow-hidden"
          style={GLASS_BAND_STYLE}
        >
          <div className="overflow-hidden">
            <div ref={track3} className="flex w-max items-center gap-8 sm:gap-12 md:gap-20 will-change-transform">
              {row3.map((icon, i) => (
                <div key={`row3-${icon.name}-${i}`} className="flex-shrink-0">
                  <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
