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
}

export const blogPosts: BlogPost[] = [
  {
    slug: "velion-2026-la-ingenieria-que-viene",
    category: "Visión",
    date: "2025-03-28",
    readTime: 6,
    featured: true,
    title: "Velion 2026: La ingeniería que viene",
    excerpt:
      "No construimos software para el presente. Construimos sistemas que dominan el futuro. Así es como Velion se posiciona para liderar la próxima era del desarrollo digital.",
    body: "El mercado de software no espera. Cada mes que pasa, una empresa que no adopta ingeniería de alto rendimiento pierde terreno ante competidores que sí lo hacen. En Velion, no respondemos a las tendencias — las creamos. Nuestra hoja de ruta para 2026 incluye expansión hacia mercados de LATAM, una suite de productos SaaS propios, y un modelo de agencia de ingeniería de elite que redefine el estándar del sector.",
    coverGradient: "from-[#1a0505] via-[#3a1005] to-[#0a0a0a]",
  },
  {
    slug: "codigo-mediocre-destruye-negocios",
    category: "Filosofía",
    date: "2025-03-15",
    readTime: 4,
    featured: false,
    title: "Por qué el código mediocre destruye negocios",
    excerpt:
      "Cada línea de código es una decisión de negocio. El software de baja calidad no solo ralentiza el desarrollo — erosiona la confianza, drena presupuesto y mata oportunidades.",
    body: "Hemos visto empresas perder millones por deuda técnica acumulada. El problema no es solo el código — es la mentalidad de 'funciona, no lo toques'. En Velion adoptamos el principio inverso: si funciona pero no es excelente, hay que mejorarlo antes de que el costo de no hacerlo supere el costo de arreglarlo.",
    coverGradient: "from-[#050a1a] via-[#0a1535] to-[#0a0a0a]",
  },
  {
    slug: "el-estandar-velion",
    category: "Proceso",
    date: "2025-02-28",
    readTime: 5,
    featured: false,
    title: "El estándar Velion: software que perdura",
    excerpt:
      "No entregamos proyectos — entregamos legados digitales. Cada decisión de arquitectura, cada componente, cada API está diseñada para sobrevivir años de crecimiento sin colapsar.",
    body: "El estándar Velion se basa en tres pilares: rendimiento observable, arquitectura extensible y documentación viva. No es suficiente que el software funcione hoy. Debe funcionar cuando el negocio crezca 10x, cuando el equipo cambie, cuando los requisitos evolucionen. Eso es lo que llamamos ingeniería que perdura.",
    coverGradient: "from-[#0a1a0a] via-[#051505] to-[#0a0a0a]",
  },
  {
    slug: "diseno-mas-ingenieria-la-dualidad",
    category: "Cultura",
    date: "2025-02-10",
    readTime: 5,
    featured: false,
    title: "Diseño + Ingeniería: la dualidad que nos define",
    excerpt:
      "Las mejores empresas de tecnología no separan diseño de código. En Velion, ambas disciplinas convergen desde el primer wireframe hasta el último commit.",
    body: "La mayoría de agencias hace diseño o hace código. Pocas hacen ambas bien. Nosotros creemos que la frontera entre diseñar y desarrollar es artificial. Un componente bien diseñado es uno fácil de implementar. Una arquitectura elegante produce interfaces más limpias. La dualidad diseño-ingeniería no es una ventaja competitiva — es la única forma correcta de construir producto digital.",
    coverGradient: "from-[#1a0a1a] via-[#2a0535] to-[#0a0a0a]",
  },
  {
    slug: "saas-sin-fronteras",
    category: "Producto",
    date: "2025-01-22",
    readTime: 7,
    featured: false,
    title: "SaaS sin fronteras: nuestra apuesta por el software escalable",
    excerpt:
      "El modelo SaaS no es una moda — es la arquitectura de negocio más resistente del siglo XXI. Así construimos plataformas que escalan sin fricción desde el día uno.",
    body: "Cuando diseñamos una plataforma SaaS, la escalabilidad no es una característica tardía — es el punto de partida. Multi-tenancy, facturación automática, métricas de retención integradas, onboarding sin fricción. Cada elemento está concebido para que el producto crezca solo mientras el equipo se enfoca en el siguiente nivel.",
    coverGradient: "from-[#1a1505] via-[#2a2005] to-[#0a0a0a]",
  },
  {
    slug: "obsesion-por-el-pixel",
    category: "Diseño",
    date: "2025-01-08",
    readTime: 3,
    featured: false,
    title: "El arte de la obsesión: cada pixel tiene un propósito",
    excerpt:
      "Los detalles no son decoración — son argumentos de venta. En Velion, la obsesión por el pixel no es perfeccionismo estético: es una estrategia de conversión.",
    body: "Los usuarios no saben por qué confían en una interfaz — simplemente confían o no. Lo que determina esa confianza son decisiones visuales que ocurren a nivel subconsciente: el kerning de un título, la curva de un botón, el timing de una animación. Esos detalles son los que separán un producto que convierte de uno que solo existe.",
    coverGradient: "from-[#1a0a05] via-[#2a1505] to-[#0a0a0a]",
  },
]

export function formatDate(dateStr: string, locale = "es"): string {
  return new Date(dateStr).toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
