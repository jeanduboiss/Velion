"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const ALL = "Todos"

function BlogCard({ post, locale }: { post: (typeof blogPosts)[0]; locale: string }) {
  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="blog-card group relative h-full flex flex-col"
    >
      <div className="relative flex-1 rounded-[2rem] bg-white/[0.01] backdrop-blur-md border border-white/[0.05] transition-all duration-500 group-hover:bg-white/[0.03] group-hover:border-white/10 group-hover:-translate-y-2 flex flex-col shadow-2xl overflow-hidden">
        
        {/* Premium Image Placeholder (Structured space without actual image) */}
        <div className="relative w-full aspect-[16/10] overflow-hidden p-2">
          <div className="relative h-full w-full rounded-[1.6rem] overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-900 border border-white/5 flex items-center justify-center group">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-1000 bg-[radial-gradient(circle_at_50%_50%,rgba(255,85,0,0.1),transparent_70%)]" />
            
            {/* Subtle Brand Isotype */}
            <div className="relative z-10 w-12 h-12 opacity-10 group-hover:opacity-30 transition-all duration-700 group-hover:scale-110">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
                <path d="M50 0 L55 45 L100 50 L55 55 L50 100 L45 55 L0 50 L45 45 Z" />
              </svg>
            </div>

            {/* Noise Texture */}
            <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] mix-blend-overlay" />
            
            {/* Floating Category Tag */}
            <div className="absolute top-4 left-4">
              <span className="font-poppins text-[7px] tracking-[0.4em] uppercase text-[#ff5500] font-bold bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Content Part */}
        <div className="p-8 pt-4 flex flex-col gap-6 relative z-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]/40" />
              <span className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest">
                {post.readTime} min lectura
              </span>
            </div>

            <h3 className="font-title text-2xl font-medium tracking-tight text-white leading-[1.1] uppercase group-hover:text-primary transition-colors duration-500">
              {post.title}
            </h3>
          </div>

          <p className="line-clamp-2 font-sans text-[14px] leading-relaxed text-zinc-500 font-light group-hover:text-zinc-400 transition-colors duration-500">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
            <span className="font-sans text-[10px] text-zinc-600 uppercase tracking-widest">
              {formatDate(post.date, locale)}
            </span>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
               <span className="font-sans text-[9px] text-[#ff5500] font-bold tracking-widest uppercase">Explorar</span>
               <ArrowUpRight className="w-3 h-3 text-[#ff5500]" />
            </div>
          </div>
        </div>

        {/* Global Noise Overly */}
        <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.015] mix-blend-overlay pointer-events-none" />
      </div>
    </Link>
  )
}

export function BlogGrid() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()

  const nonFeatured = blogPosts.filter((p) => !p.featured)
  const categories  = [ALL, ...Array.from(new Set(nonFeatured.map((p) => p.category)))]
  const [active, setActive] = useState(ALL)

  const shown = active === ALL ? nonFeatured : nonFeatured.filter((p) => p.category === active)

  useEffect(() => {
    const ctx = gsap.context(() => {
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".blog-card", { opacity: 0, y: 36 })
      gsap.to(".blog-card", { opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", overwrite: true })
    })
    return () => ctx.revert()
  }, [active])

  return (
    <div ref={ref} className="w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-24 md:pb-36">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-16">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-px bg-[#ff5500]" />
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#ff5500] font-bold">
              Explorar
            </span>
          </div>
          <h2 className="font-title text-3xl md:text-5xl font-medium tracking-tighter text-white uppercase">
            Todos los <span className="font-serif italic bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent capitalize">Artículos</span>
          </h2>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-sans text-[10px] tracking-[0.25em] uppercase px-6 py-2.5 rounded-full border transition-all duration-300 ${
                active === cat
                  ? "bg-[#ff5500] border-[#ff5500] text-white"
                  : "border-white/10 text-zinc-500 hover:border-white/30 hover:text-white bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {shown.map((post) => (
          <BlogCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-sans text-zinc-600 uppercase tracking-widest text-xs">
            Próximamente más contenido de elite
          </p>
        </div>
      )}
    </div>
  )
}
