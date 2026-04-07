"use client"

import { useRef, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts } from "@/data/blog-posts"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

const STATS = [
  { value: blogPosts.length.toString().padStart(2, "0"), label: "Artículos" },
  { value: "6",  label: "Categorías" },
  { value: "∞",  label: "Perspectivas" },
]

export function BlogHero() {
  const heroRef   = useRef<HTMLElement>(null)
  const titleRef  = useRef<HTMLHeadingElement>(null)
  const lineRef   = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const panelRef  = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  const yParallax  = useTransform(scrollY, [0, 600], [0, -90])
  const opacityOut = useTransform(scrollY, [0, 450], [1, 0])
  const yBg        = useTransform(scrollY, [0, 700], [0, -160])

  const featured = blogPosts.find((p) => p.featured)!

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!titleRef.current) return

      let splitInstance: InstanceType<typeof SplitText> | null = null
      splitInstance = new SplitText(titleRef.current, { type: "chars" })

      gsap.set(splitInstance.chars, { yPercent: 120, opacity: 0, rotationZ: 5 })
      gsap.set(lineRef.current,  { scaleX: 0, transformOrigin: "left center" })
      gsap.set(bottomRef.current, { opacity: 0, y: 30 })
      gsap.set(panelRef.current, { clipPath: "inset(100% 0 0 0 round 16px)", opacity: 0 })

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })

      tl.to(splitInstance.chars, {
          yPercent: 0,
          opacity: 1,
          rotationZ: 0,
          stagger: 0.03,
          duration: 1.1,
        })
        .to(lineRef.current, { scaleX: 1, duration: 1, ease: "power4.inOut" }, "-=0.7")
        .to(bottomRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.5")
        .to(panelRef.current, {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
        }, "-=0.8")

      /* Parallax counter background */
      gsap.to(".hero-bg-count", {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      })

      /* Fade hero out on scroll */
      gsap.to(".hero-content", {
        opacity: 0,
        scale: 0.97,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "35% top",
          end: "65% top",
          scrub: 0.8,
        },
      })

      return () => splitInstance?.revert()
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Ghost count background */}
      <div
        className="hero-bg-count absolute right-0 top-10 select-none pointer-events-none overflow-hidden leading-none"
        aria-hidden
      >
        <span className="font-cygrotesk font-black text-white/[0.025] block"
          style={{ fontSize: "clamp(220px, 32vw, 420px)" }}>
          {blogPosts.length.toString().padStart(2, "0")}
        </span>
      </div>

      <div className="hero-content relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-20 lg:pb-24">
        {/* Left: editorial text */}
        <div className="flex flex-col gap-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              Perspectiva Velion
            </span>
          </div>

          {/* BLOG title */}
          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="font-title font-medium leading-[0.92] tracking-[-0.04em] uppercase"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
            >
              <span className="text-white">Velion</span>{" "}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
          </div>

          {/* Horizontal rule */}
          <div ref={lineRef} className="h-px w-full bg-white/[0.08]" />

          {/* Bottom: subtitle + stats */}
          <div ref={bottomRef} className="flex flex-col gap-6">
            <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] font-sans">
              Ideas sobre ingeniería, diseño y el futuro del software.
            </p>

            <div className="flex items-center gap-8">
              {STATS.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="font-cygrotesk font-black text-white tracking-tight leading-none"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
                    {value}
                  </span>
                  <span className="font-poppins text-[9px] tracking-[0.25em] uppercase text-zinc-600">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: featured preview card */}
        <div className="flex flex-col lg:justify-end lg:items-end lg:pb-1">
          <div
            ref={panelRef}
            className={`relative w-full max-w-[420px] h-72 md:h-80 rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br ${featured.coverGradient}`}
          >
            {/* Noise */}
            <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
            />
            {/* Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl" />
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-7">
              <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full w-fit mb-4">
                {featured.category}
              </span>
              <h3 className="font-cygrotesk font-bold text-white text-xl leading-tight tracking-tight mb-2">
                {featured.title}
              </h3>
              <p className="font-neue-haas text-zinc-400 text-[13px] line-clamp-2 leading-relaxed">
                {featured.excerpt}
              </p>
            </div>
            {/* Gradient overlay bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute right-8 md:right-14 bottom-12 flex flex-col items-center gap-2">
        <div className="w-px h-14 bg-gradient-to-b from-transparent to-primary origin-top" />
        <span className="font-poppins text-[8px] tracking-[0.3em] uppercase text-zinc-700 [writing-mode:vertical-rl]">
          scroll
        </span>
      </div>
    </section>
  )
}
