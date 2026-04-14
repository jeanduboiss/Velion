import type { Project } from "@/types/project.type"

export const projects: Project[] = [
    {
        id: "victoria-highlanders",
        title: "Victoria Highlanders",
        description: "Plataforma multi-rol para gestión de torneos con sistema de puntuación en tiempo real, gestión de equipos y estadísticas avanzadas.",
        longDescription: {
            es: "Victoria Highlanders es una solución integral diseñada para revolucionar la gestión de clubes deportivos. El proyecto se centró en crear un ecosistema donde administradores, entrenadores y jugadores pudieran interactuar de forma fluida. Implementamos una arquitectura de microservicios para manejar ráfagas de tráfico durante los torneos y un sistema de caché avanzado para las estadísticas en tiempo real.",
            en: "Victoria Highlanders is a comprehensive solution designed to revolutionize sports club management. The project focused on creating an ecosystem where administrators, coaches, and players could interact seamlessly. We implemented a microservices architecture to handle traffic spikes during tournaments and an advanced caching system for real-time statistics."
        },
        launchDate: "Marzo 2026",
        solution: {
            es: "Desarrollamos un dashboard administrativo que centraliza la gestión de 50+ equipos, integrando una API de WebSockets para actualizaciones instantáneas de marcadores y un sistema de generación de informes PDF automatizado para el seguimiento del rendimiento de los jugadores.",
            en: "We developed an administrative dashboard that centralizes the management of 50+ teams, integrating a WebSockets API for instant score updates and an automated PDF report generation system for player performance tracking."
        },
        gallery: [
            "/projects/victoria-highlanders.jpg",
            "/projects/victoria-highlanders.png",
            "/projects/realestate-mockup.png"
        ],
        type: "featured",
        category: "CLUB DEPORTIVO",
        image: "/projects/victoria-highlanders.jpg",
        logo: "/projects/victoria-logo.png",
        video: "/projects/victoria-highlanders-tour.mp4",
        bgColor: "#0a0a0a",
        year: "2026",
        technologies: ["Next.js", "Supabase", "Prisma", "PostgreSQL", "TypeScript"],
        metrics: { value: "+80%", label: "Engagement" },
        link: "https://example.com/victoria",
    },
    {
        id: "sweet-franny",
        title: "Sweet Franny",
        description: "E-commerce para marca de repostería artesanal con catálogo de productos, carrito de compras y sistema de pedidos personalizados.",
        longDescription: {
            es: "Sweet Franny requería una transformación digital que reflejara la calidad artesanal de sus productos. Diseñamos una experiencia de compra fluida con un enfoque visual minimalista. El desafío principal fue el sistema de pedidos personalizados, donde los clientes pueden elegir ingredientes y decoraciones en tiempo real.",
            en: "Sweet Franny required a digital transformation that reflected the artisanal quality of its products. We designed a fluid shopping experience with a minimalist visual focus. The main challenge was the custom order system, where customers can choose ingredients and decorations in real time."
        },
        launchDate: "Enero 2026",
        solution: {
            es: "Implementamos un e-commerce robusto utilizando Next.js para el frontend y Stripe para pagos seguros. Creamos un configurador de productos dinámico y un panel de administración para que la marca gestione inventario y pedidos especiales de forma autónoma.",
            en: "We implemented a robust e-commerce using Next.js for the frontend and Stripe for secure payments. We created a dynamic product configurator and an admin panel so the brand can manage inventory and special orders autonomously."
        },
        gallery: [
            "/projects/sweetfranny.jpg",
            "/projects/ecommerce-screenshot.png",
            "/projects/booking-mockup.png"
        ],
        type: "featured",
        category: "E-COMMERCE",
        image: "/projects/sweetfranny.jpg",
        logo: "/projects/sweetfranny-logo.webp",
        video: "/projects/sweetfranny-tour.mp4",
        bgColor: "#f5f0eb",
        year: "2026",
        technologies: ["Next.js", "Supabase", "Tailwind CSS", "Stripe"],
        metrics: { value: "3.2x", label: "Conversión mejorada" },
        link: "https://example.com/sweetfranny",
    },
    {
        id: "velion-finance",
        title: "Velion Finance",
        description: "Plataforma de gestión financiera personal para el control total de ingresos y gastos.",
        longDescription: {
            es: "Velion Finance es un proyecto creado para las personas que quieren tener un control real sobre su dinero, permitiéndoles saber exactamente en qué lo gastan, cuánto ganan, y llevar un registro detallado de gastos e ingresos en una interfaz intuitiva y moderna.",
            en: "Velion Finance is a project created for people who want real control over their money, allowing them to know exactly what they spend it on, how much they earn, and keep a detailed record of expenses and income in an intuitive and modern interface."
        },
        launchDate: "Mayo 2026",
        solution: {
            es: "Implementamos un sistema de gestión financiera con Next.js y TypeScript, integrando visualizaciones dinámicas de datos para que los usuarios puedan monitorear su salud financiera y optimizar sus ahorros de manera efectiva.",
            en: "We implemented a financial management system with Next.js and TypeScript, integrating dynamic data visualizations so users can monitor their financial health and optimize their savings effectively."
        },
        gallery: [
            "/projects/fintech-screenshot.png",
            "/projects/realestate-mockup.png"
        ],
        type: "featured",
        category: "FINTECH",
        image: "/projects/fintech-screenshot.png",
        bgColor: "#0f172a",
        year: "2026",
        technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
        metrics: { value: "+45%", label: "Ahorro promedio" },
    },
    {
        id: "solugrifos",
        title: "Solugrifos",
        description: "Transformación digital integral para empresa líder en el subsector de hidrocarburos.",
        longDescription: {
            es: "Solugrifos S.A.C. nos contactó para lanzarse por primera vez al mundo digital. Su proyecto destaca por el compromiso y crecimiento en el subsector de hidrocarburos, brindando servicios especializados a través de una plataforma robusta y profesional.",
            en: "Solugrifos S.A.C. contacted us to launch into the digital world for the first time. Their project highlights commitment and growth in the hydrocarbon subsector, providing specialized services through a robust and professional platform."
        },
        launchDate: "Junio 2026",
        solution: {
            es: "Desarrollamos una presencia digital que refleja la solidez de la empresa en el sector energético, optimizando la comunicación de sus servicios especializados y estableciendo una base sólida para su crecimiento digital continuo.",
            en: "We developed a digital presence that reflects the company's strength in the energy sector, optimizing the communication of its specialized services and establishing a solid foundation for its continuous digital growth."
        },
        gallery: [
            "/projects/erp-screenshot.png",
            "/projects/infraneet-mockup.png"
        ],
        type: "featured",
        category: "SERVICIOS",
        image: "/projects/erp-screenshot.png",
        bgColor: "#0a0a0a",
        year: "2026",
        technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
        metrics: { value: "100%", label: "Digitalizado" },
    },
    {
        id: "jabg",
        title: "JABG Portfolio",
        description: "Portfolio profesional con diseño cinematográfico, animaciones fluidas y experiencia de usuario premium.",
        longDescription: {
            es: "JABG es un portfolio diseñado para destacar en el mundo creativo. Utilizamos una estética cinematográfica basada en el alto contraste y tipografías grotescas. Cada transición fue cuidadosamente orquestada con GSAP para generar una sensación de fluidez y sofisticación inigualable.",
            en: "JABG is a portfolio designed to stand out in the creative world. We used a cinematic aesthetic based on high contrast and grotesque fonts. Each transition was carefully orchestrated with GSAP to generate a sense of unparalleled fluidity and sophistication."
        },
        launchDate: "Diciembre 2025",
        solution: {
            es: "Creamos un motor de animaciones basado en scroll-driven effects, optimizando el rendimiento para que la experiencia sea fluida incluso en dispositivos móviles. La solución incluyó un sistema de carga asíncrona de recursos multimedia de alta calidad.",
            en: "We created an animation engine based on scroll-driven effects, optimizing performance so the experience is fluid even on mobile devices. The solution included an asynchronous loading system for high-quality multimedia resources."
        },
        gallery: [
            "/projects/jabg.jpg",
            "/projects/realestate-mockup.png",
            "/projects/infraneet-mockup.png"
        ],
        type: "featured",
        category: "PORTFOLIO",
        image: "/projects/jabg.jpg",
        logo: "/projects/jabg-logo.svg",
        bgColor: "#0a0a0a",
        year: "2025",
        technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
        metrics: { value: "15K+", label: "Visitas mensuales" },
    },
]
