"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Clock } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const ALL = "Todos"

/* ── Category accent map ── */
const CATEGORY_ACCENT: Record<string, string> = {
  Visión:    "text-primary border-primary/30 bg-primary/10",
  Filosofía: "text-zinc-300 border-zinc-600/30 bg-zinc-800/40",
  Proceso:   "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Cultura:   "text-violet-400 border-violet-400/30 bg-violet-400/10",
  Producto:  "text-amber-400 border-amber-400/30 bg-amber-400/10",
  Diseño:    "text-sky-400 border-sky-400/30 bg-sky-400/10",
}

function BlogCard({ post, locale }: { post: (typeof blogPosts)[0]; locale: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const accent  = CATEGORY_ACCENT[post.category] ?? "text-zinc-400 border-zinc-600/30 bg-zinc-800/40"

  return (
    <div
      ref={cardRef}
      className="blog-card group flex flex-col border border-white/[0.06] rounded-2xl overflow-hidden bg-white/[0.02] hover:border-white/[0.14] transition-all duration-500 hover:bg-white/[0.04]"
    >
      {/* Gradient panel */}
      <div className="relative h-44 overflow-hidden">
        <div className={`absolute inset-[-10%] bg-gradient-to-br ${post.coverGradient} group-hover:scale-105 transition-transform duration-700`} />

        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
        />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className={`font-poppins text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-full border backdrop-blur-sm ${accent}`}>
            {post.category}
          </span>
        </div>

        {/* Read time */}
        <div className="absolute top-4 right-4 flex items-center gap-1 text-zinc-500">
          <Clock size={8} />
          <span className="font-poppins text-[8px] tracking-[0.15em]">{post.readTime}m</span>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <span className="font-poppins text-[8px] tracking-[0.2em] text-zinc-600 uppercase">
          {formatDate(post.date, locale)}
        </span>

        <h3
          className="font-cygrotesk font-bold text-white leading-tight tracking-tight group-hover:text-primary transition-colors duration-300"
          style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)" }}
        >
          {post.title}
        </h3>

        <p className="font-neue-haas text-zinc-500 text-[13px] leading-relaxed flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="h-px bg-white/[0.05]" />

        <div className="flex items-center justify-between">
          <span className={`font-poppins text-[8px] tracking-[0.25em] uppercase ${accent.split(" ")[0]}`}>
            {post.category}
          </span>
          <Link
            href={`/${locale}/blog/${post.slug}`}
            className="group/lnk inline-flex items-center gap-1 font-neue-haas text-[11px] text-zinc-500 hover:text-white transition-colors duration-200"
          >
            Leer
            <ArrowUpRight className="w-3 h-3 group-hover/lnk:translate-x-0.5 group-hover/lnk:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function BlogGrid() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()

  const nonFeatured = blogPosts.filter((p) => !p.featured)
  const categories  = [ALL, ...Array.from(new Set(nonFeatured.map((p) => p.category)))]
  const [active, setActive] = useState(ALL)

  const shown = active === ALL ? nonFeatured : nonFeatured.filter((p) => p.category === active)

  /* Initial batch animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Heading reveal */
      gsap.from(".grid-heading", {
        opacity: 0, y: 28,
        duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 82%", toggleActions: "play none none reverse" },
      })

      /* Category pills slide in */
      gsap.from(".cat-pill", {
        opacity: 0, x: -14,
        stagger: 0.07, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".cat-row", start: "top 88%", toggleActions: "play none none reverse" },
      })

      /* Rule */
      gsap.from(".grid-rule", {
        scaleX: 0, transformOrigin: "left center",
        duration: 1.1, ease: "power2.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 84%", toggleActions: "play none none reverse" },
      })

      /* Cards initial reveal */
      gsap.set(".blog-card", { opacity: 0, y: 50 })
      ScrollTrigger.batch(".blog-card", {
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", overwrite: true }),
        start: "top 88%",
        once: true,
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  /* Re-animate on filter change */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".blog-card", { opacity: 0, y: 36 })
      gsap.to(".blog-card", {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", overwrite: true
      })
    })
    return () => ctx.revert()
  }, [active])

  return (
    <div ref={ref} className="w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-24 md:pb-36">
      <div className="grid-rule h-px w-full bg-white/[0.07] mb-12" />

      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
        <h2
          className="grid-heading font-cygrotesk font-black text-white leading-none tracking-tighter"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
        >
          Todos los{" "}
          <em className="not-italic italic font-light text-zinc-500">artículos</em>
        </h2>

        {/* Category filter */}
        <div className="cat-row flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`cat-pill font-poppins text-[9px] tracking-[0.22em] uppercase px-4 py-2 rounded-full border transition-all duration-200 ${
                active === cat
                  ? "bg-primary border-primary text-white"
                  : "border-white/[0.1] text-zinc-500 hover:border-white/25 hover:text-zinc-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map((post) => (
          <BlogCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-neue-haas text-zinc-600 text-sm">
            No hay artículos en esta categoría todavía.
          </p>
        </div>
      )}
    </div>
  )
}
