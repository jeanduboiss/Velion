"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts } from "@/data/blog-posts"

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = ["Perspectiva", "Velion"]
const SUBLINE  = "Ideas sobre ingeniería, diseño y el futuro del software."

export function BlogHero() {
  const heroRef  = useRef<HTMLElement>(null)
  const wordsRef = useRef<HTMLDivElement>(null)
  const bgNumRef = useRef<HTMLDivElement>(null)
  const lineRef  = useRef<HTMLDivElement>(null)
  const subRef   = useRef<HTMLParagraphElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── 1. Entrance timeline on load ── */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.from(".hero-word", {
          clipPath: "inset(0 100% 0 0)",
          duration: 1.1,
          stagger: 0.14,
        })
        .from(lineRef.current, { scaleX: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.4")
        .from(subRef.current,  { opacity: 0, y: 18, duration: 0.7 }, "-=0.3")
        .from(".hero-stat",    { opacity: 0, y: 14, stagger: 0.1, duration: 0.6 }, "-=0.4")

      /* ── 2. Background counter parallax ── */
      gsap.to(bgNumRef.current, {
        y: -160,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      })

      /* ── 3. Headline scrub fade + scale ── */
      gsap.to(wordsRef.current, {
        opacity: 0,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "30% top",
          end: "65% top",
          scrub: 0.8,
        },
      })

      /* ── 4. Horizontal scroll hint line ── */
      gsap.from(".scroll-line-inner", {
        scaleY: 0,
        duration: 1.2,
        ease: "power2.out",
        delay: 1.6,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-32 pb-16 px-5 sm:px-8 md:px-12 lg:px-16"
    >
      {/* ── Background oversized number ── */}
      <div
        ref={bgNumRef}
        className="absolute right-0 top-16 select-none pointer-events-none overflow-hidden leading-none"
        aria-hidden
      >
        <span
          className="font-title font-medium text-white/[0.03] block"
          style={{ fontSize: "clamp(200px, 30vw, 380px)" }}
        >
          {blogPosts.length.toString().padStart(2, "0")}
        </span>
      </div>

      {/* ── Decorative top rule ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.05]" />

      {/* ── Main headline ── */}
      <div ref={wordsRef} className="relative z-10 mb-10">
        {HEADLINE.map((word, wi) => (
          <div key={wi} className="overflow-hidden">
            <span
              className="hero-word block font-title font-medium tracking-[-0.04em] text-white leading-[0.88]"
              style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)" }}
            >
              {wi === 1 ? (
                <em className="not-italic italic font-serif text-white/80">{word}</em>
              ) : word}
            </span>
          </div>
        ))}
      </div>

      {/* ── Divider line ── */}
      <div
        ref={lineRef}
        className="relative z-10 h-px w-full bg-white/[0.1] mb-8 origin-left"
      />

      {/* ── Bottom row: subtitle + stats ── */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        {/* Subtitle */}
        <p
          ref={subRef}
          className="font-sans text-white/50 text-[15px] leading-relaxed max-w-xs"
        >
          {SUBLINE}
        </p>

        {/* Stats */}
        <div ref={statsRef} className="flex items-center gap-10">
          {[
            { v: blogPosts.length.toString().padStart(2, "0"), l: "Artículos" },
            { v: "6",  l: "Categorías" },
            { v: "∞",  l: "Perspectivas" },
          ].map(({ v, l }) => (
            <div key={l} className="hero-stat flex flex-col gap-0.5">
              <span
                className="font-title font-medium text-white tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
              >
                {v}
              </span>
              <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/30">{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div className="absolute right-8 md:right-12 bottom-12 flex flex-col items-center gap-2">
        <div className="scroll-line-inner w-px h-14 bg-gradient-to-b from-transparent to-[#ff5500] origin-top" />
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/20 [writing-mode:vertical-rl]">
          scroll
        </span>
      </div>
    </section>
  )
}
