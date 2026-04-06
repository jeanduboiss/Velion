"use client"

import { useEffect, useRef } from "react"
import { Calendar, ChevronDown, TrendingUp, BarChart3, Activity, Target, Milestone, LifeBuoy } from "lucide-react"
import gsap from "gsap"
import { CustomEase } from "gsap/dist/CustomEase"
import { SplitText } from "gsap/dist/SplitText"
import { ScrambleTextPlugin } from "gsap/dist/ScrambleTextPlugin"
import { DrawSVGPlugin } from "gsap/dist/DrawSVGPlugin"
import { VelionCard } from "@/components/dashboard/velion-card"

gsap.registerPlugin(CustomEase, SplitText, ScrambleTextPlugin, DrawSVGPlugin)

CustomEase.create("velion.snap", "M0,0 C0.76,0 0.24,1 1,1")

/* ─── Greeting ─── */

const GREETINGS = { morning: "Buenos días", afternoon: "Buenas tardes", evening: "Buenas noches" } as const

function getGreeting() {
  const h = new Date().getHours()
  return GREETINGS[h < 12 ? "morning" : h < 18 ? "afternoon" : "evening"]
}

/* ─── Data ─── */

const METRICS = [
  { label: "Lorem ipsum", value: "12", delta: "+3" },
  { label: "Dolor sit amet", value: "8", delta: "+2" },
  { label: "Consectetur elit", value: "3", delta: "-1" },
]

const METRIC_FINAL_VALUES = [12, 8, 3]

const ACTIVITY = [
  { text: "Lorem ipsum dolor sit amet consectetur", time: "lorem", dot: "bg-[#ff5500]" },
  { text: "Sed do eiusmod tempor incididunt ut labore", time: "lorem", dot: "bg-emerald-400" },
  { text: "Ut enim ad minim veniam quis nostrud", time: "lorem", dot: "bg-[#ffaa33]" },
  { text: "Duis aute irure dolor in reprehenderit", time: "lorem", dot: "bg-white/30" },
  { text: "Excepteur sint occaecat cupidatat non proident", time: "lorem", dot: "bg-emerald-400" },
]

const MILESTONES = [
  { name: "Lorem ipsum dolor", date: "28 Mar", color: "bg-[#ff5500]" },
  { name: "Sit amet consectetur", date: "05 Abr", color: "bg-white/20" },
  { name: "Adipiscing elit sed", date: "12 Abr", color: "bg-white/20" },
  { name: "Eiusmod tempor", date: "20 Abr", color: "bg-white/20" },
]

const TICKETS = [
  { title: "Lorem ipsum dolor sit amet", priority: "alta" as const },
  { title: "Consectetur adipiscing elit", priority: "media" as const },
  { title: "Sed do eiusmod tempor", priority: "media" as const },
]

/* ─── Component ─── */

interface DashboardOverviewProps {
  userName: string
  isAdmin?: boolean
}

export function DashboardOverview({ userName, isAdmin: isAdminUser }: DashboardOverviewProps) {
  const greeting = getGreeting()

  // Refs
  const wrapperRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const filtersRef = useRef<HTMLDivElement>(null)
  const card1Refs = useRef<(HTMLDivElement | null)[]>([])
  const greetingRef = useRef<HTMLHeadingElement>(null)
  const card2Refs = useRef<(HTMLDivElement | null)[]>([])
  const progressArcRef = useRef<SVGCircleElement>(null)
  const metricValueRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const supportCountRef = useRef<HTMLSpanElement>(null)
  const activityRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // t=0 — ScrambleText on label
      if (labelRef.current) {
        tl.to(labelRef.current, {
          duration: 0.6,
          scrambleText: { text: "Panel de control", chars: "▓▒░█", speed: 0.6 },
          ease: "power2.out",
        }, 0)
      }

      // t=0.1 — Blur → sharp on title (char stagger)
      let titleSplit: SplitText | undefined
      if (titleRef.current) {
        titleSplit = new SplitText(titleRef.current, { type: "chars" })
        tl.from(titleSplit.chars, {
          opacity: 0,
          scale: 1.08,
          filter: "blur(12px)",
          stagger: { amount: 0.4, from: "start" },
          ease: "power3.out",
          duration: 0.7,
        }, 0.1)
      }

      // t=0.15 — Filter buttons
      if (filtersRef.current) {
        const filterChildren = filtersRef.current.children
        tl.from(filterChildren, {
          x: 20,
          opacity: 0,
          stagger: 0.06,
          ease: "power3.out",
          duration: 0.4,
        }, 0.15)
      }

      // t=0.4 — Cards Row 1 (fade + scale)
      const row1Cards = card1Refs.current.filter(Boolean)
      if (row1Cards.length > 0) {
        tl.from(row1Cards, {
          opacity: 0,
          y: 16,
          scale: 0.97,
          transformOrigin: "center top",
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        }, 0.4)
      }

      // t=0.5 — Greeting fade in (no SplitText — preserva el gradient del span)
      if (greetingRef.current) {
        tl.from(greetingRef.current, {
          opacity: 0,
          y: 15,
          ease: "power2.out",
          duration: 0.6,
        }, 0.5)
      }

      // t=0.6 — Cards Row 2 (fade + scale)
      const row2Cards = card2Refs.current.filter(Boolean)
      if (row2Cards.length > 0) {
        tl.from(row2Cards, {
          opacity: 0,
          y: 16,
          scale: 0.97,
          transformOrigin: "center top",
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }, 0.6)
      }

      // t=0.7 — Metric counters
      metricValueRefs.current.forEach((el, i) => {
        if (!el) return
        const finalVal = METRIC_FINAL_VALUES[i]
        if (finalVal === undefined) return
        const proxy = { val: 0 }
        tl.to(proxy, {
          val: finalVal,
          duration: 1.0,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(proxy.val))
          },
        }, 0.7 + i * 0.1)
      })

      // t=0.75 — DrawSVG progress arc
      if (progressArcRef.current) {
        gsap.set(progressArcRef.current, { drawSVG: "0%" })
        tl.to(progressArcRef.current, {
          drawSVG: "72%",
          duration: 1.2,
          ease: "power3.inOut",
        }, 0.75)
      }

      // t=0.85 — Activity items
      if (activityRef.current) {
        const activityItems = activityRef.current.children
        tl.from(activityItems, {
          x: -20,
          opacity: 0,
          stagger: 0.07,
          ease: "power2.out",
          duration: 0.4,
        }, 0.85)
      }

      // t=0.9 — Support counter
      if (supportCountRef.current) {
        const supportEl = supportCountRef.current
        const proxy = { val: 0 }
        tl.to(proxy, {
          val: 3,
          duration: 1.0,
          ease: "power2.out",
          onUpdate: () => {
            supportEl.textContent = String(Math.round(proxy.val))
          },
        }, 0.9)
      }
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  const setCard1Ref = (index: number) => (el: HTMLDivElement | null) => {
    card1Refs.current[index] = el
  }

  const setCard2Ref = (index: number) => (el: HTMLDivElement | null) => {
    card2Refs.current[index] = el
  }

  const setMetricValueRef = (index: number) => (el: HTMLParagraphElement | null) => {
    metricValueRefs.current[index] = el
  }

  return (
    <div ref={wrapperRef} className="flex flex-col gap-6 lg:h-full lg:gap-0">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:mb-4">
        <div>
          <p ref={labelRef} className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2">Panel de control</p>
          <h1 ref={titleRef} className="font-title text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-none">Overview</h1>
        </div>

        <div ref={filtersRef} className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none pb-1">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/70 hover:text-white/90 hover:border-white/[0.12] transition-all text-xs">
            <Calendar className="h-3.5 w-3.5" />
          </button>
          {["01.03.2026", "23.03.2026"].map((d) => (
            <button key={d} className="px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80 hover:text-white hover:border-white/[0.12] transition-all text-xs font-medium">
              {d}
            </button>
          ))}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80 hover:text-white hover:border-white/[0.12] transition-all text-xs font-medium whitespace-nowrap">
            Todos los proyectos
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-6 lg:flex-1 lg:min-h-0">

      {/* Row 1 — 3 cards */}
      <div className="relative lg:flex-1 lg:min-h-0">
        {/* Shadow layer — renderiza DEBAJO de todas las cards */}
        <div className="absolute inset-0 hidden lg:grid lg:grid-cols-12 gap-6 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="col-span-5 rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
          <div className="col-span-4 rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
          <div className="col-span-3 rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
        </div>
        {/* Content layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-full" style={{ position: "relative", zIndex: 10 }}>
        {/* Greeting */}
        <div ref={setCard1Ref(0)} className="lg:col-span-5 min-h-0">
          <VelionCard className="h-full p-6 md:p-8 flex flex-col" expandable>
            <div className="flex-1" />
            <h2 ref={greetingRef} className="font-title text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
              {greeting}, <span className="accent-gradient-text">{userName}</span>
            </h2>
          </VelionCard>
        </div>

        {/* Efficiency */}
        <div ref={setCard1Ref(1)} className="lg:col-span-4 min-h-0">
          <VelionCard className="h-full p-7 flex flex-col" expandable>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-3.5 w-3.5 text-[#ff5500]" />
              <span className="text-xs font-medium text-white/90">Eficiencia del cliente</span>
            </div>
            <div className="flex-1 flex items-center">
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                Lorem ipsum, <span className="text-white font-semibold">dolor sit amet consectetur adipiscing elit</span> sed do{" "}
                <span className="font-title font-black text-white text-2xl">27%</span>
              </p>
            </div>
          </VelionCard>
        </div>

        {/* Metrics */}
        <div ref={setCard1Ref(2)} className="lg:col-span-3 min-h-0">
          <VelionCard className="h-full p-7 flex flex-col" expandable bubbleOffset="bottom-right">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-[#ffaa33]" />
              <span className="text-xs font-medium text-white/90">Métricas clave</span>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-6">
              {METRICS.map((m, i) => (
                <div key={m.label} className="flex items-end justify-between border-b border-white/[0.04] pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-white/35 mb-1">{m.label}</p>
                    <p ref={setMetricValueRef(i)} className="font-title text-2xl font-black text-white leading-none">0</p>
                  </div>
                  <span className={`text-xs font-medium font-mono ${m.delta.startsWith("+") ? "text-emerald-400" : "text-[#ff5500]"}`}>{m.delta}</span>
                </div>
              ))}
            </div>
          </VelionCard>
        </div>
        </div>{/* end content layer */}
      </div>{/* end row 1 */}

      {/* Row 2 — Activity + 3 small cards */}
      <div className="relative lg:flex-1 lg:min-h-0">
        {/* Shadow layer */}
        <div className="absolute inset-0 hidden lg:grid lg:grid-cols-12 gap-6 pointer-events-none" style={{ zIndex: 0 }}>
          <div className="col-span-5 rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
          <div className="col-span-7 grid grid-cols-3 gap-6">
            <div className="rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
            <div className="rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
            <div className="rounded-2xl shadow-[0_0_40px_8px_rgba(0,0,0,0.85)]" />
          </div>
        </div>
        {/* Content layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-full" style={{ position: "relative", zIndex: 10 }}>
        {/* Activity */}
        <div ref={setCard2Ref(0)} className="lg:col-span-5 min-h-0">
          <VelionCard className="h-full p-7 flex flex-col" expandable>
            <div className="flex items-center gap-2 mb-1">
              <Activity className="h-3.5 w-3.5 text-[#ff5500]" />
              <span className="text-xs font-semibold text-white">Actividad reciente</span>
            </div>
            <p className="text-xs text-white/40 mb-6">Lorem ipsum dolor sit amet consectetur</p>
            <div ref={activityRef} className="flex-1 flex flex-col">
              {ACTIVITY.map((item, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-white/[0.04] last:border-0">
                  <div className="flex flex-col items-center pt-1.5">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                    {i < ACTIVITY.length - 1 && <div className="w-px flex-1 bg-white/[0.04] mt-1" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/80 leading-snug">{item.text}</p>
                    <p className="text-xs text-white/40 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </VelionCard>
        </div>

        {/* 3 small cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Progress */}
          <div ref={setCard2Ref(1)}>
            <VelionCard className="h-full p-5 flex flex-col" expandable bubbleOffset="bottom-left">
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-3.5 w-3.5 text-[#ff5500]" />
                <span className="text-xs font-semibold text-white">Progreso del proyecto</span>
              </div>
              <p className="text-xs text-white/40 mb-5">Lorem ipsum: 4 / 6</p>
              <div className="flex-1 flex flex-col items-center justify-center gap-3 py-4">
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                    <circle ref={progressArcRef} cx="50" cy="50" r="42" fill="none" stroke="url(#progressGrad)" strokeWidth="6" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff5500" />
                        <stop offset="100%" stopColor="#ffaa33" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-title text-xl font-black text-white">72%</span>
                  </div>
                </div>
                <p className="text-[10px] text-white/60">Lorem ipsum</p>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/[0.04]">
                <div>
                  <p className="text-[9px] text-white/50">Lorem</p>
                  <p className="text-[11px] font-semibold text-white/80">34 / 47</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-white/50">Lorem</p>
                  <p className="text-[11px] font-semibold text-white/80">18</p>
                </div>
              </div>
            </VelionCard>
          </div>

          {/* Milestones */}
          <div ref={setCard2Ref(2)}>
            <VelionCard className="h-full p-5 flex flex-col" expandable bubbleOffset="top-right">
              <div className="flex items-center gap-2 mb-1">
                <Milestone className="h-3.5 w-3.5 text-[#ff5500]" />
                <span className="text-xs font-semibold text-white">Próximos hitos</span>
              </div>
              <p className="text-xs text-white/40 mb-5">Lorem Q1 2026</p>
              <div className="flex-1 flex flex-col gap-4">
                {MILESTONES.map((m) => (
                  <div key={m.name} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${m.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/90 leading-tight">{m.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">{m.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-white/[0.04] mt-auto">
                <p className="text-[9px] text-white/50">Lorem ipsum</p>
                <p className="text-[11px] font-semibold text-white/80">Lorem — 5 días</p>
              </div>
            </VelionCard>
          </div>

          {/* Support */}
          <div ref={setCard2Ref(3)}>
            <VelionCard className="h-full p-5 flex flex-col" expandable bubbleOffset="bottom-right">
              <div className="flex items-center gap-2 mb-1">
                <LifeBuoy className="h-3.5 w-3.5 text-[#ff5500]" />
                <span className="text-xs font-semibold text-white">Soporte</span>
              </div>
              <p className="text-xs text-white/40 mb-5">Lorem ipsum dolor</p>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-baseline gap-2 mb-2">
                  <span ref={supportCountRef} className="font-title text-4xl font-black text-white leading-none">0</span>
                  <span className="text-[10px] text-white/50">lorem</span>
                </div>
                <div className="flex gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ff5500]/15 text-[#ff5500] text-[10px] font-medium">
                    <span className="w-1 h-1 rounded-full bg-[#ff5500]" />
                    1 alta
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ffaa33]/15 text-[#ffaa33] text-[10px] font-medium">
                    <span className="w-1 h-1 rounded-full bg-[#ffaa33]" />
                    2 media
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {TICKETS.map((t) => (
                    <div key={t.title} className="flex items-center justify-between">
                      <p className="text-[11px] text-white/70 truncate">{t.title}</p>
                      <span className={`text-[9px] shrink-0 ml-2 ${t.priority === "alta" ? "text-[#ff5500]" : "text-white/50"}`}>{t.priority}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/[0.04] mt-auto">
                <div>
                  <p className="text-[9px] text-white/50">Lorem</p>
                  <p className="text-[11px] font-semibold text-white/80">14</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-white/50">Lorem</p>
                  <p className="text-[11px] font-semibold text-white/80">1.2</p>
                </div>
              </div>
            </VelionCard>
          </div>
        </div>
        </div>{/* end content layer */}
      </div>{/* end row 2 */}

      </div>
    </div>
  )
}
