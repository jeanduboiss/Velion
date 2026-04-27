/**
 * Seed script: Insert the 9 portfolio demos into the database
 *
 * Run with: pnpm dotenv -e .env.local -- pnpm tsx scripts/seed-demos.ts
 *
 * These demos are displayed on both the home page and the dashboard.
 * Running this script is idempotent (upserts by slug).
 */

import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
  console.error('Missing DATABASE_URL. Run with: pnpm dotenv -e .env.local -- pnpm tsx scripts/seed-demos.ts')
  process.exit(1)
}

const adapter = new PrismaPg({ connectionString: DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const DEMOS = [
  {
    slug: 'finanzas',
    industry: 'profesionales',
    type_label: 'telecom',
    title: { es: 'InfraNet', en: 'InfraNet' },
    description: {
      es: 'Plataforma de servicios de mantenimiento de infraestructura de telecomunicaciones. Supervisión preventiva y correctiva, monitoreo remoto 24/7 con IA y gestión de proyectos de despliegue.',
      en: 'Telecom infrastructure maintenance services platform. Preventive and corrective maintenance, 24/7 remote monitoring with AI, and deployment project management.',
    },
    features: ['Mantenimiento', 'Monitoreo 24/7', 'Despliegue', 'Consultoría'],
    thumbnail_url: '/projects/infraneet-mockup.png',
    preview_url: 'https://infraneet.netlify.app/',
    sort_order: 0,
    demo_type: 'saas',
    is_featured: true,
  },
  {
    slug: 'ecommerce',
    industry: 'saas',
    type_label: 'stores',
    title: { es: 'E-Commerce Inteligente', en: 'Smart E-Commerce' },
    description: {
      es: 'Una tienda online diseñada para convertir compradores. Gestión a medida, pasarelas de pago seguras y una experiencia fluida que invita a volver.',
      en: 'An online store designed to convert shoppers. Custom management, secure payment gateways, and a seamless experience that keeps customers coming back.',
    },
    features: ['Pagos Seguros', 'Fidelización', 'Catálogo IA', 'Analytics'],
    thumbnail_url: '/projects/ecommerce-screenshot.svg',
    sort_order: 1,
    demo_type: 'ecommerce',
  },
  {
    slug: 'ai-analytics',
    industry: 'ia',
    type_label: 'ai-platform',
    title: { es: 'AI Analytics Hub', en: 'AI Analytics Hub' },
    description: {
      es: 'Plataforma de analítica potenciada por inteligencia artificial. Dashboards predictivos, procesamiento de lenguaje natural y automatización de insights para decisiones basadas en datos.',
      en: 'AI-powered analytics platform. Predictive dashboards, natural language processing, and automated insights for data-driven decisions.',
    },
    features: ['Dashboards IA', 'NLP', 'Predicciones', 'APIs'],
    thumbnail_url: '/projects/erp-screenshot.svg',
    sort_order: 2,
    demo_type: 'dashboard',
    is_featured: true,
  },
  {
    slug: 'ecotrack',
    industry: 'sostenibilidad',
    type_label: 'sustainability',
    title: { es: 'EcoTrack Dashboard', en: 'EcoTrack Dashboard' },
    description: {
      es: 'Panel de control para medir, reportar y reducir la huella ambiental de tu empresa. Métricas ESG en tiempo real, reportes automatizados y cumplimiento normativo.',
      en: 'Control panel to measure, report, and reduce your company\'s environmental footprint. Real-time ESG metrics, automated reports, and regulatory compliance.',
    },
    features: ['Métricas ESG', 'Reportes', 'Huella CO2', 'Compliance'],
    thumbnail_url: '/projects/realestate-mockup.svg',
    sort_order: 3,
    demo_type: 'dashboard',
  },
  {
    slug: 'campus',
    industry: 'educacion',
    type_label: 'education',
    title: { es: 'Campus Digital', en: 'Digital Campus' },
    description: {
      es: 'Plataforma educativa completa con cursos interactivos, evaluaciones automatizadas y seguimiento del progreso del alumno. Experiencia de aprendizaje fluida y personalizada.',
      en: 'Complete educational platform with interactive courses, automated assessments, and student progress tracking. A seamless and personalized learning experience.',
    },
    features: ['Cursos Online', 'Evaluaciones', 'Progreso', 'Certificados'],
    thumbnail_url: '/projects/lms-screenshot.svg',
    sort_order: 4,
    demo_type: 'saas',
  },
  {
    slug: 'creative',
    industry: 'creativas',
    type_label: 'portfolio',
    title: { es: 'Creative Studio', en: 'Creative Studio' },
    description: {
      es: 'Portafolio digital inmersivo para agencias y creativos. Galería de proyectos con transiciones cinematográficas, filtros inteligentes y experiencia visual de alto impacto.',
      en: 'Immersive digital portfolio for agencies and creatives. Project gallery with cinematic transitions, smart filters, and high-impact visual experience.',
    },
    features: ['Galería 3D', 'Filtros', 'Animaciones', 'CMS'],
    thumbnail_url: '/projects/liga-mockup.svg',
    sort_order: 5,
    demo_type: 'landing',
  },
  {
    slug: 'consultpro',
    industry: 'consultoria',
    type_label: 'consulting',
    title: { es: 'ConsultPro Suite', en: 'ConsultPro Suite' },
    description: {
      es: 'Suite integral para firmas de consultoría. Gestión de proyectos, time tracking, facturación automatizada y portal de cliente con reportes en tiempo real.',
      en: 'Comprehensive suite for consulting firms. Project management, time tracking, automated billing, and client portal with real-time reports.',
    },
    features: ['Gestión', 'Facturación', 'Portal Cliente', 'Reportes'],
    thumbnail_url: '/projects/victoria-highlanders.png',
    sort_order: 6,
    demo_type: 'saas',
  },
  {
    slug: 'restaurante',
    industry: 'salud',
    type_label: 'restaurant',
    title: { es: 'Gourmet Experience', en: 'Gourmet Experience' },
    description: {
      es: 'Transforma la experiencia de tus comensales. Desde un menú digital interactivo con fotografías vibrantes hasta un sistema de reservas en tiempo real y gestión de envíos. Todo optimizado para vender más.',
      en: 'Transform your diners\' experience. From an interactive digital menu with vibrant photography to a real-time reservation system and delivery management. Everything optimized to sell more.',
    },
    features: ['Reservas Online', 'Menú Digital', 'Delivery', 'SEO Local'],
    thumbnail_url: '/projects/booking-mockup.svg',
    sort_order: 7,
    demo_type: 'template',
  },
  {
    slug: 'sportclub',
    industry: 'deporte',
    type_label: 'sports',
    title: { es: 'SportClub Manager', en: 'SportClub Manager' },
    description: {
      es: 'Sistema de gestión para clubes deportivos. Reserva de instalaciones, gestión de membresías, seguimiento de entrenamientos y comunicación con socios.',
      en: 'Management system for sports clubs. Facility booking, membership management, workout tracking, and member communication.',
    },
    features: ['Reservas', 'Membresías', 'Tracking', 'Comunicación'],
    thumbnail_url: '/projects/fitness-screenshot.svg',
    sort_order: 8,
    demo_type: 'saas',
  },
]

async function main() {
  console.log('Seeding 9 demos...\n')

  for (const demo of DEMOS) {
    const result = await prisma.demo.upsert({
      where: { slug: demo.slug },
      update: {
        industry: demo.industry,
        type_label: demo.type_label,
        title: demo.title,
        description: demo.description,
        features: demo.features,
        thumbnail_url: demo.thumbnail_url,
        preview_url: demo.preview_url ?? null,
        sort_order: demo.sort_order,
        demo_type: demo.demo_type,
        is_featured: demo.is_featured ?? false,
        is_published: true,
      },
      create: {
        slug: demo.slug,
        industry: demo.industry,
        type_label: demo.type_label,
        title: demo.title,
        description: demo.description,
        features: demo.features,
        thumbnail_url: demo.thumbnail_url,
        preview_url: demo.preview_url ?? null,
        sort_order: demo.sort_order,
        demo_type: demo.demo_type,
        is_featured: demo.is_featured ?? false,
        is_published: true,
      },
    })
    console.log(`  [OK] ${demo.slug} -> ${result.id}`)
  }

  console.log('\nDone! All 9 demos seeded.')
  await prisma.$disconnect()
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
