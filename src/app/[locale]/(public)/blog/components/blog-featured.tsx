"use client"

import { useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight, Clock } from "lucide-react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

export function BlogFeatured() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()
  const post   = blogPosts.find((p) => p.featured)!

  useEffect(() => {
    const ctx = gsap.context(() => {
      let splitInstance: InstanceType<typeof SplitText> | null = null

      /* Rule draws in */
      gsap.from(".feat-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 82%", toggleActions: "play none none reverse" },
      })

      /* Eyebrow */
      gsap.from(".feat-eyebrow", {
        opacity: 0, x: -20,
        duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%", toggleActions: "play none none reverse" },
      })

      /* Title SplitText chars */
      const titleEl = ref.current?.querySelector<HTMLHeadingElement>(".feat-title")
      if (titleEl) {
        splitInstance = new SplitText(titleEl, { type: "chars,words" })
        gsap.from(splitInstance.chars, {
          opacity: 0,
          yPercent: 110,
          stagger: 0.018,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start: "top 74%", toggleActions: "play none none reverse" },
        })
      }

      /* Meta + excerpt + CTA */
      gsap.from([".feat-meta", ".feat-excerpt", ".feat-cta"], {
        opacity: 0, y: 22,
        stagger: 0.15, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 68%", toggleActions: "play none none reverse" },
      })

      /* Panel: expand from bottom */
      gsap.from(".feat-panel", {
        clipPath: "inset(100% 0 0 0 round 20px)",
        duration: 1.3, ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%", toggleActions: "play none none reverse" },
      })

      /* Panel inner parallax */
      gsap.to(".feat-panel-inner", {
        y: -50, ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom", end: "bottom top",
          scrub: 1.2,
        },
      })

      return () => splitInstance?.revert()
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className="relative w-full px-5 sm:px-8 md:px-12 lg:px-16 py-16 md:py-28"
    >
      {/* Top rule */}
      <div className="feat-rule h-px w-full bg-white/[0.07] mb-14" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-start">

        {/* ── Left: editorial text ── */}
        <div className="flex flex-col gap-7">
          {/* Eyebrow */}
          <div className="feat-eyebrow flex items-center gap-3">
            <span className="w-5 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.4em] uppercase text-primary font-semibold">
              Artículo destacado
            </span>
            <span className="font-poppins text-[9px] tracking-[0.22em] uppercase text-zinc-600">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <div className="overflow-hidden">
            <h2
              className="feat-title font-cygrotesk font-black text-white leading-none tracking-tighter"
              style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}
            >
              {post.title}
            </h2>
          </div>

          {/* Meta row */}
          <div className="feat-meta flex items-center gap-4">
            <span className="font-poppins text-[9px] tracking-[0.2em] text-zinc-600">
              {formatDate(post.date, locale)}
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <span className="flex items-center gap-1.5 font-poppins text-[9px] tracking-[0.15em] text-zinc-600">
              <Clock size={9} />
              {post.readTime} min de lectura
            </span>
          </div>

          {/* Excerpt */}
          <p className="feat-excerpt font-neue-haas text-zinc-400 text-[15px] leading-relaxed max-w-lg">
            {post.excerpt}
          </p>

          {/* CTA */}
          <Link
            href={`/${locale}/blog/${post.slug}`}
            className="feat-cta group inline-flex items-center gap-2 font-neue-haas text-[13px] text-white hover:text-primary transition-colors duration-200 w-fit"
          >
            <span className="relative">
              Leer artículo completo
              <span className="absolute -bottom-px left-0 right-0 h-px bg-current origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-300" />
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* ── Right: gradient panel ── */}
        <div
          className="feat-panel relative h-80 md:h-[440px] rounded-2xl overflow-hidden border border-white/[0.06]"
          style={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
        >
          {/* Gradient base */}
          <div className={`absolute inset-0 bg-gradient-to-br ${post.coverGradient}`} />

          {/* Noise */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
          />

          {/* Glow top-right */}
          <div className="absolute top-0 right-0 w-52 h-52 bg-primary/15 rounded-full blur-3xl" />

          {/* Inner content with parallax */}
          <div className="feat-panel-inner absolute inset-0 flex flex-col justify-end p-8">
            <span className="font-cygrotesk text-[5rem] leading-none text-white/[0.05] select-none -mb-2" aria-hidden>
              &ldquo;
            </span>
            <p className="font-cygrotesk font-bold text-white/85 text-xl tracking-tight leading-snug max-w-sm">
              {post.excerpt.split(".")[0]}.
            </p>
            <div className="mt-5">
              <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                {post.category}
              </span>
            </div>
          </div>

          {/* Bottom gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      </div>

      {/* Bottom rule */}
      <div className="h-px w-full bg-white/[0.07] mt-16" />
    </div>
  )
}
