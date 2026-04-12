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
import type { MemberData } from "./types"

export const MEMBERS: MemberData[] = [
  /* ── Jean Dubois — CEO ── */
  {
    name: "Jean Dubois",
    role: "CEO",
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

  /* ── Lucas Cruz — CTO ── */
  {
    name: "Lucas Cruz",
    role: "CTO",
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

  /* ── Fernando Benites — CMO ── */
  {
    name: "Fernando Benites",
    role: "CMO",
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

  /* ── Juan Benites — CMO ── */
  {
    name: "Juan Benites",
    role: "CMO",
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
