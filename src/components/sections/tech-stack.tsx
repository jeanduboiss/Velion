"use client"

import React, { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { useTranslations } from "next-intl"

const CDN_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons"
const DEVICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"
const ICONS_BASE = "/assets/icons"

const row1Icons = [
  { name: "CSS3", src: `${DEVICONS}/css3/css3-original.svg`, useImg: true },
  { name: "Tailwind", src: `${CDN_BASE}/tailwindcss.svg`, color: "#06B6D4" },
  { name: "Flutter", src: `${CDN_BASE}/flutter.svg`, color: "#02569B" },
  { name: "Python", src: `${DEVICONS}/python/python-original.svg`, useImg: true },
  { name: "Node.js", src: `${DEVICONS}/nodejs/nodejs-original.svg`, useImg: true },
  { name: "React", src: `${DEVICONS}/react/react-original.svg`, useImg: true },
  { name: "Next.js", src: `${CDN_BASE}/nextdotjs.svg`, color: "#FFFFFF" },
  { name: "TypeScript", src: `${DEVICONS}/typescript/typescript-original.svg`, useImg: true },
  { name: "JavaScript", src: `${DEVICONS}/javascript/javascript-original.svg`, useImg: true },
  { name: "HTML5", src: `${DEVICONS}/html5/html5-original.svg`, useImg: true },
  { name: "Docker", src: `${DEVICONS}/docker/docker-original.svg`, useImg: true },
  { name: "Kubernetes", src: `${DEVICONS}/kubernetes/kubernetes-original.svg`, useImg: true },
]

const row2Icons = [
  { name: "AWS", src: `${DEVICONS}/amazonwebservices/amazonwebservices-original-wordmark.svg`, useImg: true },
  { name: "Azure", src: `${DEVICONS}/azure/azure-original.svg`, useImg: true },
  { name: "Google Cloud", src: `${DEVICONS}/googlecloud/googlecloud-original.svg`, useImg: true },
  { name: "OpenAI", src: `${CDN_BASE}/openai.svg`, color: "#00A67E" },
  { name: "Gemini", src: `${ICONS_BASE}/gemini-color.svg`, useImg: true },
  { name: "Claude", src: `${CDN_BASE}/claude.svg`, color: "#D4A27F" },
  { name: "Copilot", src: `${CDN_BASE}/githubcopilot.svg`, color: "#FFFFFF" },
  { name: "Figma", src: `${DEVICONS}/figma/figma-original.svg`, useImg: true },
  { name: "Notion", src: `${CDN_BASE}/notion.svg`, color: "#FFFFFF" },
  { name: "Stripe", src: `${CDN_BASE}/stripe.svg`, color: "#635BFF" },
  { name: "Photoshop", src: `${DEVICONS}/photoshop/photoshop-original.svg`, useImg: true },
  { name: "Illustrator", src: `${DEVICONS}/illustrator/illustrator-original.svg`, useImg: true },
]

const row3Icons = [
  { name: "Discord", src: `${CDN_BASE}/discord.svg`, color: "#5865F2" },
  { name: "Firebase", src: `${DEVICONS}/firebase/firebase-original.svg`, useImg: true },
  { name: "Supabase", src: `${DEVICONS}/supabase/supabase-original.svg`, useImg: true },
  { name: "Vercel", src: `${CDN_BASE}/vercel.svg`, color: "#FFFFFF" },
  { name: "Shopify", src: `${CDN_BASE}/shopify.svg`, color: "#7AB55C" },
  { name: "Sanity", src: `${CDN_BASE}/sanity.svg`, color: "#F03E2F" },
  { name: "PayPal", src: `${CDN_BASE}/paypal.svg`, color: "#003087" },
  { name: "GitHub", src: `${CDN_BASE}/github.svg`, color: "#FFFFFF" },
  { name: "After Effects", src: `${DEVICONS}/aftereffects/aftereffects-original.svg`, useImg: true },
  { name: "Premiere", src: `${DEVICONS}/premierepro/premierepro-original.svg`, useImg: true },
]

interface ColoredIconProps {
  src: string
  color?: string
  name: string
  size?: string
  useImg?: boolean
}

function ColoredIcon({ src, color, name, size = "h-16 md:h-20", useImg = false }: ColoredIconProps) {
  if (useImg) {
    return (
      <img
        src={src}
        alt={name}
        className={`${size} w-auto`}
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <div
      className={`${size} aspect-square`}
      style={{
        backgroundColor: color ?? "#FFFFFF",
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
      role="img"
      aria-label={name}
    />
  )
}

function animateTrack(el: HTMLDivElement | null, dir: "left" | "right", dur: number) {
  if (!el) return
  if (dir === "left") {
    gsap.set(el, { xPercent: 0 })
    gsap.to(el, { xPercent: -50, duration: dur, ease: "none", repeat: -1 })
  } else {
    gsap.set(el, { xPercent: -50 })
    gsap.to(el, { xPercent: 0, duration: dur, ease: "none", repeat: -1 })
  }
}

export function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const track1 = useRef<HTMLDivElement>(null)
  const track2 = useRef<HTMLDivElement>(null)
  const track3 = useRef<HTMLDivElement>(null)
  const t = useTranslations("home.techStack")

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      animateTrack(track1.current, "left", 110)
      animateTrack(track2.current, "right", 125)
      animateTrack(track3.current, "left", 115)
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="tech-stack-noise relative w-full min-h-[100dvh] py-24 overflow-x-hidden flex flex-col items-center z-10"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0a0706 15%, #151008 32%, #1f140a 50%, #2a180c 68%, #351c0e 85%, #3d2010 100%)",
      }}
      aria-labelledby="techstack-heading"
    >
      <div className="text-center z-40 px-4 w-full relative mb-10 md:mb-12">
        <h2
          id="techstack-heading"
          className="font-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal mb-4 md:mb-6 tracking-tight"
          style={{
            letterSpacing: "-0.04em",
            color: "transparent",
            background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.95) 35%, rgba(250,250,250,0.88) 70%, rgba(228,228,231,0.82) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {t("title")}{" "}
          <span className="text-white">
            {t("titleAccent")}
          </span>
        </h2>
        <p
          className="max-w-3xl mx-auto font-sans text-sm md:text-base tracking-wide leading-relaxed normal-case"
          style={{
            color: "transparent",
            background: "linear-gradient(180deg, rgba(161,161,170,0.95) 0%, rgba(113,113,122,0.9) 50%, rgba(82,82,91,0.75) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {t("subtitle")}
        </p>
      </div>

      {/* Banda 1: gradiente oscuro + blur + borde en gradiente */}
      <div className="relative z-20 w-full flex justify-center -rotate-3 translate-y-8 px-2">
        <div
          className="w-full rounded-xl p-[1px]"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.08) 100%)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          <div
            className="w-full py-8 md:py-10 rounded-xl overflow-hidden backdrop-blur-xl"
            style={{
              background: "linear-gradient(180deg, rgba(28,23,30,0.82) 0%, rgba(20,18,24,0.9) 50%, rgba(24,20,28,0.82) 100%)",
              boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04), inset 0 -1px 0 0 rgba(0,0,0,0.2)",
            }}
          >
            <div className="overflow-hidden">
              <div ref={track1} className="flex w-max items-center gap-10 md:gap-20 will-change-transform">
                {[...row1Icons, ...row1Icons, ...row1Icons, ...row1Icons].map((icon, i) => (
                  <div key={`row1-${icon.name}-${i}`} className="flex-shrink-0">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} useImg={icon.useImg} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banda 2: acento cálido (sin azul), gradiente + blur + borde en gradiente */}
      <div className="relative z-10 w-full flex justify-center rotate-3 px-2">
        <div
          className="w-full rounded-xl p-[1px]"
          style={{
            background: "linear-gradient(90deg, rgba(200,90,50,0.35) 0%, rgba(232,113,33,0.45) 25%, rgba(255,140,80,0.4) 50%, rgba(232,113,33,0.45) 75%, rgba(194,34,15,0.35) 100%)",
            boxShadow: "0 0 40px rgba(232,113,33,0.12), 0 25px 50px -12px rgba(0,0,0,0.4)",
          }}
        >
          <div
            className="w-full py-12 md:py-14 rounded-xl overflow-hidden backdrop-blur-xl"
            style={{
              background: "linear-gradient(180deg, rgba(40,22,18,0.88) 0%, rgba(60,28,20,0.9) 30%, rgba(80,35,22,0.92) 50%, rgba(60,28,20,0.9) 70%, rgba(40,22,18,0.88) 100%)",
              boxShadow: "inset 0 1px 0 0 rgba(255,200,160,0.08), inset 0 -1px 0 0 rgba(0,0,0,0.25)",
            }}
          >
            <div className="overflow-hidden">
              <div ref={track2} className="flex w-max items-center gap-14 md:gap-28 will-change-transform">
                {[...row2Icons, ...row2Icons, ...row2Icons, ...row2Icons].map((icon, i) => (
                  <div key={`row2-${icon.name}-${i}`} className="flex-shrink-0 flex flex-col items-center">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} size="h-20 md:h-24" useImg={icon.useImg} />
                    <span className="mt-3 text-xs md:text-sm text-white/95 font-sans font-medium tracking-wide normal-case">
                      {icon.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banda 3: mismo tratamiento que banda 1 */}
      <div className="relative z-20 w-full flex justify-center -rotate-3 -translate-y-8 px-2">
        <div
          className="w-full rounded-xl p-[1px]"
          style={{
            background: "linear-gradient(315deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.12) 100%)",
            boxShadow: "0 -25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          <div
            className="w-full py-8 md:py-10 rounded-xl overflow-hidden backdrop-blur-xl"
            style={{
              background: "linear-gradient(180deg, rgba(24,20,28,0.82) 0%, rgba(20,18,24,0.9) 50%, rgba(28,23,30,0.82) 100%)",
              boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04), inset 0 -1px 0 0 rgba(0,0,0,0.2)",
            }}
          >
            <div className="overflow-hidden">
              <div ref={track3} className="flex w-max items-center gap-10 md:gap-20 will-change-transform">
                {[...row3Icons, ...row3Icons, ...row3Icons, ...row3Icons].map((icon, i) => (
                  <div key={`row3-${icon.name}-${i}`} className="flex-shrink-0">
                    <ColoredIcon src={icon.src} color={icon.color} name={icon.name} useImg={icon.useImg} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
