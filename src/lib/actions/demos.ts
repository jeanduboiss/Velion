'use server'

import { revalidatePath, unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma/client'
import { getUser } from '@/lib/actions/auth'

const LEGACY_DEMO_THUMBNAILS: Record<string, string> = {
  '/projects/booking-mockup.png': '/projects/booking-mockup.svg',
  '/projects/ecommerce-screenshot.png': '/projects/ecommerce-screenshot.svg',
  '/projects/erp-screenshot.png': '/projects/erp-screenshot.svg',
  '/projects/realestate-mockup.png': '/projects/realestate-mockup.svg',
  '/projects/lms-screenshot.png': '/projects/lms-screenshot.svg',
  '/projects/liga-mockup.png': '/projects/liga-mockup.svg',
  '/projects/fitness-screenshot.png': '/projects/fitness-screenshot.svg',
  '/projects/fintech-screenshot.png': '/projects/fintech-screenshot.svg',
}

function normalizeDemoThumbnail<T extends { thumbnail_url: string | null }>(demo: T): T {
  if (!demo.thumbnail_url) return demo
  const thumbnailUrl = LEGACY_DEMO_THUMBNAILS[demo.thumbnail_url] ?? demo.thumbnail_url
  if (thumbnailUrl === demo.thumbnail_url) return demo
  return { ...demo, thumbnail_url: thumbnailUrl }
}

const getCachedDemos = unstable_cache(
  async () =>
    prisma.demo.findMany({
      where: { is_published: true },
      orderBy: { sort_order: 'asc' },
      include: { _count: { select: { favorites: true } } },
    }),
  ['demos-list'],
  { revalidate: 300, tags: ['demos'] }, // 5 min cache
)

/**
 * Demos públicos que se muestran cuando no hay base de datos configurada
 * (sin DATABASE_URL). Mismo contenido que scripts/seed-demos.ts.
 */
const FALLBACK_DEMOS: {
  slug: string
  industry: string
  title: Record<string, string>
  description: Record<string, string>
  features: string[]
  thumbnail_url: string | null
  preview_url: string | null
}[] = [
  {
    slug: 'finanzas',
    industry: 'profesionales',
    title: { es: 'InfraNet', en: 'InfraNet' },
    description: {
      es: 'Plataforma de servicios de mantenimiento de infraestructura de telecomunicaciones. Supervisión preventiva y correctiva, monitoreo remoto 24/7 con IA y gestión de proyectos de despliegue.',
      en: 'Telecom infrastructure maintenance services platform. Preventive and corrective maintenance, 24/7 remote monitoring with AI, and deployment project management.',
    },
    features: ['Mantenimiento', 'Monitoreo 24/7', 'Despliegue', 'Consultoría'],
    thumbnail_url: '/projects/infraneet-mockup.png',
    preview_url: 'https://infraneet.netlify.app/',
  },
  {
    slug: 'ecommerce',
    industry: 'saas',
    title: { es: 'E-Commerce Inteligente', en: 'Smart E-Commerce' },
    description: {
      es: 'Una tienda online diseñada para convertir compradores. Gestión a medida, pasarelas de pago seguras y una experiencia fluida que invita a volver.',
      en: 'An online store designed to convert shoppers. Custom management, secure payment gateways, and a seamless experience that keeps customers coming back.',
    },
    features: ['Pagos Seguros', 'Fidelización', 'Catálogo IA', 'Analytics'],
    thumbnail_url: '/projects/ecommerce-screenshot.svg',
    preview_url: null,
  },
  {
    slug: 'ai-analytics',
    industry: 'ia',
    title: { es: 'AI Analytics Hub', en: 'AI Analytics Hub' },
    description: {
      es: 'Plataforma de analítica potenciada por inteligencia artificial. Dashboards predictivos, procesamiento de lenguaje natural y automatización de insights para decisiones basadas en datos.',
      en: 'AI-powered analytics platform. Predictive dashboards, natural language processing, and automated insights for data-driven decisions.',
    },
    features: ['Dashboards IA', 'NLP', 'Predicciones', 'APIs'],
    thumbnail_url: '/projects/erp-screenshot.svg',
    preview_url: null,
  },
  {
    slug: 'ecotrack',
    industry: 'sostenibilidad',
    title: { es: 'EcoTrack Dashboard', en: 'EcoTrack Dashboard' },
    description: {
      es: 'Panel de control para medir, reportar y reducir la huella ambiental de tu empresa. Métricas ESG en tiempo real, reportes automatizados y cumplimiento normativo.',
      en: "Control panel to measure, report, and reduce your company's environmental footprint. Real-time ESG metrics, automated reports, and regulatory compliance.",
    },
    features: ['Métricas ESG', 'Reportes', 'Huella CO2', 'Compliance'],
    thumbnail_url: '/projects/realestate-mockup.svg',
    preview_url: null,
  },
  {
    slug: 'campus',
    industry: 'educacion',
    title: { es: 'Campus Digital', en: 'Digital Campus' },
    description: {
      es: 'Plataforma educativa completa con cursos interactivos, evaluaciones automatizadas y seguimiento del progreso del alumno. Experiencia de aprendizaje fluida y personalizada.',
      en: 'Complete educational platform with interactive courses, automated assessments, and student progress tracking. A seamless and personalized learning experience.',
    },
    features: ['Cursos Online', 'Evaluaciones', 'Progreso', 'Certificados'],
    thumbnail_url: '/projects/lms-screenshot.svg',
    preview_url: null,
  },
  {
    slug: 'creative',
    industry: 'creativas',
    title: { es: 'Creative Studio', en: 'Creative Studio' },
    description: {
      es: 'Portafolio digital inmersivo para agencias y creativos. Galería de proyectos con transiciones cinematográficas, filtros inteligentes y experiencia visual de alto impacto.',
      en: 'Immersive digital portfolio for agencies and creatives. Project gallery with cinematic transitions, smart filters, and high-impact visual experience.',
    },
    features: ['Galería 3D', 'Filtros', 'Animaciones', 'CMS'],
    thumbnail_url: '/projects/liga-mockup.svg',
    preview_url: null,
  },
  {
    slug: 'consultpro',
    industry: 'consultoria',
    title: { es: 'ConsultPro Suite', en: 'ConsultPro Suite' },
    description: {
      es: 'Suite integral para firmas de consultoría. Gestión de proyectos, time tracking, facturación automatizada y portal de cliente con reportes en tiempo real.',
      en: 'Comprehensive suite for consulting firms. Project management, time tracking, automated billing, and client portal with real-time reports.',
    },
    features: ['Gestión', 'Facturación', 'Portal Cliente', 'Reportes'],
    thumbnail_url: '/projects/victoria-highlanders.png',
    preview_url: null,
  },
  {
    slug: 'restaurante',
    industry: 'salud',
    title: { es: 'Gourmet Experience', en: 'Gourmet Experience' },
    description: {
      es: 'Transforma la experiencia de tus comensales. Desde un menú digital interactivo con fotografías vibrantes hasta un sistema de reservas en tiempo real y gestión de envíos. Todo optimizado para vender más.',
      en: "Transform your diners' experience. From an interactive digital menu with vibrant photography to a real-time reservation system and delivery management. Everything optimized to sell more.",
    },
    features: ['Reservas Online', 'Menú Digital', 'Delivery', 'SEO Local'],
    thumbnail_url: '/projects/booking-mockup.svg',
    preview_url: null,
  },
  {
    slug: 'sportclub',
    industry: 'deporte',
    title: { es: 'SportClub Manager', en: 'SportClub Manager' },
    description: {
      es: 'Sistema de gestión para clubes deportivos. Reserva de instalaciones, gestión de membresías, seguimiento de entrenamientos y comunicación con socios.',
      en: 'Management system for sports clubs. Facility booking, membership management, workout tracking, and member communication.',
    },
    features: ['Reservas', 'Membresías', 'Tracking', 'Comunicación'],
    thumbnail_url: '/projects/fitness-screenshot.svg',
    preview_url: null,
  },
]

export async function getDemos() {
  if (!process.env.DATABASE_URL) return FALLBACK_DEMOS
  const demos = await getCachedDemos()
  return demos.map(normalizeDemoThumbnail)
}

export async function getDemo(slug: string) {
  const demo = await prisma.demo.findUnique({
    where: { slug },
    include: { _count: { select: { favorites: true } } },
  })
  return demo ? normalizeDemoThumbnail(demo) : null
}

export async function searchDemos(filters?: {
  query?: string
  industry?: string
  demo_type?: string
  tech?: string
  featured?: boolean
}) {
  const where: Record<string, unknown> = { is_published: true }

  if (filters?.industry && filters.industry !== 'all') {
    where.industry = filters.industry
  }
  if (filters?.demo_type && filters.demo_type !== 'all') {
    where.demo_type = filters.demo_type
  }
  if (filters?.featured) {
    where.is_featured = true
  }
  if (filters?.tech && filters.tech !== 'all') {
    where.tech_stack = { has: filters.tech }
  }
  if (filters?.query) {
    where.OR = [
      { slug: { contains: filters.query, mode: 'insensitive' } },
      { industry: { contains: filters.query, mode: 'insensitive' } },
      { type_label: { contains: filters.query, mode: 'insensitive' } },
    ]
  }

  const demos = await prisma.demo.findMany({
    where,
    orderBy: [{ is_featured: 'desc' }, { sort_order: 'asc' }],
    include: { _count: { select: { favorites: true } } },
  })
  return demos.map(normalizeDemoThumbnail)
}

export async function getUserFavorites() {
  const user = await getUser()
  if (!user) return []

  const favorites = await prisma.demoFavorite.findMany({
    where: { user_id: user.id },
    include: { demo: true },
    orderBy: { created_at: 'desc' },
  })
  return favorites.map((favorite) => ({
    ...favorite,
    demo: normalizeDemoThumbnail(favorite.demo),
  }))
}

export async function toggleFavorite(demoId: string) {
  const user = await getUser()
  if (!user) throw new Error('Not authenticated')

  const existing = await prisma.demoFavorite.findUnique({
    where: { user_id_demo_id: { user_id: user.id, demo_id: demoId } },
  })

  if (existing) {
    await prisma.demoFavorite.delete({ where: { id: existing.id } })
    revalidatePath('/[locale]/dashboard/demos', 'page')
    revalidatePath('/[locale]/dashboard/my-demos', 'page')
    return { favorited: false }
  } else {
    await prisma.demoFavorite.create({
      data: { user_id: user.id, demo_id: demoId },
    })
    revalidatePath('/[locale]/dashboard/demos', 'page')
    revalidatePath('/[locale]/dashboard/my-demos', 'page')
    return { favorited: true }
  }
}

export async function getDemoIndustries() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { industry: true },
    distinct: ['industry'],
  })
  return demos.map((d) => d.industry)
}

export async function getDemoTypes() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { demo_type: true },
    distinct: ['demo_type'],
  })
  return demos.map((d) => d.demo_type)
}

export async function getDemoTechStacks() {
  const demos = await prisma.demo.findMany({
    where: { is_published: true },
    select: { tech_stack: true },
  })
  const all = demos.flatMap((d) => d.tech_stack)
  return [...new Set(all)]
}
