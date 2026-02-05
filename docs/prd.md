# 📄 PRD: Velion Agency Website (Fase 1 - MVP) (v1.3)

## 1. Visión del Producto
Establecer la presencia digital de **Velion** como una agencia de ingeniería de software de alto nivel. La web debe proyectar sofisticación visual y robustez técnica, funcionando como una herramienta de ventas automatizada que filtre leads y posicione la marca en el mercado internacional.

## 2. Objetivos de Negocio
* **Autoridad Técnica:** Demostrar que Velion construye infraestructura, no solo interfaces.
* **Conversión:** Capturar leads calificados mediante un flujo de contacto optimizado.
* **Performance Extrema:** Cumplir con métricas de Core Web Vitals (95+) mediante arquitectura Server-First.

## 3. Público Objetivo
* **Founders de Startups:** Que necesitan desarrollar o escalar un SaaS rápidamente.
* **Empresas Medianas/Grandes:** Que buscan digitalizar procesos internos (ERPs, Dashboards).
* **Emprendedores Tecnológicos:** Con proyectos complejos que requieren lógica de negocio avanzada (Ligas, Fintech).

## 4. Requisitos Funcionales
* **Portfolio Dinámico:** Listado de proyectos con filtrado por tecnología (Next.js, Supabase, Prisma) y visualización de resultados.
* **Captura de Leads Segura:** Formulario validado con **Zod** y procesado vía **Server Actions** (`next-safe-action`) con almacenamiento en Supabase.
* **Social Proof (Google API):** Integración de testimonios reales de Google Business mediante fetch de servidor para mantener la velocidad.
* **Cinematic Experience:** Implementación de **Lenis Scroll** y animaciones de scroll-reveal con **GSAP**.

## 5. Requisitos No Funcionales (Ingeniería)
* **Server Components (RSC):** Minimización de `use client` para optimizar el First Contentful Paint (FCP).
* **SEO Técnico:** Generación dinámica de metadatos, OpenGraph e indexación semántica avanzada.
* **Zero-Latency UI:** Implementación de estados optimistas en formularios para eliminar la percepción de carga.
* **Seguridad RLS:** Políticas activas en PostgreSQL para proteger la integridad de los leads capturados.

## 6. Stack Tecnológico (v1.3)
* **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui.
* **Backend/ORM:** Supabase (Postgres) + Prisma ORM.
* **Motion:** GSAP + Lenis Scroll + Framer Motion.
* **Validación/Seguridad:** Zod + next-safe-action.
* **IA:** Vercel AI SDK (Gemini 1.5 Integration).

## 7. Plan de Lanzamiento (Hitos)
1.  **Hito 1 (Cimientos):** Setup de repositorio, configuración de Prisma/Supabase y Layout Global con Lenis.
2.  **Hito 2 (Interfaz):** Desarrollo de Hero Section, Bento Grid de servicios y componentes de UI premium.
3.  **Hito 3 (Lógica):** Conexión de Server Actions con la base de datos y validación de formularios.
4.  **Hito 4 (Optimización):** Implementación de GSAP, auditoría de Web Vitals y despliegue en Vercel.

## 8. Futuras Fases (Roadmap)
* **Fase 2:** Client Portal (Dashboard de proyectos con Supabase Auth).
* **Fase 3:** Software Showcase (Área de demos interactivas para prospectos).
* **Fase 4:** Blog de Ingeniería (Estrategia de contenido para posicionamiento SEO).