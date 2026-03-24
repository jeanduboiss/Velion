"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"
import { BubbleBackground } from "@/components/animate-ui/components/backgrounds/bubble"

const VELION_BUBBLE_COLORS = {
  first: "255,85,0",     // #ff5500
  second: "20,20,20",    // negro
  third: "30,30,30",     // negro
  fourth: "194,33,15",   // #c2210f
  fifth: "25,25,25",     // negro
  sixth: "255,122,46",   // #ff7a2e
} as const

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
const BUBBLE_TRANSLATE = {
  "center": "",
  "top-left": "translate-x-[-40%] translate-y-[-40%]",
  "top-right": "translate-x-[40%] translate-y-[-40%]",
  "bottom-left": "translate-x-[-40%] translate-y-[40%]",
  "bottom-right": "translate-x-[40%] translate-y-[40%]",
} as const

export function VelionCard({ children, className, expandable, glass = false, bgPosition = "center", bubbleOffset = "center" }: VelionCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "border border-white/[0.05] hover:border-white/[0.10]",
        "shadow-[inset_0_0.5px_0_0_rgba(255,255,255,0.05),0_0_0_0.5px_rgba(255,255,255,0.03)]",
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
          {/* Animated bubble background */}
          <BubbleBackground
            interactive={false}
            colors={VELION_BUBBLE_COLORS}
            className={cn("absolute inset-0 opacity-20", BUBBLE_TRANSLATE[bubbleOffset])}
          />
          {/* Glassmorphism surface */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          />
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
