"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects } from "@/data/projects"
import { useTranslations } from "next-intl"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

/* ─── Category accent colours ─── */
const CATEGORY_COLOR: Record<string, string> = {
  "CLUB DEPORTIVO": "text-primary border-primary/30 bg-primary/10",
  "E-COMMERCE":     "text-amber-400 border-amber-400/30 bg-amber-400/10",
  "PORTFOLIO":      "text-sky-400 border-sky-400/30 bg-sky-400/10",
}

/* ─── Single project row ─── */
function ProjectRow({
  project,
  index,
  reversed = false,
}: {
  project: (typeof projects)[0]
  index: number
  reversed?: boolean
}) {
  const t        = useTranslations("ProjectsPage.showcase")
  const locale   = useLocale()
  const rowRef   = useRef<HTMLDivElement>(null)
  const imgRef   = useRef<HTMLDivElement>(null)
  const infoRef  = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const numLabel = (index + 1).toString().padStart(2, "0")
  const accent   = CATEGORY_COLOR[project.category ?? ""] ?? "text-primary border-primary/30 bg-primary/10"

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      /* Rule above each project */
      gsap.from(".proj-rule-" + index, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      /* Number watermark */
      gsap.from(".proj-num-" + index, {
        opacity: 0,
        x: reversed ? 40 : -40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      })

      /* Image clip-path reveal */
      const clipFrom = reversed
        ? "inset(0 0 0 100% round 20px)"
        : "inset(0 100% 0 0 round 20px)"
      const clipTo = "inset(0 0% 0 0% round 20px)"

      gsap.fromTo(
        imgRef.current,
        { clipPath: clipFrom, opacity: 0 },
        {
          clipPath: clipTo,
          opacity: 1,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      )

      /* Image parallax scrub */
      gsap.to(".proj-img-inner-" + index, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      })

      /* Title SplitText */
      if (titleRef.current) {
        splitInstance = new SplitText(titleRef.current, { type: "words,chars" })
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 105,
          stagger: 0.02,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        })
      }

      /* Info items stagger */
      gsap.from(".proj-info-item-" + index, {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })
    }, rowRef)

    return () => {
      splitInstance?.revert()
      ctx.revert()
    }
  }, [index, reversed])

  const imageCol = (
    <div
      ref={imgRef}
      className="relative h-[320px] md:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden"
      style={{ clipPath: "inset(0 0% 0 0% round 20px)" }}
    >
      <div className={`proj-img-inner-${index} absolute inset-[-8%] h-[116%]`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 55vw"
          priority={index === 0}
        />
      </div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Year badge */}
      <div className="absolute top-5 right-5">
        <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-white/50 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/[0.08]">
          {project.year}
        </span>
      </div>

      {/* Bottom metric overlay */}
      {project.metrics && (
        <div className="absolute bottom-5 left-5">
          <div className="bg-black/60 backdrop-blur-md border border-white/[0.08] rounded-xl px-4 py-3">
            <span
              className="font-cygrotesk font-black text-white leading-none block"
              style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)" }}
            >
              {project.metrics.value}
            </span>
            <span className={`font-poppins text-[8px] tracking-[0.25em] uppercase mt-0.5 block ${accent.split(" ")[0]}`}>
              {project.metrics.label}
            </span>
          </div>
        </div>
      )}
    </div>
  )

  const infoCol = (
    <div
      ref={infoRef}
      className={`flex flex-col justify-center gap-7 ${reversed ? "lg:pr-6" : "lg:pl-6"}`}
    >
      {/* Number + category */}
      <div className={`proj-info-item-${index} flex items-center gap-4`}>
        <span
          className={`proj-num-${index} font-cygrotesk font-black text-white/[0.06] leading-none select-none`}
          style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
          aria-hidden
        >
          {numLabel}
        </span>
        <span className={`font-poppins text-[9px] tracking-[0.35em] uppercase px-3 py-1 rounded-full border ${accent}`}>
          {project.category}
        </span>
      </div>

      {/* Title */}
      <div className="overflow-hidden">
        <h2
          ref={titleRef}
          className="font-cygrotesk font-black text-white leading-none tracking-tighter"
          style={{ fontSize: "clamp(2rem, 4vw, 3.8rem)" }}
        >
          {project.title}
        </h2>
      </div>

      {/* Description */}
      <p className={`proj-info-item-${index} font-neue-haas text-zinc-400 text-[15px] leading-relaxed max-w-md`}>
        {project.description}
      </p>

      {/* Tech stack */}
      <div className={`proj-info-item-${index} flex flex-wrap gap-2`}>
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-poppins text-[9px] tracking-[0.15em] uppercase text-zinc-500 px-3 py-1.5 border border-white/[0.07] rounded-full bg-white/[0.02] hover:border-white/20 hover:text-zinc-300 transition-all duration-200"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* CTA */}
      {project.link && (
        <div className={`proj-info-item-${index}`}>
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3 border border-white/[0.1] rounded-xl text-white/60 hover:text-white hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 w-fit"
          >
            <ExternalLink size={14} />
            <span className="font-neue-haas text-[13px]">{t("visitProject")}</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      )}
    </div>
  )

  return (
    <div ref={rowRef} className="relative">
      {/* Top rule */}
      <div className={`proj-rule-${index} h-px w-full bg-white/[0.07] mb-14 md:mb-20`} />

      {/* Two-column layout */}
      <div className={`grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-16 items-center ${reversed ? "lg:grid-cols-[45fr_55fr]" : ""}`}>
        {reversed ? (
          <>
            {infoCol}
            {imageCol}
          </>
        ) : (
          <>
            {imageCol}
            {infoCol}
          </>
        )}
      </div>

      <div className="mt-16 md:mt-24" />
    </div>
  )
}

/* ─── Section export ─── */
export function PortfolioShowcase() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".showcase-heading", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 pt-12 pb-16 md:pb-24"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10">
        {/* Section label */}
        <div className="showcase-heading flex items-center gap-4 mb-16 md:mb-24">
          <span className="w-10 h-px bg-primary shrink-0" />
          <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
            Trabajo seleccionado
          </span>
        </div>

        {/* Projects */}
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            reversed={i % 2 !== 0}
          />
        ))}
      </div>
    </section>
  )
}
