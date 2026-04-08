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
  /** Offset the bubble background to show different regions per card (e.g. "top-left", "bottom-right") */
  bubbleOffset?: "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right"
}

/**
 * Liquid glass card.
 * Background image (Fondo.jpg) lives INSIDE the card,
 * with a frosted glass overlay on top.
 */

export function VelionCard({ children, className, expandable, glass = false, bgPosition = "center", bubbleOffset = "center" }: VelionCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "border border-white/[0.07] hover:border-white/[0.12]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]",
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
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
        </>
      )}

      {/* Left accent bar */}
      <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-[#ff7a2e]/0 via-[#ff7a2e]/35 to-[#ff7a2e]/0 pointer-events-none z-20" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {expandable && (
          <button className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white/30 hover:text-white hover:bg-white/[0.12] transition-all duration-300">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
        {children}
      </div>
    </div>
  )
}
