"use client"

import { forwardRef, useRef } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { AnimatedBeam } from "@/components/ui/animated-beam"
import { cn } from "@/lib/utils"

const Circle = forwardRef<
  HTMLDivElement,
  {
    className?: string
    children?: React.ReactNode
    isCenter?: boolean
  }
>(({ className, children, isCenter }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "relative z-20 flex items-center justify-center rounded-full",
        isCenter
          ? "size-24 bg-transparent border-none p-0 shadow-none md:size-32"
          : "size-12 border border-black/10 bg-white/80 p-2.5 shadow-md md:size-16",
        className
      )}
    >
      {children}
    </div>
  )
})
Circle.displayName = "Circle"

export function IntegrationsBeam() {
  const t = useTranslations("home.integrations")
  const containerRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)

  const div1Ref = useRef<HTMLDivElement>(null)
  const div2Ref = useRef<HTMLDivElement>(null)
  const div3Ref = useRef<HTMLDivElement>(null)
  const div4Ref = useRef<HTMLDivElement>(null)
  const div5Ref = useRef<HTMLDivElement>(null)
  const div6Ref = useRef<HTMLDivElement>(null)

  return (
    <section id="integrations-section" className="relative w-full bg-white py-24 md:py-40 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        <div className="mb-20 text-center">
          <h2 className="font-title mb-6 text-4xl font-normal tracking-tight text-black md:text-5xl lg:text-7xl" style={{ letterSpacing: "-0.04em" }}>
            {t("heading")}
          </h2>
          <p className="font-sans mx-auto max-w-xl text-lg font-light text-zinc-600 md:text-xl">
            {t("description")}
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative flex w-full max-w-7xl mx-auto flex-row items-stretch justify-between gap-20 md:gap-32 px-4 md:px-12"
        >
          <div className="flex flex-col justify-center gap-20 md:gap-28">
            <Circle ref={div1Ref}>
              <Image src="/assets/icons/google-color.svg" alt="Google" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
            <Circle ref={div2Ref}>
              <Image src="/assets/icons/notion.svg" alt="Notion" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
            <Circle ref={div3Ref}>
              <Image src="/assets/icons/whatsapp.svg" alt="WhatsApp" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
          </div>

          <div className="flex flex-col justify-center">
            <Circle ref={centerRef} className="size-20 md:size-24">
              <Image
                src="/assets/logos/Velion-03.svg"
                alt="Velion"
                width={64}
                height={64}
                className="h-full w-full object-contain"
                priority
              />
            </Circle>
          </div>

          <div className="flex flex-col justify-center gap-20 md:gap-28">
            <Circle ref={div4Ref}>
              <Image src="/assets/icons/google-color.svg" alt="Drive" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
            <Circle ref={div5Ref}>
              <Image src="/assets/icons/discord.svg" alt="Zapier" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
            <Circle ref={div6Ref}>
              <Image src="/assets/icons/discord.svg" alt="Messenger" width={32} height={32} className="h-8 w-8 opacity-70" />
            </Circle>
          </div>

          {/* Beams Left */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div1Ref}
            toRef={centerRef}
            curvature={-150}
            duration={7}
            delay={0}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div2Ref}
            toRef={centerRef}
            curvature={0}
            duration={7}
            delay={1.5}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div3Ref}
            toRef={centerRef}
            curvature={150}
            duration={7}
            delay={3}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
          />

          {/* Beams Right */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div4Ref}
            toRef={centerRef}
            curvature={-150}
            duration={7}
            delay={0.7}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
            reverse
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div5Ref}
            toRef={centerRef}
            curvature={0}
            duration={7}
            delay={2.2}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
            reverse
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div6Ref}
            toRef={centerRef}
            curvature={150}
            duration={7}
            delay={3.7}
            pathColor="rgb(163, 163, 163)"
            pathWidth={1.5}
            pathOpacity={0.4}
            gradientStartColor="#000000"
            gradientStopColor="#666666"
            reverse
          />
        </div>
      </div>
    </section>
  )
}
