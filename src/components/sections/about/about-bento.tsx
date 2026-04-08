"use client"

import { useTranslations } from "next-intl"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  Code,
  PaintBrush,
  Lightning,
  Globe,
  ChartBar,
  Briefcase,
  Rocket,
  Star,
  Users,
  SquaresFour,
  Trophy,
  GithubLogo,
  LinkedinLogo,
  InstagramLogo,
  Terminal,
  CalendarDots,
  FolderOpen,
  ArrowUpRight,
  Clock,
  CheckCircle,
  TrendUp,
  Gauge,
  Megaphone,
} from "@phosphor-icons/react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/* ─── Tipos ────────────────────────────────────────────── */

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  ctaLabel: string
  projectsLabel: string
  viewProjectsLabel: string
  tags: { icon: React.ReactNode; label: string; count: string }[]
}

interface ExpertiseCardProps {
  icon: React.ReactNode
  title: string
  subtitle: string
  stats: { label: string; value: string }[]
  ctaLabel: string
}

/* ─── Sub-componentes ──────────────────────────────────── */

function StatCard({
  value,
  suffix,
  label,
  icon,
}: {
  value: string
  suffix: string
  label: string
  icon: React.ReactNode
}) {
  return (
    <div className="bento-card flex flex-col items-center justify-center gap-4 p-5 xl:gap-2 xl:p-3">
      <span className="font-title text-[4rem] xl:text-[2.6rem] leading-none tracking-premium text-white font-normal">
        {value}
        <span className="text-white/50 text-[2.5rem] xl:text-[1.6rem]">{suffix}</span>
      </span>
      <div className="flex items-center gap-2 px-4 py-1.5 xl:px-3 xl:py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
        <span className="text-primary/70">{icon}</span>
        <span className="text-[14px] xl:text-[11px] text-white/60 font-poppins">
          {label}
        </span>
      </div>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
  ctaLabel,
  projectsLabel,
  viewProjectsLabel,
  tags,
}: ServiceCardProps) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col h-full p-0 overflow-hidden">
      {/* Zona superior */}
      <div className="flex flex-col flex-1 p-6 xl:p-7 gap-5 xl:gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/15 flex items-center justify-center text-primary shrink-0">
            {icon}
          </div>
          <h3 className="font-title text-[22px] xl:text-[26px] tracking-premium text-foreground font-normal">
            {title}
          </h3>
        </div>
        <p className="text-[15px] xl:text-[17px] leading-[1.7] text-white/40 font-sans">
          {description}
        </p>
        <div className="flex-1 flex items-center">
          <Link
            href={`/${locale}/contacto`}
            className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[14px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
          >
            <CalendarDots size={15} weight="light" className="text-primary/60" />
            {ctaLabel}
          </Link>
        </div>
      </div>

      {/* Zona inferior — proyectos con marquee */}
      <div className="border-t border-white/[0.06] px-5 xl:px-4 py-4 xl:py-3">
        <div className="flex items-center justify-between mb-3 xl:mb-2">
          <span className="text-[14px] xl:text-[12px] text-white/50 font-sans">
            {projectsLabel}
          </span>
          <Link
            href={`/${locale}/proyectos`}
            className="text-[13px] text-white/30 hover:text-primary transition-colors flex items-center gap-1"
          >
            {viewProjectsLabel}
            <ArrowUpRight size={12} weight="light" />
          </Link>
        </div>
        {/* Marquee infinito con fade en bordes */}
        <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
          <div className="flex gap-3" style={{ width: "max-content", animation: "bento-marquee 20s linear infinite" }}>
            {[...tags, ...tags, ...tags, ...tags].map((tag, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 pr-4 pl-2 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-xl bg-white/[0.06] flex items-center justify-center text-white/40 shrink-0">
                  {tag.icon}
                </div>
                <span className="text-[13px] text-white/55">{tag.label}</span>
                <span className="text-[13px] text-white/25 font-normal">
                  {tag.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ExpertiseCard({
  icon,
  title,
  subtitle,
  stats,
  ctaLabel,
}: ExpertiseCardProps) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col p-5 xl:p-4 h-full">
      <div className="flex items-center gap-2 mb-0.5">
        <div className="w-7 h-7 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
          {icon}
        </div>
        <h3 className="font-title text-[14px] tracking-premium text-foreground font-normal">
          {title}
        </h3>
      </div>
      <p className="text-[11px] text-white/35 mb-3 xl:mb-2">{subtitle}</p>

      <div className="flex flex-col flex-1 justify-around">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`flex items-center justify-between py-2 xl:py-1.5 ${
              i < stats.length - 1 ? "border-b border-white/[0.06]" : ""
            }`}
          >
            <span className="text-[12px] text-white/40">{stat.label}</span>
            <span className="text-[13px] text-foreground font-normal">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/${locale}/contacto`}
        className="mt-3 xl:mt-2 flex items-center justify-center gap-2 w-full py-2 xl:py-1.5 rounded-xl border border-white/[0.08] text-[12px] text-white/60 hover:bg-white/[0.04] hover:text-white/80 transition-colors"
      >
        <CalendarDots size={12} weight="light" />
        {ctaLabel}
      </Link>
    </div>
  )
}

function ProfileCard({
  name,
  role,
  socials,
  ctaLabel,
}: {
  name: string
  role: string
  socials: { icon: React.ReactNode; href: string; label: string }[]
  ctaLabel: string
}) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col items-center justify-center p-5 xl:p-3 text-center h-full">
      <div className="w-16 h-16 xl:w-12 xl:h-12 rounded-full border-2 border-white/[0.08] bg-white/[0.04] flex items-center justify-center mb-3 xl:mb-2 overflow-hidden">
        <Terminal size={24} weight="light" className="text-primary/60" />
      </div>
      <h3 className="font-title text-[15px] tracking-premium text-foreground font-normal">
        {name}
      </h3>
      <p className="text-[11px] text-white/35 mt-0.5 mb-3 xl:mb-2">{role}</p>
      <div className="flex items-center gap-2 mb-3 xl:mb-2">
        {socials.map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="w-7 h-7 rounded-full border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/30 transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </div>
      <Link
        href={`/${locale}/nosotros`}
        className="px-5 py-2 rounded-full bg-primary text-white text-[12px] font-normal hover:bg-primary/90 transition-colors"
      >
        {ctaLabel}
      </Link>
    </div>
  )
}

function WorksGalleryCard({
  eyebrow,
  title,
  ctaLabel,
}: {
  eyebrow: string
  title: string
  ctaLabel: string
}) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col items-center p-5 xl:p-3 text-center h-full">
      <div className="flex items-center gap-1.5 mb-1">
        <FolderOpen size={12} weight="light" className="text-white/30" />
        <span className="text-[10px] text-white/35 font-poppins tracking-wide">
          {eyebrow}
        </span>
      </div>
      <h3 className="font-title text-lg xl:text-base tracking-premium text-foreground font-normal mb-3 xl:mb-2">
        {title}
      </h3>
      <div className="flex gap-1.5 mb-4 xl:mb-2 w-full justify-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-20 h-12 rounded-xl bg-white/[0.04] border border-white/[0.06] overflow-hidden"
            style={{ transform: i === 1 ? "translateY(4px)" : "translateY(0)" }}
          >
            <div className="w-full h-full bg-gradient-to-br from-primary/5 to-transparent" />
          </div>
        ))}
      </div>
      <Link
        href={`/${locale}/proyectos`}
        className="mt-auto px-5 py-2 rounded-full bg-primary text-white text-[12px] font-normal hover:bg-primary/90 transition-colors"
      >
        {ctaLabel}
      </Link>
    </div>
  )
}

function StatusCard({
  statusLabel,
  typeLabel,
  ctaLabel,
}: {
  statusLabel: string
  typeLabel: string
  ctaLabel: string
}) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col p-5 h-full">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[12px] text-white/60">{statusLabel}</span>
      </div>
      <div className="flex items-center gap-1.5 mb-3">
        <Rocket size={12} weight="light" className="text-white/25" />
        <span className="text-[12px] text-white/35">{typeLabel}</span>
      </div>
      <Link
        href={`/${locale}/contacto`}
        className="mt-auto flex items-center justify-center gap-2 w-full py-2 rounded-xl border border-white/[0.08] text-[11px] text-white/60 hover:bg-white/[0.04] hover:text-white/80 transition-colors"
      >
        <CalendarDots size={12} weight="light" />
        {ctaLabel}
      </Link>
    </div>
  )
}

function CounterCard({
  label,
  value,
  suffix,
}: {
  label: string
  value: string
  suffix: string
}) {
  return (
    <div className="bento-card flex flex-col items-center justify-center p-5 xl:p-3 text-center h-full">
      <div className="flex items-center gap-1.5 mb-2">
        <FolderOpen size={12} weight="light" className="text-white/30" />
        <span className="text-[10px] text-white/35 font-poppins tracking-wide">
          {label}
        </span>
      </div>
      <span className="font-title text-[3.5rem] xl:text-[2.8rem] leading-none tracking-premium text-foreground font-normal">
        {value}
        <span className="text-primary text-[2rem] xl:text-[1.6rem]">{suffix}</span>
      </span>
    </div>
  )
}

function BenefitsCard({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string
  title: string
  items: { icon: React.ReactNode; label: string }[]
}) {
  return (
    <div className="bento-card flex flex-col p-5 h-full">
      <div className="flex items-center gap-1.5 mb-0.5">
        <Star size={12} weight="light" className="text-primary/60" />
        <span className="text-[10px] text-white/35 font-poppins tracking-wide">
          {eyebrow}
        </span>
      </div>
      <h3 className="font-title text-[15px] tracking-premium text-foreground font-normal mb-3">
        {title}
      </h3>
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/30 shrink-0">
              {item.icon}
            </div>
            <span className="text-[12px] text-white/50">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Componente principal ─────────────────────────────── */

export function AboutBento() {
  const t = useTranslations("About.bento")
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll(".bento-card")
      if (!cards) return

      gsap.set(cards, { opacity: 0, y: 20 })

      ScrollTrigger.batch(cards, {
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
          })
        },
        start: "top 92%",
        once: true,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative z-10 px-5 sm:px-8 py-8 md:py-12 xl:pt-8 xl:pb-20">
      <div className="max-w-[1720px] mx-auto rounded-3xl border border-white/[0.06] bg-[#0c0c0c] p-4 md:p-6 xl:p-4 overflow-hidden xl:h-[calc(100svh-200px)]">
        {/* ─── CSS Grid 4 columnas ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[400px_1fr_1fr_320px] xl:grid-rows-[repeat(6,minmax(0,1fr))] xl:h-full gap-2.5 xl:gap-2">
          {/* ═══ COLUMNA 1 — Stats + Profile + Gallery ═══ */}

          {/* Stats 2×2 */}
          <div className="grid grid-cols-2 gap-3 xl:gap-2 xl:col-start-1 xl:row-start-1 xl:row-span-2 overflow-hidden min-h-0">
            <StatCard
              value="99"
              suffix="%"
              label={t("stats.satisfaction")}
              icon={<Star size={11} weight="light" />}
            />
            <StatCard
              value="08"
              suffix="+"
              label={t("stats.partnerships")}
              icon={<Users size={11} weight="light" />}
            />
            <StatCard
              value="12"
              suffix="+"
              label={t("stats.services")}
              icon={<SquaresFour size={11} weight="light" />}
            />
            <StatCard
              value="14"
              suffix="+"
              label={t("stats.accolades")}
              icon={<Trophy size={11} weight="light" />}
            />
          </div>

          {/* Profile Card */}
          <div className="xl:col-start-1 xl:row-start-3 xl:row-span-2 overflow-hidden min-h-0">
            <ProfileCard
              name="Jean Dubois"
              role="Lead Engineer"
              socials={[
                { icon: <GithubLogo size={14} weight="light" />, href: "#", label: "GitHub" },
                { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
                { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
              ]}
              ctaLabel={t("profileCta")}
            />
          </div>

          {/* Works Gallery */}
          <div className="xl:col-start-1 xl:row-start-5 xl:row-span-2 overflow-hidden min-h-0">
            <WorksGalleryCard
              eyebrow={t("gallery.eyebrow")}
              title={t("gallery.title")}
              ctaLabel={t("gallery.cta")}
            />
          </div>

          {/* ═══ COLUMNA 2 — Web Development + Frontend ═══ */}

          <div className="xl:col-start-2 xl:row-start-1 xl:row-span-3 min-w-0 overflow-hidden min-h-0">
            <ServiceCard
              icon={<Code size={18} weight="light" />}
              title={t("services.dev.title")}
              description={t("services.dev.description")}
              ctaLabel={t("scheduleCta")}
              projectsLabel={t("completedProjects")}
              viewProjectsLabel={t("viewProjects")}
              tags={[
                { icon: <Globe size={10} weight="light" />, label: "SaaS", count: "06" },
                { icon: <ChartBar size={10} weight="light" />, label: "Dashboard", count: "04" },
                { icon: <Rocket size={10} weight="light" />, label: "Landing", count: "08" },
              ]}
            />
          </div>

          <div className="xl:col-start-2 xl:row-start-4 xl:row-span-3 overflow-hidden min-h-0">
            <ExpertiseCard
              icon={<Lightning size={16} weight="light" />}
              title={t("expertise.frontend.title")}
              subtitle={t("expertise.frontend.subtitle")}
              stats={[
                { label: t("expertise.experience"), value: t("expertise.frontend.experience") },
                { label: t("expertise.completedWorks"), value: t("expertise.frontend.works") },
                { label: t("expertise.stack"), value: t("expertise.frontend.stackValue") },
              ]}
              ctaLabel={t("scheduleCta")}
            />
          </div>

          {/* ═══ COLUMNA 3 — Product Design + Cloud ═══ */}

          <div className="xl:col-start-3 xl:row-start-1 xl:row-span-3 min-w-0 overflow-hidden min-h-0">
            <ServiceCard
              icon={<PaintBrush size={18} weight="light" />}
              title={t("services.design.title")}
              description={t("services.design.description")}
              ctaLabel={t("scheduleCta")}
              projectsLabel={t("completedProjects")}
              viewProjectsLabel={t("viewProjects")}
              tags={[
                { icon: <PaintBrush size={10} weight="light" />, label: "UI/UX", count: "05" },
                { icon: <SquaresFour size={10} weight="light" />, label: "Brand", count: "03" },
                { icon: <Star size={10} weight="light" />, label: "Motion", count: "04" },
              ]}
            />
          </div>

          <div className="xl:col-start-3 xl:row-start-4 xl:row-span-3 overflow-hidden min-h-0">
            <ExpertiseCard
              icon={<Globe size={16} weight="light" />}
              title={t("expertise.cloud.title")}
              subtitle={t("expertise.cloud.subtitle")}
              stats={[
                { label: t("expertise.experience"), value: t("expertise.cloud.experience") },
                { label: t("expertise.completedWorks"), value: t("expertise.cloud.works") },
                { label: t("expertise.stack"), value: t("expertise.cloud.stackValue") },
              ]}
              ctaLabel={t("scheduleCta")}
            />
          </div>

          {/* ═══ COLUMNA 4 — Status + Counter + Growth + Benefits ═══ */}

          <div className="xl:col-start-4 xl:row-start-1 overflow-hidden min-h-0">
            <StatusCard
              statusLabel={t("status.available")}
              typeLabel={t("status.type")}
              ctaLabel={t("scheduleCta")}
            />
          </div>

          <div className="xl:col-start-4 xl:row-start-2 xl:row-span-2 overflow-hidden min-h-0">
            <CounterCard
              label={t("counter.label")}
              value="24"
              suffix="+"
            />
          </div>

          <div className="xl:col-start-4 xl:row-start-4 xl:row-span-1 overflow-hidden min-h-0">
            <ExpertiseCard
              icon={<Megaphone size={16} weight="light" />}
              title={t("expertise.growth.title")}
              subtitle={t("expertise.growth.subtitle")}
              stats={[
                { label: t("expertise.experience"), value: t("expertise.growth.experience") },
                { label: t("expertise.completedWorks"), value: t("expertise.growth.works") },
                { label: t("expertise.stack"), value: t("expertise.growth.stackValue") },
              ]}
              ctaLabel={t("scheduleCta")}
            />
          </div>

          <div className="xl:col-start-4 xl:row-start-5 xl:row-span-2 overflow-hidden min-h-0">
            <BenefitsCard
              eyebrow={t("benefits.eyebrow")}
              title={t("benefits.title")}
              items={[
                { icon: <Gauge size={14} weight="light" />, label: t("benefits.items.speed") },
                { icon: <Clock size={14} weight="light" />, label: t("benefits.items.turnaround") },
                { icon: <TrendUp size={14} weight="light" />, label: t("benefits.items.tracking") },
                { icon: <CheckCircle size={14} weight="light" />, label: t("benefits.items.quality") },
              ]}
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .bento-card {
          background: rgb(14, 14, 14);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          min-height: 0;
        }
        .bento-card:hover {
          border-color: rgba(255, 255, 255, 0.1);
          transition: border-color 0.3s ease;
        }
        @keyframes bento-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
