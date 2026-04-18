export interface BlogPost {
  slug: string
  category: string
  date: string
  readTime: number
  title: string
  excerpt: string
  body: string
  featured: boolean
  coverGradient: string
  image?: string // Added support for images
}

export const blogPosts: BlogPost[] = [
  {
    slug: "velion-vision-2026",
    category: "Visión",
    date: "2025-04-10",
    readTime: 6,
    featured: true,
    title: "Velion 2026: Liderando la próxima era digital",
    excerpt:
      "Nuestra visión es clara: redefinir el estándar de la ingeniería de software en Latinoamérica. Así es como estamos construyendo el futuro, hoy.",
    body: "En Velion, no solo construimos aplicaciones; construimos motores de crecimiento. Para 2026, nuestra meta es ser la referencia absoluta en desarrollo de alto rendimiento, integrando inteligencia artificial avanzada y arquitecturas resilientes que permitan a las empresas escalar sin límites.",
    coverGradient: "from-[#1a0505] via-[#3a1005] to-[#0a0a0a]",
  },
  {
    slug: "victoria-highlanders-diseno-paso-a-paso",
    category: "Diseño",
    date: "2025-04-05",
    readTime: 8,
    featured: false,
    title: "Victoria Highlanders: El paso a paso de un diseño de elite",
    excerpt:
      "Desglosamos el proceso creativo detrás de la plataforma de Victoria Highlanders. Desde la arquitectura de información hasta la animación fluida.",
    body: "El proyecto de Victoria Highlanders fue un desafío de branding y funcionalidad. Comenzamos con una fase de descubrimiento profundo, seguida de wireframes de alta fidelidad y prototipado en Figma. El resultado es una experiencia de usuario que respira la identidad del club en cada interacción.",
    coverGradient: "from-[#051a1a] via-[#053535] to-[#0a0a0a]",
    image: "/projects/victoria-highlanders.jpg"
  },
  {
    slug: "nuestra-tecnologia-nextjs-15-prisma-v7",
    category: "Tecnología",
    date: "2025-03-20",
    readTime: 5,
    featured: false,
    title: "Por qué usamos Next.js 15 y Prisma v7",
    excerpt:
      "Nuestra stack tecnológica no es casualidad. Elegimos las herramientas más potentes del mercado para garantizar velocidad, seguridad y escalabilidad.",
    body: "Next.js 15 nos permite aprovechar los Server Components para un rendimiento LCP inigualable, mientras que Prisma v7 asegura una capa de datos robusta y tipada. En este artículo explicamos por qué esta combinación es imbatible para productos premium.",
    coverGradient: "from-[#0a1a0a] via-[#053505] to-[#0a0a0a]",
  },
  {
    slug: "arsenal-velion-herramientas-diseno-programacion",
    category: "Stack",
    date: "2025-03-10",
    readTime: 4,
    featured: false,
    title: "El Arsenal Velion: Apps que usamos para crear",
    excerpt:
      "Desde Figma para el diseño hasta Cursor y GSAP para el código. Estas son las aplicaciones que nos permiten mantener nuestro estándar de calidad.",
    body: "La productividad de nuestro equipo se basa en un ecosistema de herramientas cuidadosamente seleccionadas. Figma para la artesanía visual, Framer Motion y GSAP para la vida de las interfaces, y una infraestructura en Supabase que nos permite movernos rápido sin romper nada.",
    coverGradient: "from-[#1a0a1a] via-[#2a0535] to-[#0a0a0a]",
  },
  {
    slug: "proceso-velion-de-idea-a-producto",
    category: "Proceso",
    date: "2025-02-15",
    readTime: 7,
    featured: false,
    title: "De la Idea al Producto: El Método Velion",
    excerpt:
      "¿Cómo convertimos una visión de negocio en una plataforma funcional? Te mostramos nuestro flujo de trabajo de extremo a extremo.",
    body: "Nuestro proceso se divide en 6 fases críticas: Estrategia, Diseño, Desarrollo Core, UX, Refinamiento y QA. Este enfoque modular garantiza que cada detalle sea pulido antes del lanzamiento oficial.",
    coverGradient: "from-[#1a1505] via-[#2a2005] to-[#0a0a0a]",
  },
]

export function formatDate(dateStr: string, locale = "es"): string {
  try {
    return new Date(dateStr).toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch (e) {
    return dateStr
  }
}
