"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"

interface VelionCardProps {
  children: React.ReactNode
  className?: string
  expandable?: boolean
  /** Enable the liquid glass background (Fondo.jpg + blur) */
  glass?: boolean
  /** Shift the background image position */
  bgPosition?: string
}

/**
 * Liquid glass card.
 * Background image (Fondo.jpg) lives INSIDE the card,
 * with a frosted glass overlay on top.
 */
export function VelionCard({ children, className, expandable, glass = false, bgPosition = "center" }: VelionCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "border border-white/[0.08] hover:border-white/[0.14]",
        "transition-all duration-500 ease-out",
        className
      )}
    >
      {glass ? (
        <>
          {/* Background image inside card */}
          <div className="absolute inset-0">
            <Image
              src="/assets/images/Fondo.jpg"
              alt=""
              role="presentation"
              fill
              className="object-cover opacity-60"
              style={{ objectPosition: bgPosition }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Frosted glass overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl" />
        </>
      ) : (
        <>
          {/* Same image but heavily darkened — just enough to give blur something to work with */}
          <div className="absolute inset-0">
            <Image
              src="/assets/images/Fondo.jpg"
              alt=""
              role="presentation"
              fill
              className="object-cover opacity-30"
              style={{ objectPosition: bgPosition }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-3xl" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {expandable && (
          <button className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white/40 hover:text-white hover:bg-white/[0.12] transition-all duration-300">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
        {children}
      </div>
    </div>
  )
}
