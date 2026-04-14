export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  tags?: string[];
  link?: string;
  featured?: boolean;
  year?: string;
  metrics?: {
    value: string;
    label: string;
  };
}

export const projects: Project[] = [
  {
    id: "victoria-highlanders",
    title: "Victoria Highlanders",
    description: "Plataforma multi-rol para gestión de torneos con sistema de puntuación en tiempo real, gestión de equipos y estadísticas avanzadas.",
    category: "CLUB DEPORTIVO",
    image: "/projects/victoria-highlanders.jpg",
    imageAlt: "Victoria Highlanders sports management platform",
    tags: ["Next.js", "Supabase", "Prisma", "PostgreSQL", "TypeScript"],
    metrics: { value: "+80%", label: "Engagement" },
    link: "https://example.com/victoria",
    featured: true,
    year: "2024",
  },
  {
    id: "sweet-franny",
    title: "Sweet Franny",
    description: "E-commerce para marca de repostería artesanal con catálogo de productos, carrito de compras y sistema de pedidos personalizados.",
    category: "E-COMMERCE",
    image: "/projects/sweetfranny.jpg",
    imageAlt: "Sweet Franny e-commerce bakery website",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "Stripe"],
    metrics: { value: "3.2x", label: "Improved conversion" },
    link: "https://example.com/sweetfranny",
    featured: true,
    year: "2024",
  },
  {
    id: "jabg",
    title: "JABG Portfolio",
    description: "Portfolio profesional con diseño cinematográfico, animaciones fluidas y experiencia de usuario premium.",
    category: "PORTFOLIO",
    image: "/projects/jabg.jpg",
    imageAlt: "Professional cinema-style portfolio",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    metrics: { value: "15K+", label: "Monthly visits" },
    featured: true,
    year: "2023",
  },
];
