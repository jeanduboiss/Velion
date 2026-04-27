import type { Project } from "@/types/project.type"

export const projects: Project[] = [
    {
        id: "nuclear",
        title: "Nuclear",
        description: "Landing page de alto rendimiento para una clínica de fisioterapia deportiva en Lima, Perú.",
        longDescription: {
            es: "Nuclear Fisioterapia Deportiva es una landing page de alto rendimiento para una clínica de fisioterapia deportiva en Lima, Perú. Construida con Next.js 16, GSAP y Lenis, el proyecto destaca por su sistema de animaciones scroll-driven, parallax cinematográfico y smooth scroll frame-perfect. El diseño sigue un sistema propio ('Precision Kinesis') con tipografía display de impacto y una paleta cálida papel/violeta/amarillo.",
            en: "Nuclear Sports Physiotherapy is a high-performance landing page for a sports physiotherapy clinic in Lima, Peru. Built with Next.js 16, GSAP, and Lenis, the project stands out for its scroll-driven animation system, cinematic parallax, and frame-perfect smooth scroll. The design follows a proprietary system ('Precision Kinesis') with impactful display typography and a warm paper/violet/yellow palette."
        },
        launchDate: "Abril 2026",
        solution: {
            es: "Implementamos una narrativa de conversión estructurada que lleva al usuario desde el reconocimiento del problema hasta el contacto vía WhatsApp, utilizando animaciones GSAP para guiar el ojo del usuario a través de un sistema de 'Precision Kinesis'.",
            en: "We implemented a structured conversion narrative that leads the user from problem recognition to WhatsApp contact, using GSAP animations to guide the user's eye through a 'Precision Kinesis' system."
        },
        gallery: [
            "/projects/nuclear-1.png",
            "/projects/nuclear-2.png",
            "/projects/nuclear-3.png"
        ],
        type: "featured",
        category: "LANDING PAGE",
        image: "/projects/nuclear-new.png",
        bgColor: "#f5f0eb",
        year: "2026",
        technologies: ["Next.js", "GSAP", "Lenis", "Tailwind CSS", "TypeScript"],
        metrics: { value: "98/100", label: "Performance Score" },
        link: "https://nuclear-landing.vercel.app/",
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
            "/projects/solugrifos-1.png",
            "/projects/solugrifos-2.png",
            "/projects/solugrifos-3.png"
        ],
        type: "featured",
        category: "CORPORATE SITE",
        image: "/projects/solugrifos-new.png",
        bgColor: "#0a0a0a",
        year: "2026",
        technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
        metrics: { value: "100%", label: "Digitalizado" },
        link: "https://solugrifos.vercel.app/",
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
            "/projects/sweetfranny-1.png",
            "/projects/sweetfranny-2.png",
            "/projects/sweetfranny-3.png"
        ],
        type: "featured",
        category: "E-COMMERCE",
        image: "/projects/sweetfranny-new.png",
        logo: "/projects/sweetfranny-logo.webp",
        video: "/projects/sweetfranny-tour.mp4",
        bgColor: "#f5f0eb",
        year: "2026",
        technologies: ["Next.js", "Supabase", "Tailwind CSS", "Stripe"],
        metrics: { value: "3.2x", label: "Conversión mejorada" },
        link: "https://www.sweetfranny.com/",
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
            "/projects/jabg-1.png",
            "/projects/jabg-2.png",
            "/projects/jabg-3.png"
        ],
        type: "featured",
        category: "PORTFOLIO",
        image: "/projects/jabg-new.png",
        logo: "/projects/jabg-logo.svg",
        bgColor: "#0a0a0a",
        year: "2025",
        technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
        metrics: { value: "15K+", label: "Visitas mensuales" },
        link: "https://jabg.vercel.app/",
    },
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
            "/projects/victoria-1.png",
            "/projects/victoria-2.png",
            "/projects/victoria-3.png"
        ],
        type: "featured",
        category: "WEB APP & DASHBOARD",
        image: "/projects/victoria-new.png",
        logo: "/projects/victoria-logo.png",
        video: "/projects/victoria-highlanders-tour.mp4",
        bgColor: "#0a0a0a",
        year: "2026",
        technologies: ["Next.js", "Supabase", "Prisma", "PostgreSQL", "TypeScript"],
        metrics: { value: "+80%", label: "Engagement" },
        link: "https://example.com/victoria",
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
            "/projects/velion-finance-new.jpg",
            "/projects/fintech-screenshot.svg",
            "/projects/booking-mockup.svg"
        ],
        type: "featured",
        category: "WEB APP & DASHBOARD",
        image: "/projects/velion-finance-new.jpg",
        bgColor: "#0f172a",
        year: "2026",
        technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
        metrics: { value: "+45%", label: "Ahorro promedio" },
    },
]
