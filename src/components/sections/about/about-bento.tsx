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
  DeviceMobile,
  Cube,
  ChartLineUp,
  CurrencyDollar,
  Fingerprint,
  Swatches,
  FilmSlate,
  Package,
  Database,
  Cloud,
  ShieldCheck,
  Wrench,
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

interface MemberData {
  name: string
  role: string
  socials: { icon: React.ReactNode; href: string; label: string }[]
  stats: { value: string; suffix: string; label: string; icon: React.ReactNode }[]
  service1: {
    icon: React.ReactNode
    title: string
    description: string
    tags: { icon: React.ReactNode; label: string; count: string }[]
  }
  service2: {
    icon: React.ReactNode
    title: string
    description: string
    tags: { icon: React.ReactNode; label: string; count: string }[]
  }
  expertises: {
    icon: React.ReactNode
    title: string
    subtitle: string
    stats: { label: string; value: string }[]
  }[]
  counter: { label: string; value: string; suffix: string }
  benefits: { eyebrow: string; title: string; items: { icon: React.ReactNode; label: string }[] }
}

/* ─── Datos por miembro ─────────────────────────────────── */

const MEMBERS: MemberData[] = [
  /* ── Jean Dubois — Lead Engineer ── */
  {
    name: "Jean Dubois",
    role: "Lead Engineer",
    socials: [
      { icon: <GithubLogo size={14} weight="light" />, href: "#", label: "GitHub" },
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "99", suffix: "%", label: "Satisfacción", icon: <Star size={11} weight="light" /> },
      { value: "08", suffix: "+", label: "Alianzas", icon: <Users size={11} weight="light" /> },
      { value: "12", suffix: "+", label: "Servicios", icon: <SquaresFour size={11} weight="light" /> },
      { value: "14", suffix: "+", label: "Reconocimientos", icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Code size={18} weight="light" />,
      title: "Desarrollo Web",
      description: "Arquitecturas escalables con código limpio y diseño responsive que cumplen objetivos de negocio y elevan la experiencia de usuario.",
      tags: [
        { icon: <Globe size={10} weight="light" />, label: "SaaS", count: "06" },
        { icon: <ChartBar size={10} weight="light" />, label: "Dashboard", count: "04" },
        { icon: <Rocket size={10} weight="light" />, label: "Landing", count: "08" },
      ],
    },
    service2: {
      icon: <Database size={18} weight="light" />,
      title: "Architecture & Cloud",
      description: "Infraestructura resiliente en AWS con bases de datos optimizadas, CI/CD automatizado y sistemas listos para escalar desde el día uno.",
      tags: [
        { icon: <Cloud size={10} weight="light" />, label: "AWS", count: "10" },
        { icon: <Database size={10} weight="light" />, label: "PostgreSQL", count: "08" },
        { icon: <Wrench size={10} weight="light" />, label: "CI/CD", count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Lightning size={16} weight="light" />,
        title: "Backend",
        subtitle: "APIs robustas y sistemas distribuidos",
        stats: [
          { label: "Experiencia", value: "5+ Años" },
          { label: "Trabajos Realizados", value: "25+" },
          { label: "Stack Principal", value: "Node.js, Go" },
        ],
      },
      {
        icon: <Cloud size={16} weight="light" />,
        title: "Cloud & DevOps",
        subtitle: "Infraestructura como código",
        stats: [
          { label: "Experiencia", value: "4+ Años" },
          { label: "Trabajos Realizados", value: "20+" },
          { label: "Stack Principal", value: "AWS, Docker" },
        ],
      },
      {
        icon: <Code size={16} weight="light" />,
        title: "Full-Stack",
        subtitle: "De la idea al producto en producción",
        stats: [
          { label: "Experiencia", value: "5+ Años" },
          { label: "Trabajos Realizados", value: "30+" },
          { label: "Stack Principal", value: "Next.js, TS" },
        ],
      },
    ],
    counter: { label: "Proyectos Entregados", value: "24", suffix: "+" },
    benefits: {
      eyebrow: "Principios",
      title: "Código que dura",
      items: [
        { icon: <ShieldCheck size={14} weight="light" />, label: "Seguridad ante todo" },
        { icon: <Gauge size={14} weight="light" />, label: "Performance máximo" },
        { icon: <TrendUp size={14} weight="light" />, label: "Escalabilidad garantizada" },
        { icon: <CheckCircle size={14} weight="light" />, label: "Clean Code siempre" },
      ],
    },
  },

  /* ── Lucas Cruz — Frontend Engineer ── */
  {
    name: "Lucas Cruz",
    role: "Frontend Engineer",
    socials: [
      { icon: <GithubLogo size={14} weight="light" />, href: "#", label: "GitHub" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "98", suffix: "%", label: "Satisfacción", icon: <Star size={11} weight="light" /> },
      { value: "06", suffix: "+", label: "Alianzas", icon: <Users size={11} weight="light" /> },
      { value: "08", suffix: "+", label: "Servicios", icon: <SquaresFour size={11} weight="light" /> },
      { value: "12", suffix: "+", label: "Reconocimientos", icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Lightning size={18} weight="light" />,
      title: "Frontend Engineering",
      description: "Interfaces de alto impacto construidas con Next.js y animaciones que dan vida a cada interacción, convirtiendo usuarios en fans.",
      tags: [
        { icon: <Rocket size={10} weight="light" />, label: "Landing", count: "10" },
        { icon: <Globe size={10} weight="light" />, label: "SaaS", count: "06" },
        { icon: <ChartBar size={10} weight="light" />, label: "Portfolio", count: "05" },
      ],
    },
    service2: {
      icon: <DeviceMobile size={18} weight="light" />,
      title: "Mobile Development",
      description: "Aplicaciones móviles fluidas con React Native que funcionan igual de bien en iOS y Android, con la misma calidad que la web.",
      tags: [
        { icon: <DeviceMobile size={10} weight="light" />, label: "iOS", count: "04" },
        { icon: <DeviceMobile size={10} weight="light" />, label: "Android", count: "04" },
        { icon: <Package size={10} weight="light" />, label: "Expo", count: "03" },
      ],
    },
    expertises: [
      {
        icon: <FilmSlate size={16} weight="light" />,
        title: "Animaciones & Motion",
        subtitle: "60fps siempre, sin excusas",
        stats: [
          { label: "Experiencia", value: "4+ Años" },
          { label: "Trabajos Realizados", value: "30+" },
          { label: "Stack Principal", value: "GSAP, Motion" },
        ],
      },
      {
        icon: <Cube size={16} weight="light" />,
        title: "Three.js & WebGL",
        subtitle: "Experiencias 3D en el browser",
        stats: [
          { label: "Experiencia", value: "2+ Años" },
          { label: "Trabajos Realizados", value: "08+" },
          { label: "Stack Principal", value: "Three.js, R3F" },
        ],
      },
      {
        icon: <DeviceMobile size={16} weight="light" />,
        title: "React Native",
        subtitle: "Apps nativas con una sola base",
        stats: [
          { label: "Experiencia", value: "3+ Años" },
          { label: "Trabajos Realizados", value: "10+" },
          { label: "Stack Principal", value: "Expo, RN CLI" },
        ],
      },
    ],
    counter: { label: "Proyectos Frontend", value: "15", suffix: "+" },
    benefits: {
      eyebrow: "Filosofía",
      title: "La interfaz es el producto",
      items: [
        { icon: <Gauge size={14} weight="light" />, label: "60fps en todo" },
        { icon: <DeviceMobile size={14} weight="light" />, label: "Mobile-First siempre" },
        { icon: <FilmSlate size={14} weight="light" />, label: "Animaciones con propósito" },
        { icon: <CheckCircle size={14} weight="light" />, label: "UX Premium" },
      ],
    },
  },

  /* ── Fernando Benites — Growth Strategist ── */
  {
    name: "Fernando Benites",
    role: "Growth Strategist",
    socials: [
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "97", suffix: "%", label: "Satisfacción", icon: <Star size={11} weight="light" /> },
      { value: "10", suffix: "+", label: "Alianzas", icon: <Users size={11} weight="light" /> },
      { value: "06", suffix: "+", label: "Servicios", icon: <SquaresFour size={11} weight="light" /> },
      { value: "08", suffix: "+", label: "Reconocimientos", icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Megaphone size={18} weight="light" />,
      title: "Growth Marketing",
      description: "Estrategias data-driven que conectan el producto con su audiencia ideal, maximizando el retorno y generando crecimiento sostenible.",
      tags: [
        { icon: <ChartLineUp size={10} weight="light" />, label: "Google Ads", count: "12" },
        { icon: <Megaphone size={10} weight="light" />, label: "Meta Ads", count: "10" },
        { icon: <Rocket size={10} weight="light" />, label: "Email", count: "08" },
      ],
    },
    service2: {
      icon: <ChartLineUp size={18} weight="light" />,
      title: "SEO & Analytics",
      description: "Posicionamiento orgánico y análisis de métricas que convierten los datos en decisiones de negocio con impacto real y medible.",
      tags: [
        { icon: <Globe size={10} weight="light" />, label: "SEO", count: "15" },
        { icon: <ChartBar size={10} weight="light" />, label: "Analytics", count: "10" },
        { icon: <TrendUp size={10} weight="light" />, label: "CRO", count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Globe size={16} weight="light" />,
        title: "SEO Técnico",
        subtitle: "Ranking que se mantiene en el tiempo",
        stats: [
          { label: "Experiencia", value: "3+ Años" },
          { label: "Campañas", value: "15+" },
          { label: "Stack Principal", value: "Analytics, GSC" },
        ],
      },
      {
        icon: <CurrencyDollar size={16} weight="light" />,
        title: "Paid Advertising",
        subtitle: "ROI medible desde el primer día",
        stats: [
          { label: "Experiencia", value: "3+ Años" },
          { label: "Campañas", value: "20+" },
          { label: "Stack Principal", value: "Google, Meta" },
        ],
      },
      {
        icon: <ChartLineUp size={16} weight="light" />,
        title: "Growth Hacking",
        subtitle: "Crecimiento acelerado y sostenible",
        stats: [
          { label: "Experiencia", value: "2+ Años" },
          { label: "Proyectos", value: "10+" },
          { label: "Stack Principal", value: "CRO, A/B Test" },
        ],
      },
    ],
    counter: { label: "Campañas Ejecutadas", value: "18", suffix: "+" },
    benefits: {
      eyebrow: "Enfoque",
      title: "Datos, no intuición",
      items: [
        { icon: <ChartLineUp size={14} weight="light" />, label: "ROI Medible" },
        { icon: <Gauge size={14} weight="light" />, label: "Data-Driven siempre" },
        { icon: <TrendUp size={14} weight="light" />, label: "Crecimiento Sostenible" },
        { icon: <CheckCircle size={14} weight="light" />, label: "Conversión Optimizada" },
      ],
    },
  },

  /* ── Juan Benites — Visual Director ── */
  {
    name: "Juan Benites",
    role: "Visual Director",
    socials: [
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
    ],
    stats: [
      { value: "99", suffix: "%", label: "Satisfacción", icon: <Star size={11} weight="light" /> },
      { value: "05", suffix: "+", label: "Alianzas", icon: <Users size={11} weight="light" /> },
      { value: "07", suffix: "+", label: "Servicios", icon: <SquaresFour size={11} weight="light" /> },
      { value: "10", suffix: "+", label: "Reconocimientos", icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <PaintBrush size={18} weight="light" />,
      title: "Product Design",
      description: "Interfaces visualmente impactantes y centradas en el usuario que reflejan la identidad de marca y cautivan a la audiencia desde el primer pixel.",
      tags: [
        { icon: <Fingerprint size={10} weight="light" />, label: "UI/UX", count: "15" },
        { icon: <FilmSlate size={10} weight="light" />, label: "Motion", count: "08" },
        { icon: <Swatches size={10} weight="light" />, label: "Design Sys.", count: "05" },
      ],
    },
    service2: {
      icon: <Swatches size={18} weight="light" />,
      title: "Brand Identity",
      description: "Sistemas de identidad visual coherentes que comunican quién eres antes de que el usuario lea una sola palabra, con guías completas de marca.",
      tags: [
        { icon: <Swatches size={10} weight="light" />, label: "Logo", count: "10" },
        { icon: <PaintBrush size={10} weight="light" />, label: "Brand System", count: "08" },
        { icon: <Package size={10} weight="light" />, label: "Guidelines", count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Fingerprint size={16} weight="light" />,
        title: "UI/UX Design",
        subtitle: "Diseño centrado en el usuario",
        stats: [
          { label: "Experiencia", value: "4+ Años" },
          { label: "Proyectos", value: "25+" },
          { label: "Stack Principal", value: "Figma, Principle" },
        ],
      },
      {
        icon: <Swatches size={16} weight="light" />,
        title: "Brand Systems",
        subtitle: "Identidades que perduran",
        stats: [
          { label: "Experiencia", value: "3+ Años" },
          { label: "Proyectos", value: "15+" },
          { label: "Stack Principal", value: "Identidad, Branding" },
        ],
      },
      {
        icon: <FilmSlate size={16} weight="light" />,
        title: "Motion Design",
        subtitle: "Animación que comunica",
        stats: [
          { label: "Experiencia", value: "3+ Años" },
          { label: "Proyectos", value: "12+" },
          { label: "Stack Principal", value: "After Effects, Rive" },
        ],
      },
    ],
    counter: { label: "Proyectos Diseñados", value: "20", suffix: "+" },
    benefits: {
      eyebrow: "Criterio",
      title: "El diseño es el mensaje",
      items: [
        { icon: <Fingerprint size={14} weight="light" />, label: "Research-Based" },
        { icon: <Swatches size={14} weight="light" />, label: "Brand Coherente" },
        { icon: <CheckCircle size={14} weight="light" />, label: "Pixel Perfect" },
        { icon: <Star size={14} weight="light" />, label: "Diseño Funcional" },
      ],
    },
  },
]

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
      {/* Zona superior — titulo, descripcion */}
      <div className="flex flex-col flex-1 p-6 xl:p-7 gap-5 xl:gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0e0e0e] border border-white/[0.08] flex items-center justify-center text-primary shrink-0">
            {icon}
          </div>
          <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
            {title}
          </h3>
        </div>
        <p className="text-[13px] xl:text-[15px] leading-[1.7] text-white/40 font-sans">
          {description}
        </p>
        {/* Agendar llamada — oculto en laptop, visible en desktop grande */}
        <div className="hidden 2xl:flex flex-1 items-center">
          <Link
            href={`/${locale}/contacto`}
            className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
          >
            <CalendarDots size={15} weight="light" className="text-primary/60" />
            {ctaLabel}
          </Link>
        </div>
      </div>

      {/* Zona inferior — proyectos + marquee: header oculto en laptop */}
      <div className="border-t border-white/[0.06] px-5 xl:px-4 py-4 xl:py-3">
        <div className="hidden 2xl:flex items-center justify-between mb-3 xl:mb-2">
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
          <div className="flex gap-3" style={{ width: "max-content", animation: "bento-marquee 20s linear infinite", willChange: "transform" }}>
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
    <div className="bento-card flex flex-col p-5 xl:p-4 h-full expertise-card">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-[#0e0e0e] border border-white/[0.08] flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
          {title}
        </h3>
      </div>
      <p className="text-[13px] xl:text-[15px] leading-[1.7] text-white/40 mb-3 xl:mb-2">{subtitle}</p>

      <div className="flex flex-col flex-1 justify-around">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`flex items-center justify-between py-2 xl:py-1.5 ${
              i < stats.length - 1 ? "border-b border-white/[0.06]" : ""
            }`}
          >
            <span className="text-[13px] xl:text-[15px] text-white/40">{stat.label}</span>
            <span className="text-[13px] xl:text-[15px] text-foreground font-normal">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <Link
        href={`/${locale}/contacto`}
        className="mt-3 xl:mt-2 hidden 2xl:flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
      >
        <CalendarDots size={15} weight="light" className="text-primary/60" />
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
      <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal">
        {name}
      </h3>
      <p className="text-[13px] xl:text-[15px] text-white/35 mt-0.5 mb-3 xl:mb-2">{role}</p>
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

function ServiceRowMobile({
  icon,
  title,
}: {
  icon: React.ReactNode
  title: string
}) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <Link
      href={`/${locale}/contacto`}
      className="flex items-center justify-between py-3.5 border-b border-white/[0.06] last:border-0"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        <span className="font-title text-[16px] tracking-[-0.02em] text-white/70">{title}</span>
      </div>
      <ArrowUpRight size={14} weight="light" className="text-white/30" />
    </Link>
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
      <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal mb-3 xl:mb-2">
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
  ctaLabel,
}: {
  statusLabel: string
  ctaLabel: string
}) {
  const locale = (useParams()?.locale as string) || "es"
  return (
    <div className="bento-card flex flex-col justify-center 2xl:justify-between p-5 h-full">
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="font-title text-[20px] xl:text-[24px] tracking-premium text-white/90 leading-none">
            {statusLabel}
          </span>
        </div>
      </div>
      <Link
        href={`/${locale}/contacto`}
        className="hidden 2xl:flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-white/[0.04] border border-white/[0.06] text-[12px] text-white/50 hover:bg-white/[0.06] hover:text-white/70 transition-colors"
      >
        <CalendarDots size={13} weight="light" className="text-primary/60" />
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
    <div className="bento-card flex flex-col p-5 xl:p-6 h-full">
      <div className="flex items-center gap-2 mb-auto">
        <div className="w-5 h-5 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <FolderOpen size={11} weight="light" className="text-primary/70" />
        </div>
        <span className="text-[13px] xl:text-[15px] text-white/40">
          {label}
        </span>
      </div>
      <div className="mt-4">
        <span className="font-title leading-none tracking-[-0.04em] text-white/90"
          style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}>
          {value}
        </span>
        <span className="font-title leading-none tracking-[-0.04em] text-primary"
          style={{ fontSize: "clamp(2rem, 3vw, 3rem)" }}>
          {suffix}
        </span>
      </div>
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
      <div className="mb-4">
        <span className="text-[11px] text-primary/60 font-poppins tracking-[0.2em] uppercase block mb-1">
          {eyebrow}
        </span>
        <h3 className="font-title text-[20px] xl:text-[24px] tracking-premium text-foreground font-normal leading-tight">
          {title}
        </h3>
      </div>
      <div className="flex flex-col flex-1 justify-around">
        {items.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 py-2.5 ${
              i < items.length - 1 ? "border-b border-white/[0.06]" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/35 shrink-0">
              {item.icon}
            </div>
            <span className="text-[13px] xl:text-[15px] text-white/55">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Grid content por miembro ─────────────────────────── */

function BentoGridContent({ member }: { member: MemberData }) {
  const t = useTranslations("About.bento")
  return (
    <div className="max-w-[1720px] mx-auto rounded-3xl border border-white/[0.06] bg-[#0c0c0c] p-4 md:p-5 lg:p-3 overflow-hidden lg:h-[calc(100dvh-110px)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(180px,1fr)_minmax(200px,1.3fr)_minmax(200px,1.3fr)_minmax(140px,0.7fr)] lg:grid-rows-[repeat(6,minmax(0,1fr))] lg:h-full gap-2.5 lg:gap-1.5">

        {/* ── Profile — primero en mobile, lg:col1 rows3-6 ── */}
        <div className="order-first md:order-8 lg:order-none lg:col-start-1 lg:row-start-3 lg:row-span-4 overflow-hidden min-h-0">
          <ProfileCard
            name={member.name}
            role={member.role}
            socials={member.socials}
            ctaLabel={t("profileCta")}
          />
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3 lg:gap-1.5 md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2 overflow-hidden min-h-0">
          {member.stats.map((s, i) => (
            <StatCard key={i} value={s.value} suffix={s.suffix} label={s.label} icon={s.icon} />
          ))}
        </div>

        {/* ── Service 1 — lg:col2 rows1-3 ── */}
        <div className="hidden md:block lg:col-start-2 lg:row-start-1 lg:row-span-3 min-w-0 overflow-hidden min-h-0">
          <ServiceCard
            icon={member.service1.icon}
            title={member.service1.title}
            description={member.service1.description}
            ctaLabel={t("scheduleCta")}
            projectsLabel={t("completedProjects")}
            viewProjectsLabel={t("viewProjects")}
            tags={member.service1.tags}
          />
        </div>

        {/* ── Service 2 — lg:col3 rows1-3 ── */}
        <div className="hidden md:block lg:col-start-3 lg:row-start-1 lg:row-span-3 min-w-0 overflow-hidden min-h-0">
          <ServiceCard
            icon={member.service2.icon}
            title={member.service2.title}
            description={member.service2.description}
            ctaLabel={t("scheduleCta")}
            projectsLabel={t("completedProjects")}
            viewProjectsLabel={t("viewProjects")}
            tags={member.service2.tags}
          />
        </div>

        {/* ── Services compactos — solo mobile ── */}
        <div className="bento-card md:hidden px-4 py-1 overflow-hidden min-h-0">
          <ServiceRowMobile icon={member.service1.icon} title={member.service1.title} />
          <ServiceRowMobile icon={member.service2.icon} title={member.service2.title} />
        </div>

        {/* ── Expertises — lg:col2-3 rows4-6 ── */}
        <div className="hidden md:grid md:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-start-4 lg:row-span-3 grid-cols-1 md:grid-cols-3 gap-2 lg:gap-1.5 overflow-hidden min-h-0">
          {member.expertises.map((exp, i) => (
            <ExpertiseCard
              key={i}
              icon={exp.icon}
              title={exp.title}
              subtitle={exp.subtitle}
              stats={exp.stats}
              ctaLabel={t("scheduleCta")}
            />
          ))}
        </div>

        {/* ── Status — lg:col4 row1 ── */}
        <div className="hidden md:block lg:col-start-4 lg:row-start-1 overflow-hidden min-h-0">
          <StatusCard statusLabel={t("status.available")} ctaLabel={t("scheduleCta")} />
        </div>

        {/* ── Counter — lg:col4 rows2-3 ── */}
        <div className="lg:col-start-4 lg:row-start-2 lg:row-span-2 overflow-hidden min-h-0">
          <CounterCard
            label={member.counter.label}
            value={member.counter.value}
            suffix={member.counter.suffix}
          />
        </div>

        {/* ── Benefits — lg:col4 rows4-6 ── */}
        <div className="md:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-4 lg:row-span-3 overflow-hidden min-h-0">
          <BenefitsCard
            eyebrow={member.benefits.eyebrow}
            title={member.benefits.title}
            items={member.benefits.items}
          />
        </div>

      </div>
    </div>
  )
}

/* ─── Componente principal ─────────────────────────────── */

const TOP_OFFSET = 88
const CARD_OFFSET = 8

export function AboutBento() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!sectionRef.current) return

    const isTablet = window.matchMedia("(min-width: 768px)").matches
    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[]

    const ctx = gsap.context(() => {
      // Force GPU layers only on panels that will animate
      panels.forEach(panel => {
        gsap.set(panel, { force3D: true, backfaceVisibility: "hidden" })
      })

      // Pause all marquees initially except first panel
      const allMarquees = sectionRef.current!.querySelectorAll('[style*="bento-marquee"]')

      panels.forEach((panel, i) => {
        const panelMarquees = panel.querySelectorAll('[style*="bento-marquee"]')

        // Only first panel's marquees run initially
        if (i > 0) {
          panelMarquees.forEach(m => { (m as HTMLElement).style.animationPlayState = "paused" })
        }

        // Pin each card
        ScrollTrigger.create({
          trigger: panel,
          start: () => `top ${TOP_OFFSET + i * CARD_OFFSET}px`,
          endTrigger: sectionRef.current!,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          fastScrollEnd: true,
        })

        // Scale and fade while next card comes over
        if (i < panels.length - 1) {
          gsap.to(panel, {
            scale: 0.93,
            opacity: isTablet ? 0.4 : 1,
            ease: "none",
            scrollTrigger: {
              trigger: panels[i + 1],
              start: "top 70%",
              end: () => `top ${TOP_OFFSET + (i + 1) * CARD_OFFSET}px`,
              scrub: 0.3,
              invalidateOnRefresh: true,
              onEnter: () => {
                // Pause current panel's marquees, start next panel's
                panelMarquees.forEach(m => { (m as HTMLElement).style.animationPlayState = "paused" })
                const nextMarquees = panels[i + 1]?.querySelectorAll('[style*="bento-marquee"]')
                nextMarquees?.forEach(m => { (m as HTMLElement).style.animationPlayState = "running" })
              },
              onLeaveBack: () => {
                // Resume current panel's marquees, pause next panel's
                panelMarquees.forEach(m => { (m as HTMLElement).style.animationPlayState = "running" })
                const nextMarquees = panels[i + 1]?.querySelectorAll('[style*="bento-marquee"]')
                nextMarquees?.forEach(m => { (m as HTMLElement).style.animationPlayState = "paused" })
              },
            },
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about-bento" ref={sectionRef} className="relative z-10 px-5 sm:px-8 pb-[5vh]">
      {MEMBERS.map((member, i) => (
        <div
          key={i}
          ref={(el) => { panelRefs.current[i] = el }}
          className="mb-[15vh] last:mb-0"
          style={{
            zIndex: i + 1,
          }}
        >
          <BentoGridContent member={member} />
        </div>
      ))}

      <style jsx global>{`
        .bento-card {
          background: rgb(14, 14, 14);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          min-height: 0;
          contain: layout style paint;
          content-visibility: auto;
          contain-intrinsic-size: 0 200px;
        }
        .bento-card:hover {
          border-color: rgba(255, 255, 255, 0.1);
          transition: border-color 0.3s ease;
        }
        @keyframes bento-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </section>
  )
}
