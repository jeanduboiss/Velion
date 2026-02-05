# 🏗️ Velion Technical Stack & Architecture (v1.3)

Este documento define el estándar de ingeniería para Velion. Cada decisión aquí listada prioriza la performance, la seguridad a nivel de base de datos y una experiencia de usuario sin fricciones.

## 1. Stack Tecnológico Definitivo (2026 Ready)

| Capa | Tecnología | Implementación |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** | Uso intensivo de React Server Components (RSC). |
| **Lenguaje** | **TypeScript** | Interfaces estrictas, sin `any`, tipado de extremo a extremo. |
| **ORM** | **Prisma** | Modelado relacional y migraciones de esquema seguras. |
| **BaaS / DB** | **Supabase (PostgreSQL)** | Auth, Storage y PostgreSQL con soporte RLS prioritario. |
| **Estilos** | **Tailwind CSS** | Arquitectura de utilidades y sistema de diseño con `cva`. |
| **Componentes** | **shadcn/ui + Radix UI** | Primitivos accesibles y componentes altamente personalizables. |
| **Motion** | **GSAP + Lenis Scroll** | Animaciones de scroll y movimiento fluido global. |
| **Validación** | **Zod + next-safe-action** | Validación de tipos en Server Actions y formularios. |
| **IA** | **Vercel AI SDK** | Streaming de respuestas y lógica de LLM modularizada (Gemini 1.5). |

---

## 2. Principios de Arquitectura Obligatorios

### 🚀 Server-First
Maximizamos el uso de componentes de servidor para reducir el JavaScript enviado al navegador.
- **Regla**: El archivo `page.tsx` y el `layout.tsx` son siempre Server Components por defecto.
- **Uso de `use client`**: Solo se permite en componentes de hoja (leaf components) que requieran eventos del navegador (`onClick`, `onChange`), hooks de estado/efecto, o inicialización de librerías como GSAP y Lenis.
- **Beneficio**: SEO impecable y carga instantánea (LCP optimizado).

### 🛡️ Seguridad RLS (Row Level Security)
La seguridad no reside solo en la aplicación, sino en la base de datos.
- **Estrategia**: Activaremos RLS en todas las tablas de Supabase. Aunque Prisma se conecte con un rol administrativo, en la Fase 2 implementaremos el paso de `auth.uid()` a las transacciones de PostgreSQL para restringir accesos.
- **Beneficio**: Protección total; si la capa de Next.js se ve comprometida, la base de datos sigue bloqueando el acceso no autorizado.

### ⚡ Zero-Latency UI
Eliminamos los estados de carga aburridos mediante la anticipación de la interfaz.
- **Estrategia**: Uso de **Optimistic Updates** en todas las interacciones de escritura. Al enviar un formulario o cambiar un estado, la UI se mantiene en "camino feliz" (happy path) actualizándose inmediatamente.
- **Manejo de Errores**: Si la Server Action falla, la UI revierte el cambio suavemente y notifica al usuario sin refrescar la página.
- **Beneficio**: Sensación de velocidad de aplicación nativa y profesionalismo técnico.

---

## 3. Estructura de Archivos y Carpetas
Siguiendo la convención de minúsculas con guiones para directorios.

```text
src/
├── app/
│   ├── (public)/          # Web pública y portfolio (Sin auth)
│   ├── (auth)/            # Login, registro y recuperación (Fase 2)
│   ├── (dashboard)/       # Área de clientes y demos protegida (Fase 2)
│   └── api/               # Webhooks e integraciones externas
├── components/
│   ├── ui/                # Componentes atómicos de shadcn
│   ├── shared/            # Navbar, Footer y Branding global
│   └── sections/          # Bloques modulares de la Home
├── services/              # Lógica de negocio y consultas Prisma (RORO)
├── lib/                   # Clientes de Supabase, Prisma y utilidades
├── hooks/                 # Hooks de cliente (.hook.ts)
└── types/                 # Interfaces de TypeScript (.type.ts)