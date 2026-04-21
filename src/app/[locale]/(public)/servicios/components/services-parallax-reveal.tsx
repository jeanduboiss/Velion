"use client"

import { useRef } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

type Service = {
  number: string
  name: string
  tagline: string
  description: string
  tags: string[]
}

type ServiceMedia = { src: string; alt: string }

// Placeholders temporales. Reemplazar por WebP reales (~1600x1200, 4:3, <150KB)
// y quitar `unoptimized` cuando estén disponibles.
const SERVICE_MEDIA: ServiceMedia[] = [
  { src: "/services/desarrollo-software.svg", alt: "Desarrollo de software" },
  { src: "/services/plataformas-saas.svg", alt: "Plataformas SaaS" },
  { src: "/services/apps-nativas.svg", alt: "Apps nativas" },
  { src: "/services/automatizacion.svg", alt: "Automatización e integraciones" },
  { src: "/services/marca-digital.svg", alt: "Marca y estrategia digital" },
]

// Ease custom tipo "ease-out-expo-quart" canónica para reveals premium.
const SPR_EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

gsap.registerPlugin(ScrollTrigger)

export function ServicesParallaxReveal() {
  const t = useTranslations("servicios.showcase")
  const sectionRef = useRef<HTMLElement>(null)
  const services = t.raw("services") as Service[]
  const label = t("label")

  // Reveal: CSS transitions activadas por clase `.is-visible` que añade
  // ScrollTrigger.onEnter. Parallax: tween GSAP scrubbed sobre `.spr-image`.
  useGSAP(() => {
    if (!sectionRef.current) return
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isDesktop = window.matchMedia("(min-width: 768px)").matches

    const rows = gsap.utils.toArray<HTMLElement>(".spr-row")

    // Reveal: ScrollTrigger.create con onEnter añade la clase `.is-visible` al row.
    // La animación visual la define CSS (transitions). Este patrón es estable
    // frente al Strict Mode y evita el bug donde gsap.to sobre el wrap no avanza
    // el tween (observado en next@15 + react@19 + gsap@3.14).
    const revealTriggers: ScrollTrigger[] = []

    if (reduceMotion) {
      rows.forEach(row => row.classList.add("is-visible"))
    } else {
      rows.forEach(row => {
        revealTriggers.push(
          ScrollTrigger.create({
            trigger: row,
            start: "top 85%",
            end: "bottom top",
            onEnter: () => row.classList.add("is-visible"),
            onEnterBack: () => row.classList.add("is-visible"),
          })
        )
      })
    }

    // Parallax scrubbed — solo desktop, sin reduced motion.
    const parallaxTweens: gsap.core.Tween[] = []
    if (isDesktop && !reduceMotion) {
      rows.forEach(row => {
        const image = row.querySelector<HTMLElement>(".spr-image")
        if (!image) return
        parallaxTweens.push(
          gsap.fromTo(
            image,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        )
      })
    }

    // Refresh tras carga de imágenes: contrarresta layout shifts que invalidan posiciones.
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300)

    return () => {
      window.clearTimeout(refreshId)
      revealTriggers.forEach(t => t.kill())
      parallaxTweens.forEach(t => t.scrollTrigger?.kill())
    }
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 md:py-40 overflow-hidden"
    >
      <style jsx>{`
        :global(.spr-image-wrap),
        :global(.spr-content) {
          opacity: 0;
          transition: opacity 1.1s ${SPR_EASE}, transform 1.1s ${SPR_EASE};
          will-change: opacity, transform;
        }
        :global(.spr-row[data-side="left"] .spr-image-wrap) {
          transform: translateX(-80px) scale(1.04);
        }
        :global(.spr-row[data-side="right"] .spr-image-wrap) {
          transform: translateX(80px) scale(1.04);
        }
        :global(.spr-content) {
          transform: translateY(40px);
        }
        :global(.spr-row.is-visible .spr-image-wrap) {
          opacity: 1;
          transform: translateX(0) scale(1);
        }
        :global(.spr-row.is-visible .spr-content) {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.35s;
        }
        @media (max-width: 767px) {
          :global(.spr-row .spr-image-wrap) {
            transform: translateY(40px) !important;
          }
          :global(.spr-row.is-visible .spr-image-wrap) {
            transform: translateY(0) !important;
          }
          :global(.spr-row.is-visible .spr-content) {
            transition-delay: 0.15s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          :global(.spr-image-wrap),
          :global(.spr-content) {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <header className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-20 md:mb-32">
        <span className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase text-[#ff5500]">
          <span className="h-px w-10 bg-[#ff5500]/60" />
          {label}
        </span>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-24 md:gap-40">
        {services.map((svc, i) => {
          const media = SERVICE_MEDIA[i]
          const side: "left" | "right" = i % 2 === 0 ? "left" : "right"

          return (
            <article
              key={svc.number}
              data-side={side}
              className="spr-row grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-16"
            >
              <div
                className={[
                  "spr-image-wrap relative col-span-1 md:col-span-7",
                  "aspect-[4/3] overflow-hidden rounded-3xl",
                  "border border-white/[0.06]",
                  side === "right" ? "md:order-2" : "md:order-1",
                ].join(" ")}
              >
                <div className="spr-image absolute inset-[-10%] will-change-transform">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <span className="absolute top-6 left-6 font-mono text-[11px] tracking-[0.3em] uppercase text-[#ff5500] z-10">
                  {svc.number}
                </span>
              </div>

              <div
                className={[
                  "spr-content col-span-1 md:col-span-5 flex flex-col gap-5",
                  side === "right" ? "md:order-1" : "md:order-2",
                ].join(" ")}
              >
                <p className="font-mono text-[11px] tracking-[0.4em] uppercase text-[#ff5500]">
                  {svc.tagline}
                </p>
                <h3 className="font-title text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-tight text-white">
                  {svc.name}
                </h3>
                <p className="text-white/50 text-base md:text-lg leading-relaxed font-light max-w-md">
                  {svc.description}
                </p>
                <ul className="flex flex-wrap gap-2 mt-2">
                  {svc.tags.map(tag => (
                    <li
                      key={tag}
                      className="px-3 py-1 border border-white/10 rounded-full text-xs text-white/60"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
