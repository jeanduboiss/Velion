"use client"

import { useTranslations } from "next-intl"
import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useScroll, useTransform } from "framer-motion"

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = value
      const duration = 2000
      const increment = end / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

export function AboutAchievements() {
  const t = useTranslations("About.achievements")
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  const stats = [
    { label: t("projects"), value: 48, suffix: "+" },
    { label: t("clients"), value: 25, suffix: "" },
    { label: t("years"), value: 6, suffix: "" },
    { label: t("uptime"), value: 99, suffix: ".9%" }
  ]

  return (
    <section ref={containerRef} className="relative py-40 overflow-hidden bg-transparent">
      {/* Background Parallax Text */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.03]"
      >
        <h2 className="text-[25vw] font-bold font-cygrotesk uppercase whitespace-nowrap">
          Elite Performance
        </h2>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center md:items-start space-y-4">
              <div className="text-5xl md:text-7xl font-cygrotesk font-bold text-white tracking-tighter">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="h-px w-12 bg-primary/50" />
              <p className="text-zinc-500 font-poppins text-xs tracking-widest uppercase font-medium text-center md:text-left">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
