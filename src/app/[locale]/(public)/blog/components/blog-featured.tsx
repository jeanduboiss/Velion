"use client"

import { useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

gsap.registerPlugin(ScrollTrigger)

export function BlogFeatured() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()
  const post   = blogPosts.find((p) => p.featured)!

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Eyebrow line wipe ── */
      gsap.from(".feat-eyebrow-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      })

      /* ── Category + date fade ── */
      gsap.from(".feat-meta", {
        opacity: 0, y: 10, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      })

      /* ── Title words reveal (clip-path) ── */
      gsap.from(".feat-title-word", {
        clipPath: "inset(0 100% 0 0)",
        duration: 1,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      })

      /* ── Excerpt + CTA ── */
      gsap.from([".feat-excerpt", ".feat-cta"], {
        opacity: 0, y: 20, stagger: 0.15, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 68%" },
      })

      /* ── Gradient panel: clip-path expand from bottom ── */
      gsap.from(".feat-panel", {
        clipPath: "inset(100% 0 0 0 round 16px)",
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      })

      /* ── Panel content parallax scrub ── */
      gsap.to(".feat-panel-inner", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      })

      /* ── Horizontal rule expand ── */
      gsap.from(".feat-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  const words = post.title.split(" ")

  return (
    <div
      ref={ref}
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 py-16 md:py-24"
    >
      {/* Top rule */}
      <div className="feat-rule h-px w-full bg-white/[0.07] mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        {/* ── Left: text ── */}
        <div className="flex flex-col gap-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="feat-eyebrow-line block w-5 h-px bg-[#ff5500] origin-left" />
            <span className="feat-meta font-mono text-[10px] tracking-[0.28em] uppercase text-[#ff5500]">
              Destacado
            </span>
            <span className="feat-meta font-mono text-[10px] tracking-[0.18em] text-white/25">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h2
            className="font-title font-medium tracking-[-0.04em] text-white leading-[0.92]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.8rem)" }}
          >
            {words.map((w, i) => (
              <span
                key={i}
                className="feat-title-word inline-block mr-[0.2em]"
                style={{ clipPath: "inset(0 0 0 0)" }}
              >
                {w}
              </span>
            ))}
          </h2>

          {/* Meta row */}
          <div className="feat-meta flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/30">
              {formatDate(post.date, locale)}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/30">
              {post.readTime} min de lectura
            </span>
          </div>

          {/* Excerpt */}
          <p className="feat-excerpt font-sans text-white/55 text-[15px] leading-relaxed max-w-md">
            {post.excerpt}
          </p>

          {/* CTA */}
          <Link
            href={`/blog/${post.slug}`}
            className="feat-cta group inline-flex items-center gap-2.5 font-sans text-[13px] text-white hover:text-[#ff5500] transition-colors duration-200 w-fit"
          >
            <span className="relative">
              Leer artículo
              <span className="absolute -bottom-px left-0 right-0 h-px bg-current origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-300" />
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* ── Right: gradient panel ── */}
        <div className="feat-panel relative h-72 md:h-96 rounded-2xl overflow-hidden border border-white/[0.06]">
          {/* Gradient background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${post.coverGradient}`} />

          {/* Noise overlay */}
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Inner content with parallax */}
          <div className="feat-panel-inner absolute inset-0 flex flex-col justify-end p-8">
            {/* Floating quote */}
            <span className="font-serif text-[4rem] leading-none text-white/[0.06] select-none mb-2">&ldquo;</span>
            <p className="font-title font-medium text-white/80 text-lg tracking-[-0.03em] leading-snug max-w-xs">
              {post.excerpt.split(".")[0]}.
            </p>
            {/* Category pill */}
            <div className="mt-4">
              <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#ff5500] bg-[#ff5500]/10 border border-[#ff5500]/20 px-3 py-1.5 rounded-full">
                {post.category}
              </span>
            </div>
          </div>

          {/* Top-right subtle glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#ff5500]/10 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Bottom rule */}
      <div className="h-px w-full bg-white/[0.07] mt-16" />
    </div>
  )
}
