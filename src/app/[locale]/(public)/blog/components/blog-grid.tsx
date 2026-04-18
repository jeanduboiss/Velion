"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Clock } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const ALL = "Todos"

function BlogCard({ post, locale }: { post: (typeof blogPosts)[0]; locale: string }) {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="blog-card group flex flex-col gap-6"
    >
      {/* Premium Image Container */}
      <div className="relative w-full aspect-[16/10] rounded-[2rem] overflow-hidden bg-zinc-900 border border-white/5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.85] group-hover:brightness-100"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${post.coverGradient} opacity-60 group-hover:opacity-100 transition-opacity duration-700`} />
        )}
        
        {/* Glass Overlay on Hover */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        
        {/* Floating Arrow */}
        <div className="absolute right-6 top-6 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 z-20">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-2xl">
            <ArrowUpRight className="h-6 w-6" />
          </div>
        </div>

        {/* Category Floating */}
        <div className="absolute bottom-6 left-6">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#ff5500]">
            {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 px-2">
        <div className="flex items-center gap-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            {formatDate(post.date, locale)}
          </span>
          <div className="w-1 h-1 rounded-full bg-zinc-700" />
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            {post.readTime} min read
          </span>
        </div>
        
        <h3 className="font-title text-2xl md:text-3xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-[#ff5500] uppercase">
          {post.title}
        </h3>
        
        <p className="line-clamp-2 font-sans text-[14px] leading-relaxed text-zinc-500 font-light">
          {post.excerpt}
        </p>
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

  return (
    <div ref={ref} className="w-full px-5 sm:px-8 md:px-12 lg:px-16 pb-24 md:pb-36">
      <div className="h-px w-full bg-white/[0.05] mb-20" />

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
            Todos los <span className="font-serif italic text-zinc-500 capitalize">artículos</span>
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
