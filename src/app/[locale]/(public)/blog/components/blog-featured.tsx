"use client"

import { useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { blogPosts, formatDate } from "@/data/blog-posts"
import { useLocale } from "next-intl"

export function BlogFeatured() {
  const ref    = useRef<HTMLDivElement>(null)
  const locale = useLocale()
  const post   = blogPosts.find((p) => p.featured)!

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feat-card-container", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power4.out",
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className="relative w-full px-6 md:px-12 lg:px-16 py-12 md:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-10">
          
          {/* ── Section Label ── */}
          <div className="flex items-center gap-4">
            <div className="w-5 h-px bg-[#ff5500]" />
            <span className="text-[10px] font-sans tracking-[0.4em] text-[#ff5500] font-bold uppercase">
              Artículo destacado
            </span>
          </div>

          <div className="feat-card-container">
            <Link
                href={`/${locale}/blog/${post.slug}`}
                className="group relative flex flex-col gap-8 max-w-5xl mx-auto"
            >
                {/* Premium Image Container (Same style as Grid) */}
                <div className="relative w-full aspect-[21/9] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden bg-[#221d25] border border-white/5 transition-transform duration-700 ease-out group-hover:scale-[1.01] shadow-2xl">
                    {post.image ? (
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.85] group-hover:brightness-100"
                        sizes="100vw"
                        priority
                    />
                    ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${post.coverGradient} opacity-40 group-hover:opacity-60 transition-opacity duration-1000`} />
                    )}
                    
                    {/* Glass Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    
                    {/* Floating Arrow */}
                    <div className="absolute right-8 top-8 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 z-20">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-2xl">
                            <ArrowUpRight className="h-7 w-7" />
                        </div>
                    </div>

                    {/* Category Floating */}
                    <div className="absolute bottom-8 left-8">
                        <span className="font-mono text-[10px] tracking-[0.3em] uppercase px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#ff5500]">
                            {post.category}
                        </span>
                    </div>

                    {/* Subtle Inner Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Content (Same structure as Grid but bigger) */}
                <div className="flex flex-col gap-4 px-4 text-center items-center">
                    <div className="flex items-center gap-4">
                        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
                            {formatDate(post.date, locale)}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-[#ff5500]/40" />
                        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
                            {post.readTime} min read
                        </span>
                    </div>
                    
                    <h3 className="font-title text-4xl md:text-6xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-[#ff5500] uppercase max-w-4xl">
                        {post.title}
                    </h3>
                    
                    <p className="font-sans text-lg md:text-xl text-zinc-400 font-light leading-relaxed max-w-3xl">
                        {post.excerpt}
                    </p>
                </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
