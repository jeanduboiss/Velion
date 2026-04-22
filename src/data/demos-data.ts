export interface Demo {
  id: string
  slug: string
  title: string
  description: string
  category: string
  image: string
  previewUrl: string
  features: string[]
  gradient: string
}

export const demosData: Demo[] = [
  {
    id: "1",
    slug: "saas-ia-futurista",
    title: "SaaS de Inteligencia Artificial",
    description: "Una landing page diseñada para plataformas de IA que requieren un aspecto técnico, oscuro y cinemático.",
    category: "SaaS",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600",
    previewUrl: "#",
    features: ["Componentes reactivos", "Animaciones GSAP", "Modo oscuro puro", "Grid Liquid Glass"],
    gradient: "from-[#ff5500] to-[#ffaa33]"
  },
  {
    id: "2",
    slug: "finance-dashboard-elite",
    title: "Panel de Control Financiero",
    description: "Interfaz de alta densidad de datos con visualizaciones fluidas y una arquitectura de información de élite.",
    category: "Dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600",
    previewUrl: "#",
    features: ["Gráficos en tiempo real", "Filtros avanzados", "Exportación de datos", "Diseño bento"],
    gradient: "from-[#00c6ff] to-[#0072ff]"
  },
  {
    id: "3",
    slug: "design-portfolio-minimal",
    title: "Portfolio de Diseño Radical",
    description: "Para creativos que buscan destacar con un minimalismo extremo y una navegación experimental.",
    category: "Portfolio",
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1600",
    previewUrl: "#",
    features: ["Navegación por gestos", "Tipografía monumental", "Carga asíncrona", "Efecto grano"],
    gradient: "from-[#8e2de2] to-[#4a00e0]"
  },
  {
    id: "4",
    slug: "luxury-ecommerce-store",
    title: "E-commerce de Lujo",
    description: "Una experiencia de compra inmersiva donde el producto es el protagonista absoluto a través de la luz.",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1600",
    previewUrl: "#",
    features: ["Checkout optimizado", "Galería 3D", "Búsqueda semántica", "Micro-interacciones"],
    gradient: "from-[#f12711] to-[#f5af19]"
  },
  {
    id: "5",
    slug: "medtech-platform-clean",
    title: "Plataforma Médica Tecnológica",
    description: "Limpia, segura y eficiente. Una interfaz diseñada para generar confianza y facilitar la gestión de salud.",
    category: "MedTech",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1600",
    previewUrl: "#",
    features: ["Gestión de citas", "Historial clínico", "Notificaciones push", "Multilenguaje"],
    gradient: "from-[#11998e] to-[#38ef7d]"
  }
]
