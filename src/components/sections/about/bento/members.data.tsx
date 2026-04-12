import {
  Code,
  PaintBrush,
  Lightning,
  Globe,
  ChartBar,
  Rocket,
  Star,
  Users,
  SquaresFour,
  Trophy,
  GithubLogo,
  LinkedinLogo,
  InstagramLogo,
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
import type { Locale, LocalizedMemberData, LocalizedText, MemberData } from "./types"

const MEMBERS_RAW: LocalizedMemberData[] = [
  /* ── Jean Dubois — CEO ── */
  {
    name: "Jean Dubois",
    role: { es: "CEO", en: "CEO" },
    socials: [
      { icon: <GithubLogo size={14} weight="light" />, href: "#", label: "GitHub" },
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "99", suffix: "%", label: { es: "Satisfacción", en: "Satisfaction" }, icon: <Star size={11} weight="light" /> },
      { value: "08", suffix: "+", label: { es: "Alianzas", en: "Partners" }, icon: <Users size={11} weight="light" /> },
      { value: "12", suffix: "+", label: { es: "Servicios", en: "Services" }, icon: <SquaresFour size={11} weight="light" /> },
      { value: "14", suffix: "+", label: { es: "Reconocimientos", en: "Awards" }, icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Code size={18} weight="light" />,
      title: { es: "Desarrollo Web", en: "Web Development" },
      description: {
        es: "Arquitecturas escalables con código limpio y diseño responsive que cumplen objetivos de negocio y elevan la experiencia de usuario.",
        en: "Scalable architectures with clean code and responsive design that meet business goals and elevate the user experience.",
      },
      tags: [
        { icon: <Globe size={10} weight="light" />, label: { es: "SaaS", en: "SaaS" }, count: "06" },
        { icon: <ChartBar size={10} weight="light" />, label: { es: "Dashboard", en: "Dashboard" }, count: "04" },
        { icon: <Rocket size={10} weight="light" />, label: { es: "Landing", en: "Landing" }, count: "08" },
      ],
    },
    service2: {
      icon: <Database size={18} weight="light" />,
      title: { es: "Architecture & Cloud", en: "Architecture & Cloud" },
      description: {
        es: "Infraestructura resiliente en AWS con bases de datos optimizadas, CI/CD automatizado y sistemas listos para escalar desde el día uno.",
        en: "Resilient AWS infrastructure with optimized databases, automated CI/CD, and systems ready to scale from day one.",
      },
      tags: [
        { icon: <Cloud size={10} weight="light" />, label: { es: "AWS", en: "AWS" }, count: "10" },
        { icon: <Database size={10} weight="light" />, label: { es: "PostgreSQL", en: "PostgreSQL" }, count: "08" },
        { icon: <Wrench size={10} weight="light" />, label: { es: "CI/CD", en: "CI/CD" }, count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Lightning size={16} weight="light" />,
        title: { es: "Backend", en: "Backend" },
        subtitle: { es: "APIs robustas y sistemas distribuidos", en: "Robust APIs and distributed systems" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "5+ Años", en: "5+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "25+", en: "25+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Node.js, Go", en: "Node.js, Go" } },
        ],
      },
      {
        icon: <Cloud size={16} weight="light" />,
        title: { es: "Cloud & DevOps", en: "Cloud & DevOps" },
        subtitle: { es: "Infraestructura como código", en: "Infrastructure as code" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "4+ Años", en: "4+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "20+", en: "20+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "AWS, Docker", en: "AWS, Docker" } },
        ],
      },
      {
        icon: <Code size={16} weight="light" />,
        title: { es: "Full-Stack", en: "Full-Stack" },
        subtitle: { es: "De la idea al producto en producción", en: "From idea to production-ready product" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "5+ Años", en: "5+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "30+", en: "30+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Next.js, TS", en: "Next.js, TS" } },
        ],
      },
    ],
    counter: { label: { es: "Proyectos Entregados", en: "Projects Delivered" }, value: "24", suffix: "+" },
    benefits: {
      eyebrow: { es: "Principios", en: "Principles" },
      title: { es: "Código que dura", en: "Code that lasts" },
      items: [
        { icon: <ShieldCheck size={14} weight="light" />, label: { es: "Seguridad ante todo", en: "Security first" } },
        { icon: <Gauge size={14} weight="light" />, label: { es: "Performance máximo", en: "Maximum performance" } },
        { icon: <TrendUp size={14} weight="light" />, label: { es: "Escalabilidad garantizada", en: "Guaranteed scalability" } },
        { icon: <CheckCircle size={14} weight="light" />, label: { es: "Clean Code siempre", en: "Clean Code always" } },
      ],
    },
  },

  /* ── Lucas Cruz — CTO ── */
  {
    name: "Lucas Cruz",
    role: { es: "CTO", en: "CTO" },
    socials: [
      { icon: <GithubLogo size={14} weight="light" />, href: "#", label: "GitHub" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "98", suffix: "%", label: { es: "Satisfacción", en: "Satisfaction" }, icon: <Star size={11} weight="light" /> },
      { value: "06", suffix: "+", label: { es: "Alianzas", en: "Partners" }, icon: <Users size={11} weight="light" /> },
      { value: "08", suffix: "+", label: { es: "Servicios", en: "Services" }, icon: <SquaresFour size={11} weight="light" /> },
      { value: "12", suffix: "+", label: { es: "Reconocimientos", en: "Awards" }, icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Lightning size={18} weight="light" />,
      title: { es: "Frontend Engineering", en: "Frontend Engineering" },
      description: {
        es: "Interfaces de alto impacto construidas con Next.js y animaciones que dan vida a cada interacción, convirtiendo usuarios en fans.",
        en: "High-impact interfaces built with Next.js and animations that bring every interaction to life, turning users into fans.",
      },
      tags: [
        { icon: <Rocket size={10} weight="light" />, label: { es: "Landing", en: "Landing" }, count: "10" },
        { icon: <Globe size={10} weight="light" />, label: { es: "SaaS", en: "SaaS" }, count: "06" },
        { icon: <ChartBar size={10} weight="light" />, label: { es: "Portfolio", en: "Portfolio" }, count: "05" },
      ],
    },
    service2: {
      icon: <DeviceMobile size={18} weight="light" />,
      title: { es: "Mobile Development", en: "Mobile Development" },
      description: {
        es: "Aplicaciones móviles fluidas con React Native que funcionan igual de bien en iOS y Android, con la misma calidad que la web.",
        en: "Smooth mobile apps with React Native that work equally well on iOS and Android, with the same quality as the web.",
      },
      tags: [
        { icon: <DeviceMobile size={10} weight="light" />, label: { es: "iOS", en: "iOS" }, count: "04" },
        { icon: <DeviceMobile size={10} weight="light" />, label: { es: "Android", en: "Android" }, count: "04" },
        { icon: <Package size={10} weight="light" />, label: { es: "Expo", en: "Expo" }, count: "03" },
      ],
    },
    expertises: [
      {
        icon: <FilmSlate size={16} weight="light" />,
        title: { es: "Animaciones & Motion", en: "Animations & Motion" },
        subtitle: { es: "60fps siempre, sin excusas", en: "60fps always, no excuses" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "4+ Años", en: "4+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "30+", en: "30+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "GSAP, Motion", en: "GSAP, Motion" } },
        ],
      },
      {
        icon: <Cube size={16} weight="light" />,
        title: { es: "Three.js & WebGL", en: "Three.js & WebGL" },
        subtitle: { es: "Experiencias 3D en el browser", en: "3D experiences in the browser" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "2+ Años", en: "2+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "08+", en: "08+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Three.js, R3F", en: "Three.js, R3F" } },
        ],
      },
      {
        icon: <DeviceMobile size={16} weight="light" />,
        title: { es: "React Native", en: "React Native" },
        subtitle: { es: "Apps nativas con una sola base", en: "Native apps from a single codebase" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "3+ Años", en: "3+ Years" } },
          { label: { es: "Trabajos Realizados", en: "Projects Delivered" }, value: { es: "10+", en: "10+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Expo, RN CLI", en: "Expo, RN CLI" } },
        ],
      },
    ],
    counter: { label: { es: "Proyectos Frontend", en: "Frontend Projects" }, value: "15", suffix: "+" },
    benefits: {
      eyebrow: { es: "Filosofía", en: "Philosophy" },
      title: { es: "La interfaz es el producto", en: "The interface is the product" },
      items: [
        { icon: <Gauge size={14} weight="light" />, label: { es: "60fps en todo", en: "60fps on everything" } },
        { icon: <DeviceMobile size={14} weight="light" />, label: { es: "Mobile-First siempre", en: "Mobile-First always" } },
        { icon: <FilmSlate size={14} weight="light" />, label: { es: "Animaciones con propósito", en: "Animations with purpose" } },
        { icon: <CheckCircle size={14} weight="light" />, label: { es: "UX Premium", en: "Premium UX" } },
      ],
    },
  },

  /* ── Fernando Benites — CMO ── */
  {
    name: "Fernando Benites",
    role: { es: "CMO", en: "CMO" },
    socials: [
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
    ],
    stats: [
      { value: "97", suffix: "%", label: { es: "Satisfacción", en: "Satisfaction" }, icon: <Star size={11} weight="light" /> },
      { value: "10", suffix: "+", label: { es: "Alianzas", en: "Partners" }, icon: <Users size={11} weight="light" /> },
      { value: "06", suffix: "+", label: { es: "Servicios", en: "Services" }, icon: <SquaresFour size={11} weight="light" /> },
      { value: "08", suffix: "+", label: { es: "Reconocimientos", en: "Awards" }, icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <Megaphone size={18} weight="light" />,
      title: { es: "Growth Marketing", en: "Growth Marketing" },
      description: {
        es: "Estrategias data-driven que conectan el producto con su audiencia ideal, maximizando el retorno y generando crecimiento sostenible.",
        en: "Data-driven strategies that connect the product with its ideal audience, maximizing returns and driving sustainable growth.",
      },
      tags: [
        { icon: <ChartLineUp size={10} weight="light" />, label: { es: "Google Ads", en: "Google Ads" }, count: "12" },
        { icon: <Megaphone size={10} weight="light" />, label: { es: "Meta Ads", en: "Meta Ads" }, count: "10" },
        { icon: <Rocket size={10} weight="light" />, label: { es: "Email", en: "Email" }, count: "08" },
      ],
    },
    service2: {
      icon: <ChartLineUp size={18} weight="light" />,
      title: { es: "SEO & Analytics", en: "SEO & Analytics" },
      description: {
        es: "Posicionamiento orgánico y análisis de métricas que convierten los datos en decisiones de negocio con impacto real y medible.",
        en: "Organic positioning and metrics analysis that turn data into business decisions with real, measurable impact.",
      },
      tags: [
        { icon: <Globe size={10} weight="light" />, label: { es: "SEO", en: "SEO" }, count: "15" },
        { icon: <ChartBar size={10} weight="light" />, label: { es: "Analytics", en: "Analytics" }, count: "10" },
        { icon: <TrendUp size={10} weight="light" />, label: { es: "CRO", en: "CRO" }, count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Globe size={16} weight="light" />,
        title: { es: "SEO Técnico", en: "Technical SEO" },
        subtitle: { es: "Ranking que se mantiene en el tiempo", en: "Rankings that stand the test of time" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "3+ Años", en: "3+ Years" } },
          { label: { es: "Campañas", en: "Campaigns" }, value: { es: "15+", en: "15+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Analytics, GSC", en: "Analytics, GSC" } },
        ],
      },
      {
        icon: <CurrencyDollar size={16} weight="light" />,
        title: { es: "Paid Advertising", en: "Paid Advertising" },
        subtitle: { es: "ROI medible desde el primer día", en: "Measurable ROI from day one" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "3+ Años", en: "3+ Years" } },
          { label: { es: "Campañas", en: "Campaigns" }, value: { es: "20+", en: "20+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Google, Meta", en: "Google, Meta" } },
        ],
      },
      {
        icon: <ChartLineUp size={16} weight="light" />,
        title: { es: "Growth Hacking", en: "Growth Hacking" },
        subtitle: { es: "Crecimiento acelerado y sostenible", en: "Accelerated, sustainable growth" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "2+ Años", en: "2+ Years" } },
          { label: { es: "Proyectos", en: "Projects" }, value: { es: "10+", en: "10+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "CRO, A/B Test", en: "CRO, A/B Test" } },
        ],
      },
    ],
    counter: { label: { es: "Campañas Ejecutadas", en: "Campaigns Executed" }, value: "18", suffix: "+" },
    benefits: {
      eyebrow: { es: "Enfoque", en: "Approach" },
      title: { es: "Datos, no intuición", en: "Data, not intuition" },
      items: [
        { icon: <ChartLineUp size={14} weight="light" />, label: { es: "ROI Medible", en: "Measurable ROI" } },
        { icon: <Gauge size={14} weight="light" />, label: { es: "Data-Driven siempre", en: "Always Data-Driven" } },
        { icon: <TrendUp size={14} weight="light" />, label: { es: "Crecimiento Sostenible", en: "Sustainable Growth" } },
        { icon: <CheckCircle size={14} weight="light" />, label: { es: "Conversión Optimizada", en: "Optimized Conversion" } },
      ],
    },
  },

  /* ── Juan Benites — CMO ── */
  {
    name: "Juan Benites",
    role: { es: "CMO", en: "CMO" },
    socials: [
      { icon: <InstagramLogo size={14} weight="light" />, href: "#", label: "Instagram" },
      { icon: <LinkedinLogo size={14} weight="light" />, href: "#", label: "LinkedIn" },
    ],
    stats: [
      { value: "99", suffix: "%", label: { es: "Satisfacción", en: "Satisfaction" }, icon: <Star size={11} weight="light" /> },
      { value: "05", suffix: "+", label: { es: "Alianzas", en: "Partners" }, icon: <Users size={11} weight="light" /> },
      { value: "07", suffix: "+", label: { es: "Servicios", en: "Services" }, icon: <SquaresFour size={11} weight="light" /> },
      { value: "10", suffix: "+", label: { es: "Reconocimientos", en: "Awards" }, icon: <Trophy size={11} weight="light" /> },
    ],
    service1: {
      icon: <PaintBrush size={18} weight="light" />,
      title: { es: "Product Design", en: "Product Design" },
      description: {
        es: "Interfaces visualmente impactantes y centradas en el usuario que reflejan la identidad de marca y cautivan a la audiencia desde el primer pixel.",
        en: "Visually striking, user-centered interfaces that reflect the brand identity and captivate the audience from the first pixel.",
      },
      tags: [
        { icon: <Fingerprint size={10} weight="light" />, label: { es: "UI/UX", en: "UI/UX" }, count: "15" },
        { icon: <FilmSlate size={10} weight="light" />, label: { es: "Motion", en: "Motion" }, count: "08" },
        { icon: <Swatches size={10} weight="light" />, label: { es: "Design Sys.", en: "Design Sys." }, count: "05" },
      ],
    },
    service2: {
      icon: <Swatches size={18} weight="light" />,
      title: { es: "Brand Identity", en: "Brand Identity" },
      description: {
        es: "Sistemas de identidad visual coherentes que comunican quién eres antes de que el usuario lea una sola palabra, con guías completas de marca.",
        en: "Coherent visual identity systems that communicate who you are before the user reads a single word, with complete brand guidelines.",
      },
      tags: [
        { icon: <Swatches size={10} weight="light" />, label: { es: "Logo", en: "Logo" }, count: "10" },
        { icon: <PaintBrush size={10} weight="light" />, label: { es: "Brand System", en: "Brand System" }, count: "08" },
        { icon: <Package size={10} weight="light" />, label: { es: "Guidelines", en: "Guidelines" }, count: "06" },
      ],
    },
    expertises: [
      {
        icon: <Fingerprint size={16} weight="light" />,
        title: { es: "UI/UX Design", en: "UI/UX Design" },
        subtitle: { es: "Diseño centrado en el usuario", en: "User-centered design" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "4+ Años", en: "4+ Years" } },
          { label: { es: "Proyectos", en: "Projects" }, value: { es: "25+", en: "25+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Figma, Principle", en: "Figma, Principle" } },
        ],
      },
      {
        icon: <Swatches size={16} weight="light" />,
        title: { es: "Brand Systems", en: "Brand Systems" },
        subtitle: { es: "Identidades que perduran", en: "Identities that last" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "3+ Años", en: "3+ Years" } },
          { label: { es: "Proyectos", en: "Projects" }, value: { es: "15+", en: "15+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "Identidad, Branding", en: "Identity, Branding" } },
        ],
      },
      {
        icon: <FilmSlate size={16} weight="light" />,
        title: { es: "Motion Design", en: "Motion Design" },
        subtitle: { es: "Animación que comunica", en: "Animation that communicates" },
        stats: [
          { label: { es: "Experiencia", en: "Experience" }, value: { es: "3+ Años", en: "3+ Years" } },
          { label: { es: "Proyectos", en: "Projects" }, value: { es: "12+", en: "12+" } },
          { label: { es: "Stack Principal", en: "Main Stack" }, value: { es: "After Effects, Rive", en: "After Effects, Rive" } },
        ],
      },
    ],
    counter: { label: { es: "Proyectos Diseñados", en: "Projects Designed" }, value: "20", suffix: "+" },
    benefits: {
      eyebrow: { es: "Criterio", en: "Approach" },
      title: { es: "El diseño es el mensaje", en: "Design is the message" },
      items: [
        { icon: <Fingerprint size={14} weight="light" />, label: { es: "Research-Based", en: "Research-Based" } },
        { icon: <Swatches size={14} weight="light" />, label: { es: "Brand Coherente", en: "Coherent Brand" } },
        { icon: <CheckCircle size={14} weight="light" />, label: { es: "Pixel Perfect", en: "Pixel Perfect" } },
        { icon: <Star size={14} weight="light" />, label: { es: "Diseño Funcional", en: "Functional Design" } },
      ],
    },
  },
]

const pick = (t: LocalizedText, locale: Locale) => t[locale] ?? t.es

export function getMembers(locale: Locale): MemberData[] {
  return MEMBERS_RAW.map((m) => ({
    name: m.name,
    role: pick(m.role, locale),
    socials: m.socials,
    stats: m.stats.map((s) => ({ ...s, label: pick(s.label, locale) })),
    service1: {
      icon: m.service1.icon,
      title: pick(m.service1.title, locale),
      description: pick(m.service1.description, locale),
      tags: m.service1.tags.map((t) => ({ ...t, label: pick(t.label, locale) })),
    },
    service2: {
      icon: m.service2.icon,
      title: pick(m.service2.title, locale),
      description: pick(m.service2.description, locale),
      tags: m.service2.tags.map((t) => ({ ...t, label: pick(t.label, locale) })),
    },
    expertises: m.expertises.map((e) => ({
      icon: e.icon,
      title: pick(e.title, locale),
      subtitle: pick(e.subtitle, locale),
      stats: e.stats.map((s) => ({ label: pick(s.label, locale), value: pick(s.value, locale) })),
    })),
    counter: { ...m.counter, label: pick(m.counter.label, locale) },
    benefits: {
      eyebrow: pick(m.benefits.eyebrow, locale),
      title: pick(m.benefits.title, locale),
      items: m.benefits.items.map((i) => ({ ...i, label: pick(i.label, locale) })),
    },
  }))
}
