import type { Project } from "@/types/project.type"

export const projects: Project[] = [
    {
        id: "liga-sports-platform",
        title: "Sistema de Ligas Deportivas",
        description: "Plataforma multi-rol para gestión de torneos con sistema de puntuación en tiempo real, gestión de equipos y estadísticas avanzadas. Más de 5000 usuarios activos.",
        type: "featured",
        image: "/projects/liga-mockup.png",
        technologies: ["Next.js", "Supabase", "Prisma", "PostgreSQL", "TypeScript"],
        metrics: {
            value: "+80%",
            label: "Engagement",
        },
        link: "https://example.com/liga",
    },
    {
        id: "corporate-erp",
        title: "ERP Corporativo",
        description: "Sistema de gestión empresarial integral con módulos de inventario, facturación, CRM y analíticas en tiempo real.",
        type: "regular",
        image: "/projects/erp-screenshot.png",
        technologies: ["React", "NestJS", "GraphQL", "Redis"],
        metrics: {
            value: "40%",
            label: "Eficiencia operativa",
        },
    },
    {
        id: "fintech-dashboard",
        title: "Dashboard Fintech",
        description: "Plataforma de gestión financiera con visualización de datos, reportes automatizados y transacciones seguras.",
        type: "regular",
        image: "/projects/fintech-screenshot.png",
        technologies: ["Next.js", "Supabase", "Tailwind CSS", "Chart.js"],
        metrics: {
            value: "$2M+",
            label: "Transacciones procesadas",
        },
    },
    {
        id: "saas-booking",
        title: "SaaS de Reservaciones",
        description: "Sistema de agendamiento y reservaciones con pagos integrados, notificaciones automáticas y panel de administración completo.",
        type: "featured",
        image: "/projects/booking-mockup.png",
        technologies: ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Tailwind CSS"],
        metrics: {
            value: "15K+",
            label: "Reservaciones mensuales",
        },
        link: "https://example.com/booking",
    },
    {
        id: "ecommerce-fashion",
        title: "E-commerce Premium",
        description: "Tienda online de moda con experiencia de usuario cinematográfica, carrito optimizado y checkout sin fricciones.",
        type: "regular",
        image: "/projects/ecommerce-screenshot.png",
        technologies: ["Next.js", "Shopify API", "Framer Motion", "Tailwind CSS"],
        metrics: {
            value: "3.2x",
            label: "Conversión mejorada",
        },
    },
    {
        id: "mobile-fitness",
        title: "App de Fitness",
        description: "Aplicación móvil nativa para seguimiento de ejercicios, planes nutricionales personalizados y comunidad de usuarios.",
        type: "regular",
        image: "/projects/fitness-screenshot.png",
        technologies: ["React Native", "Supabase", "Expo", "TypeScript"],
        metrics: {
            value: "25K+",
            label: "Usuarios activos",
        },
    },
    {
        id: "real-estate-platform",
        title: "Plataforma Inmobiliaria",
        description: "Marketplace de bienes raíces con búsqueda avanzada, tours virtuales 3D y gestión de leads automatizada.",
        type: "featured",
        image: "/projects/realestate-mockup.png",
        technologies: ["Next.js", "Supabase", "Mapbox", "Three.js", "Prisma"],
        metrics: {
            value: "500+",
            label: "Propiedades listadas",
        },
        link: "https://example.com/realestate",
    },
    {
        id: "education-lms",
        title: "LMS Educativo",
        description: "Sistema de gestión de aprendizaje con cursos interactivos, evaluaciones automatizadas y certificaciones digitales.",
        type: "regular",
        image: "/projects/lms-screenshot.png",
        technologies: ["Next.js", "Supabase", "Prisma", "Tailwind CSS"],
        metrics: {
            value: "10K+",
            label: "Estudiantes",
        },
    },
]
