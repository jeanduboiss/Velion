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
    image: "/projects/nuclear-new.png"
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
    image: "/projects/solugrifos-new.png"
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
    image: "/projects/jabg-new.png"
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
    image: "/projects/sweetfranny-new.png"
  },
  {
    slug: "ia-en-el-desarrollo-de-software",
    category: "Tecnología",
    date: "2025-05-01",
    readTime: 6,
    featured: false,
    title: "El Impacto de la IA en el Desarrollo Moderno",
    excerpt: "Analizamos cómo los LLMs están transformando la forma en que escribimos código y diseñamos arquitecturas.",
    body: "La inteligencia artificial no ha venido a reemplazarnos, sino a potenciarnos. En Velion, utilizamos copilotos avanzados para automatizar tareas repetitivas y centrarnos en la lógica de negocio compleja.",
    coverGradient: "from-[#0a0a1a] via-[#1a0a3a] to-[#0a0a0a]",
    image: "/projects/nuclear-1.png"
  },
  {
    slug: "sistemas-de-diseno-escalables",
    category: "Diseño",
    date: "2025-04-20",
    readTime: 9,
    featured: false,
    title: "Sistemas de Diseño: La Base de la Escalabilidad",
    excerpt: "Por qué un sistema atómico es vital para productos que aspiran a dominar el mercado global.",
    body: "Un sistema de diseño bien estructurado reduce la fricción entre diseño y desarrollo, permitiendo iteraciones más rápidas y una coherencia visual absoluta.",
    coverGradient: "from-[#0a1a0a] via-[#1a3a0a] to-[#0a0a0a]",
    image: "/projects/solugrifos-1.png"
  },
  {
    slug: "metodologias-agiles-en-proyectos-elite",
    category: "Proceso",
    date: "2025-04-15",
    readTime: 5,
    featured: false,
    title: "Agile: Mucho más que Sprints de dos semanas",
    excerpt: "Cómo adaptamos las metodologías ágiles para proyectos de alta complejidad y tiempos de entrega críticos.",
    body: "La agilidad en Velion significa flexibilidad sin perder el norte. Priorizamos el valor de negocio y la calidad técnica por encima de cualquier dogma metodológico.",
    coverGradient: "from-[#1a0a0a] via-[#3a1a0a] to-[#0a0a0a]",
    image: "/projects/jabg-1.png"
  },
  {
    slug: "infraestructura-cloud-moderna",
    category: "Stack",
    date: "2025-03-28",
    readTime: 11,
    featured: false,
    title: "Arquitecturas Cloud que no fallan",
    excerpt: "Exploramos el stack de infraestructura que utilizamos para garantizar un uptime del 99.99%.",
    body: "Desde bases de datos relacionales hasta sistemas de cacheado global. Todo lo que necesitas saber sobre el backend de Velion.",
    coverGradient: "from-[#05051a] via-[#10103a] to-[#0a0a0a]",
    image: "/projects/velion-finance-new.jpg"
  },
  {
    slug: "optimizacion-de-rendimiento-web",
    category: "Tecnología",
    date: "2025-03-15",
    readTime: 7,
    featured: false,
    title: "WPO: La obsesión por el milisegundo",
    excerpt: "Técnicas avanzadas de optimización web para lograr puntuaciones perfectas en Core Web Vitals.",
    body: "En el mundo digital, cada milisegundo cuenta. Analizamos cómo optimizamos imágenes, scripts y fuentes para una carga instantánea.",
    coverGradient: "from-[#1a1a1a] via-[#3a3a3a] to-[#0a0a0a]",
    image: "/projects/victoria-new.png"
  }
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
