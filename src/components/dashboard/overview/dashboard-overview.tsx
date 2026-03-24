"use client"

import { motion } from "framer-motion"
import { Calendar, ChevronDown } from "lucide-react"
import { VelionCard } from "@/components/dashboard/velion-card"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
}

function getGreetingKey(): "morning" | "afternoon" | "evening" {
  const hour = new Date().getHours()
  if (hour < 12) return "morning"
  if (hour < 18) return "afternoon"
  return "evening"
}

const greetings = {
  morning: "Buenos días",
  afternoon: "Buenas tardes",
  evening: "Buenas noches",
}

interface DashboardOverviewProps {
  userName: string
}

export function DashboardOverview({ userName }: DashboardOverviewProps) {
  const greeting = greetings[getGreetingKey()]
  return (
    <div className="min-h-full">
      {/* Title + filters row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
        {/* Title area */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">
            Panel de control
          </p>
          <h1 className="font-title text-4xl md:text-5xl font-black tracking-tight text-white leading-none">
            Overview
          </h1>
        </div>

        {/* Filters — date range + account selector like Kanto */}
        <motion.div
          className="flex items-center gap-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/70 hover:text-white/90 hover:border-white/[0.12] transition-all text-xs">
            <Calendar className="h-3.5 w-3.5" />
          </button>
          <button className="px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80 hover:text-white hover:border-white/[0.12] transition-all text-xs font-medium">
            01.03.2026
          </button>
          <button className="px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80 hover:text-white hover:border-white/[0.12] transition-all text-xs font-medium">
            23.03.2026
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80 hover:text-white hover:border-white/[0.12] transition-all text-xs font-medium">
            Todos los proyectos
            <ChevronDown className="h-3 w-3" />
          </button>
        </motion.div>
      </div>

      {/* Three-card layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 1 — large. Number top-left, content at bottom */}
        <motion.div
          className="lg:col-span-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.05}
        >
          <VelionCard className="h-full min-h-[325px] p-8 md:p-10 flex flex-col" expandable>
            <div className="flex-1" />
            <h2 className="font-title text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
              {greeting}, <span className="accent-gradient-text">{userName}</span>
            </h2>
          </VelionCard>
        </motion.div>

        {/* Card 2 — subtitle top, main text centered */}
        <motion.div
          className="lg:col-span-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          <VelionCard className="h-full min-h-[325px] p-7 flex flex-col" expandable glass bgPosition="30% 20%">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
              <span className="text-xs font-medium text-white/90">
                Eficiencia del cliente
              </span>
            </div>

            <div className="flex-1 flex items-center">
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                Lorem ipsum,{" "}
                <span className="text-white font-semibold">
                  dolor sit amet consectetur adipiscing elit
                </span>{" "}
                sed do{" "}
                <span className="font-title font-black text-white text-2xl">
                  27%
                </span>
              </p>
            </div>
          </VelionCard>
        </motion.div>

        {/* Card 3 — key metrics summary */}
        <motion.div
          className="lg:col-span-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.15}
        >
          <VelionCard className="h-full min-h-[325px] p-7 flex flex-col" expandable>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ffaa33]" />
              <span className="text-xs font-medium text-white/90">
                Métricas clave

              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-6">
              {/* Metric items */}
              {[
                { label: "Lorem ipsum", value: "12", delta: "+3" },
                { label: "Dolor sit amet", value: "8", delta: "+2" },
                { label: "Consectetur elit", value: "3", delta: "-1" },
              ].map((m) => (
                <div key={m.label} className="flex items-end justify-between border-b border-white/[0.04] pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-white/50 mb-1">
                      {m.label}
                    </p>
                    <p className="font-title text-2xl font-black text-white leading-none">
                      {m.value}
                    </p>
                  </div>
                  <span className={`text-xs font-medium ${m.delta.startsWith("+") ? "text-emerald-400" : "text-[#ff5500]"}`}>
                    {m.delta}
                  </span>
                </div>
              ))}
            </div>
          </VelionCard>
        </motion.div>
      </div>

      {/* Row 2 — Activity feed + 3 contextual cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
        {/* Activity feed — recent project events */}
        <motion.div
          className="lg:col-span-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
        >
          <VelionCard className="h-full p-7 flex flex-col" expandable glass bgPosition="60% 70%">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
              <span className="text-xs font-semibold text-white">
                Actividad reciente
              </span>
            </div>
            <p className="text-[10px] text-white/50 mb-6">
              Lorem ipsum dolor sit amet consectetur
            </p>

            {/* Timeline feed */}
            <div className="flex-1 flex flex-col gap-0">
              {[
                { text: "Lorem ipsum dolor sit amet consectetur", time: "lorem", dot: "bg-[#ff5500]" },
                { text: "Sed do eiusmod tempor incididunt ut labore", time: "lorem", dot: "bg-emerald-400" },
                { text: "Ut enim ad minim veniam quis nostrud", time: "lorem", dot: "bg-[#ffaa33]" },
                { text: "Duis aute irure dolor in reprehenderit", time: "lorem", dot: "bg-white/30" },
                { text: "Excepteur sint occaecat cupidatat non proident", time: "lorem", dot: "bg-emerald-400" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-white/[0.04] last:border-0">
                  <div className="flex flex-col items-center pt-1.5">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                    {i < 4 && <div className="w-px flex-1 bg-white/[0.04] mt-1" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/90 leading-snug">{item.text}</p>
                    <p className="text-[10px] text-white/50 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </VelionCard>
        </motion.div>

        {/* 3 cards — each different in content and purpose */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Card: Project progress */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
          >
            <VelionCard className="h-full p-5 flex flex-col" expandable>
              <span className="text-xs font-semibold text-white mb-1">
                Progreso del proyecto
              </span>
              <p className="text-[10px] text-white/50 mb-5">
                Lorem ipsum: 4 / 6
              </p>

              {/* Circular-ish progress — ring placeholder */}
              <div className="flex-1 flex flex-col items-center justify-center gap-3 py-4">
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke="url(#progressGrad)" strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${0.72 * 264} ${264}`}
                    />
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
          </motion.div>

          {/* Card: Upcoming milestones */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <VelionCard className="h-full p-5 flex flex-col" expandable>
              <span className="text-xs font-semibold text-white mb-1">
                Próximos hitos
              </span>
              <p className="text-[10px] text-white/50 mb-5">
                Lorem Q1 2026
              </p>

              <div className="flex-1 flex flex-col gap-4">
                {[
                  { name: "Lorem ipsum dolor", date: "28 Mar", status: "En curso", color: "bg-[#ff5500]" },
                  { name: "Sit amet consectetur", date: "05 Abr", status: "Pendiente", color: "bg-white/20" },
                  { name: "Adipiscing elit sed", date: "12 Abr", status: "Pendiente", color: "bg-white/20" },
                  { name: "Eiusmod tempor", date: "20 Abr", status: "Pendiente", color: "bg-white/20" },
                ].map((milestone) => (
                  <div key={milestone.name} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${milestone.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/90 leading-tight">{milestone.name}</p>
                      <p className="text-[10px] text-white/50 mt-0.5">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/[0.04] mt-auto">
                <p className="text-[9px] text-white/50">Lorem ipsum</p>
                <p className="text-[11px] font-semibold text-white/80">Lorem — 5 días</p>
              </div>
            </VelionCard>
          </motion.div>

          {/* Card: Support / Tickets */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <VelionCard className="h-full p-5 flex flex-col" expandable>
              <span className="text-xs font-semibold text-white mb-1">
                Soporte
              </span>
              <p className="text-[10px] text-white/50 mb-5">
                Lorem ipsum dolor
              </p>

              {/* Big number */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-title text-4xl font-black text-white leading-none">3</span>
                  <span className="text-[10px] text-white/50">lorem</span>
                </div>
                <div className="flex gap-4 mb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                    <span className="text-[10px] text-white/60">1 lorem</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#ffaa33]" />
                    <span className="text-[10px] text-white/60">2 ipsum</span>
                  </div>
                </div>

                {/* Recent items */}
                <div className="flex flex-col gap-2">
                  {[
                    { title: "Lorem ipsum dolor sit amet", priority: "alta" },
                    { title: "Consectetur adipiscing elit", priority: "media" },
                    { title: "Sed do eiusmod tempor", priority: "media" },
                  ].map((ticket) => (
                    <div key={ticket.title} className="flex items-center justify-between">
                      <p className="text-[11px] text-white/70 truncate">{ticket.title}</p>
                      <span className={`text-[9px] shrink-0 ml-2 ${ticket.priority === "alta" ? "text-[#ff5500]" : "text-white/50"}`}>
                        {ticket.priority}
                      </span>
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
          </motion.div>
        </div>
      </div>
    </div>
  )
}
