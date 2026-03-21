"use client"

import React, { useLayoutEffect, useRef, useMemo, useState, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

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

// Pre-computed arrays: enough repetitions so half track > max viewport for seamless loop
const row1x4 = [...row1Icons, ...row1Icons, ...row1Icons, ...row1Icons] // 23×4=92
const row1x2 = [...row1Icons, ...row1Icons] // 23×2=46 (mobile)
const row2x8 = Array(8).fill(row2Icons).flat() // 6×8=48
const row3x8 = Array(8).fill(row3Icons).flat() // 5×8=40

// Extracted inline style constants
const BAND1_BORDER_STYLE: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.08) 100%)",
  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
}
const BAND1_INNER_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(28,23,30,0.95) 0%, rgba(20,18,24,0.97) 50%, rgba(24,20,28,0.95) 100%)",
  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04), inset 0 -1px 0 0 rgba(0,0,0,0.2)",
}

const BAND2_BORDER_DARK: React.CSSProperties = {
  background: "linear-gradient(90deg, rgba(200,90,50,0.35) 0%, rgba(232,113,33,0.45) 25%, rgba(255,140,80,0.4) 50%, rgba(232,113,33,0.45) 75%, rgba(194,34,15,0.35) 100%)",
  boxShadow: "0 0 40px rgba(232,113,33,0.12), 0 25px 50px -12px rgba(0,0,0,0.4)",
}
const BAND2_BORDER_LIGHT: React.CSSProperties = {
  background: "linear-gradient(90deg, rgba(42,58,92,0.35) 0%, rgba(73,104,169,0.45) 25%, rgba(91,143,185,0.4) 50%, rgba(73,104,169,0.45) 75%, rgba(42,58,92,0.35) 100%)",
  boxShadow: "0 0 40px rgba(73,104,169,0.12), 0 25px 50px -12px rgba(0,0,0,0.15)",
}
const BAND2_INNER_DARK: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(40,22,18,0.88) 0%, rgba(60,28,20,0.9) 30%, rgba(80,35,22,0.92) 50%, rgba(60,28,20,0.9) 70%, rgba(40,22,18,0.88) 100%)",
  boxShadow: "inset 0 1px 0 0 rgba(255,200,160,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.25)",
}
const BAND2_INNER_LIGHT: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(20,30,55,0.88) 0%, rgba(30,45,75,0.9) 30%, rgba(40,60,95,0.92) 50%, rgba(30,45,75,0.9) 70%, rgba(20,30,55,0.88) 100%)",
  boxShadow: "inset 0 1px 0 0 rgba(140,180,220,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.25)",
}

const BAND3_BORDER_STYLE: React.CSSProperties = {
  background: "linear-gradient(315deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.12) 100%)",
  boxShadow: "0 -25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
}
const BAND3_INNER_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, rgba(24,20,28,0.95) 0%, rgba(20,18,24,0.97) 50%, rgba(24,20,28,0.95) 100%)",
  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04), inset 0 -1px 0 0 rgba(0,0,0,0.2)",
}

// Edge fade via CSS mask — avoids z-index issues with overlay divs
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
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = !mounted || resolvedTheme === "dark"

  // Fewer DOM nodes on mobile (2x repeat vs 4x)
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches)
  }, [])
  const row1 = isMobile ? row1x2 : row1x4
  const row2 = row2x8
  const row3 = row3x8

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl1 = animateTrack(track1.current, "left", 110, row1Icons.length)
      const tl2 = animateTrack(track2.current, "right", 125, row2Icons.length)
      const tl3 = animateTrack(track3.current, "left", 115, row3Icons.length)

      // Pause marquees when section is off-screen
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => { tl1?.play(); tl2?.play(); tl3?.play() },
        onLeave: () => { tl1?.pause(); tl2?.pause(); tl3?.pause() },
        onEnterBack: () => { tl1?.play(); tl2?.play(); tl3?.play() },
        onLeaveBack: () => { tl1?.pause(); tl2?.pause(); tl3?.pause() },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [isMobile])

  return (
    <section
      id="techstack-section"
      ref={containerRef}
      className="relative w-full py-16 lg:py-20 overflow-x-clip flex flex-col z-10"
      aria-labelledby="techstack-heading"
    >
      <div className="z-40 w-full relative mb-8 md:mb-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-5 h-[1px] bg-[#ff5500]" />
          <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
            {t("eyebrow")}
          </span>
        </div>
        <h2
          id="techstack-heading"
          className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white mb-4"
        >
          {t("title")}{" "}
          <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
            {t("titleAccent")}
          </span>
        </h2>
        <p className="text-[15px] text-white/40 leading-relaxed max-w-lg">
          {t("subtitle")}
        </p>
      </div>

      {/* Banda 1: gradiente oscuro + blur + borde en gradiente */}
      <div className="relative z-20 flex justify-center -rotate-3 -translate-y-2 md:-translate-y-4 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full rounded-xl p-[1px]"
          style={BAND1_BORDER_STYLE}
        >
          <div
            className="w-full py-4 md:py-6 rounded-xl overflow-hidden "
            style={BAND1_INNER_STYLE}
          >
            <div className="overflow-hidden">
              <div ref={track1} className="flex w-max items-center gap-6 sm:gap-10 md:gap-16 will-change-transform">
                {row1.map((icon, i) => (
                  <div key={`row1-${icon.name}-${i}`} className="flex-shrink-0">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banda 2: acento cálido (sin azul), gradiente + blur + borde en gradiente */}
      <div className="relative z-30 flex justify-center rotate-3 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full rounded-xl p-[1px]"
          style={isDark ? BAND2_BORDER_DARK : BAND2_BORDER_LIGHT}
        >
          <div
            className="w-full py-4 md:py-6 rounded-xl overflow-hidden "
            style={isDark ? BAND2_INNER_DARK : BAND2_INNER_LIGHT}
          >
            <div className="overflow-hidden">
              <div ref={track2} className="flex w-max items-center gap-12 md:gap-24 will-change-transform">
                {row2.map((icon, i) => (
                  <div key={`row2-${icon.name}-${i}`} className="flex-shrink-0">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banda 3: mismo tratamiento que banda 1 */}
      <div className="relative z-20 flex justify-center -rotate-3 translate-y-2 md:translate-y-4 w-[calc(100%+2rem)] sm:w-[calc(100%+4rem)] -ml-4 sm:-ml-8" style={BAND_FADE_MASK}>
        <div
          className="w-full rounded-xl p-[1px]"
          style={BAND3_BORDER_STYLE}
        >
          <div
            className="w-full py-4 md:py-6 rounded-xl overflow-hidden "
            style={BAND3_INNER_STYLE}
          >
            <div className="overflow-hidden">
              <div ref={track3} className="flex w-max items-center gap-6 sm:gap-10 md:gap-16 will-change-transform">
                {row3.map((icon, i) => (
                  <div key={`row3-${icon.name}-${i}`} className="flex-shrink-0">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-10 md:h-16" useImg={icon.useImg} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edge fades handled via mask-image on each band */}
    </section>
  )
}
