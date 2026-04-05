"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

gsap.registerPlugin(ScrollTrigger)

const ALL = "Todos"

export function BlogGrid() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()

  const categories  = [ALL, ...Array.from(new Set(blogPosts.map((p) => p.category)))]
  const [active, setActive] = useState(ALL)

  const posts = blogPosts.filter((p) => !p.featured)
  const shown = active === ALL ? posts : posts.filter((p) => p.category === active)

  /* ── GSAP: ScrollTrigger.batch on cards ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Section heading reveal */
      gsap.from(".grid-heading", {
        opacity: 0, y: 32,
        duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      })

      /* Category pills wipe in */
      gsap.from(".cat-pill", {
        opacity: 0, x: -16, stagger: 0.06, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".cat-row", start: "top 85%" },
      })

      /* Cards: batch stagger on enter */
      gsap.set(".blog-card", { opacity: 0, y: 48 })

      ScrollTrigger.batch(".blog-card", {
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1, y: 0,
            stagger: 0.11,
            duration: 0.85,
            ease: "power3.out",
            overwrite: true,
          }),
        start: "top 88%",
        once: true,
      })

      /* Subtle horizontal rule entrance */
      gsap.from(".grid-rule", {
        scaleX: 0, transformOrigin: "left center",
        duration: 1, ease: "power2.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  /* Re-run batch when filter changes */
  useEffect(() => {
    gsap.set(".blog-card", { opacity: 0, y: 36 })
    gsap.to(".blog-card", {
      opacity: 1, y: 0,
      stagger: 0.08,
      duration: 0.7,
      ease: "power3.out",
      delay: 0.05,
    })
  }, [active])

  return (
    <div ref={ref} className="w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-20 md:pb-32">
      {/* ── Section header ── */}
      <div className="grid-rule h-px w-full bg-white/[0.07] mb-12" />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
        <h2
          className="grid-heading font-title font-medium tracking-[-0.04em] text-white leading-[0.92]"
          style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}
        >
          Todos los{" "}
          <em className="font-serif not-italic italic font-normal text-white/70">artículos</em>
        </h2>

        {/* Category filter */}
        <div className="cat-row flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`cat-pill font-mono text-[10px] tracking-[0.2em] uppercase px-4 py-2 rounded-full border transition-all duration-200 ${
                active === cat
                  ? "bg-[#ff5500] border-[#ff5500] text-white"
                  : "border-white/[0.1] text-white/40 hover:border-white/30 hover:text-white/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Cards grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map((post) => (
          <BlogCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>
    </div>
  )
}

/* ─── Single blog card ─── */
function BlogCard({
  post,
  locale,
}: {
  post: (typeof blogPosts)[0]
  locale: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  /* Per-card: image parallax on scroll */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".card-panel-inner", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      })
    }, cardRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={cardRef} className="blog-card group flex flex-col border border-white/[0.06] rounded-2xl overflow-hidden bg-white/[0.02] hover:border-white/[0.12] transition-colors duration-300">
      {/* ── Gradient panel ── */}
      <div className="relative h-44 overflow-hidden">
        <div className={`card-panel-inner absolute inset-[-12%] bg-gradient-to-br ${post.coverGradient}`} />

        {/* Noise */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/60 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/[0.08]">
            {post.category}
          </span>
        </div>

        {/* Read time */}
        <div className="absolute top-4 right-4">
          <span className="font-mono text-[9px] tracking-[0.15em] text-white/30">
            {post.readTime} min
          </span>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 bg-[#ff5500]/0 group-hover:bg-[#ff5500]/5 transition-colors duration-500" />
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Date */}
        <span className="font-mono text-[9px] tracking-[0.18em] text-white/25">
          {formatDate(post.date, locale)}
        </span>

        {/* Title */}
        <h3
          className="font-title font-medium tracking-[-0.04em] text-white leading-[0.95] group-hover:text-[#ff5500] transition-colors duration-300"
          style={{ fontSize: "clamp(1.1rem, 2vw, 1.35rem)" }}
        >
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="font-sans text-white/45 text-[13px] leading-relaxed flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Divider */}
        <div className="h-px bg-white/[0.06]" />

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ff5500]">
            {post.category}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="group/lnk inline-flex items-center gap-1 font-sans text-[12px] text-white/40 hover:text-white transition-colors duration-200"
          >
            Leer
            <ArrowUpRight className="w-3 h-3 group-hover/lnk:translate-x-0.5 group-hover/lnk:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}
