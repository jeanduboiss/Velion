# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
pnpm dev              # Servidor de desarrollo en localhost:3000
pnpm build            # Build de produccion (ejecuta prisma generate primero)
pnpm lint             # ESLint
pnpm dlx prisma generate  # Regenerar cliente Prisma tras cambios en el schema
pnpm dlx prisma migrate dev --name <name>  # Crear migracion

# Tests E2E (Playwright)
pnpm dlx playwright test              # Ejecutar todos los tests e2e
pnpm dlx playwright test e2e/home.spec.ts  # Ejecutar un archivo de test individual
```

## Arquitectura

**Next.js 15 App Router** con i18n mediante `next-intl`. Todas las paginas en `src/app/[locale]/`. Locale por defecto: `es`, soportados: `es`, `en`. Traducciones en `messages/`.

### Grupos de rutas
- `(public)/` — Paginas publicas: home, servicios, proceso, proyectos, nosotros, blog
- `auth/` — Login/registro (Supabase Auth)
- `dashboard/` — Portal de cliente: tickets, facturas, changelog, roadmap, docs, configuracion, metricas
- `admin/` — Panel de administracion: gestion de usuarios, configuracion del sitio, gestion de proyectos

### Capa de datos
- **Supabase** para auth y PostgreSQL
- **Prisma** (v7) como ORM — schema en `prisma/schema.prisma`, cliente en `src/generated/prisma`
- **Supabase client** via helpers en `src/lib/supabase/` (server.ts, client.ts, admin.ts, middleware.ts)
- Server actions en `src/lib/actions/` — un archivo por dominio, usando `next-safe-action`

### Auth y permisos
- Middleware (`src/middleware.ts`) encadena refresco de sesion + enrutamiento i18n
- Roles: `user`, `admin`, flag `is_client` — via `src/lib/auth/permissions.ts`
- `getCurrentUserProfile()` memoizado con React `cache()`
- Admin: `requireAdmin()`, cliente: `requireClient()`

### UI
- **Tailwind CSS v3** tema oscuro (fondo negro, rojo `#c2210f`)
- **shadcn/ui** (new-york) en `src/components/ui/`
- Magic UI + Animate UI registries
- Animaciones: Framer Motion + GSAP + Lenis
- Fuentes: `font-title` (CyGrotesk), `font-sans` (Neue Haas), `font-poppins`
- Iconos: Phosphor Icons + Lucide

### Pagos
- Stripe en `src/app/api/stripe/` y `src/lib/actions/stripe.ts`

### Alias
- `@/*` → `src/*`

## Equipo y branching

Dos developers trabajan en paralelo (Jean + Lucas), cada uno con su IA. Para evitar conflictos:

- **Branching**: `main` (produccion) ← `develop` (integracion) ← `feature/*` (trabajo individual)
- **Nunca pushear directo a main o develop** — siempre feature branch + PR
- **Archivos de alto riesgo** (middleware, layout, schema, configs): verificar `git log` antes de modificar
- Ver `.claude/rules/team-coordination.md` para la lista completa

## Documentacion de tareas en Notion

Cada tarea significativa completada en este proyecto DEBE registrarse en la base de datos "Tareas del proyecto" de Velion Platform en Notion, usando el MCP de Notion (herramienta `notion-create-pages`).

- **Data source**: `collection://85dc2623-a1ca-831a-88ec-87c6e723f72d`
- **Pagina del proyecto Velion Platform** (para la relacion `Proyectos`): `https://www.notion.so/32ec2623a1ca814d8092db94f6fe9bf8`

**Cuando documentar**: al terminar una tarea concreta (feature, fix, refactor, seccion, etc.), antes de cerrar la conversacion o al hacer commit. No documentar exploraciones, preguntas sueltas ni micro-ediciones.

**Schema de la pagina** (propiedades de la DB):
- `Nombre` (title) — descripcion corta de la tarea (ej: "Seccion Stack con arco orbital")
- `Estado` (status) — `Sin empezar` | `En progreso` | `Listo`
- `Etapa` (select) — etapa actual del proyecto, tipicamente `05. Etapa de desarrollo`
- `Fecha` (date) — fecha de completado (hoy)
- `Persona` (person) — quien la hizo (Jean o Lucas)
- `Proyectos` (relation) — SIEMPRE enlazar a la pagina "Velion Platform" de arriba

Si el usuario dice "no documentes esto en Notion" o similar, respetarlo para esa tarea.

## Idioma

Espanol para comentarios, variables en algunos lugares, y contenido visible. Identificadores de codigo (funciones, componentes) en ingles.

## Skills disponibles (referencia)

Skills instaladas que se pueden invocar para profundizar en temas especificos cuando las reglas en `.claude/rules/` no sean suficientes:

- `/vercel-react-best-practices` — React performance (69 reglas detalladas con ejemplos)
- `/next-best-practices` — Convenciones Next.js (file conventions, RSC, async APIs, metadata, bundling)
- `/nextjs-app-router-patterns` — Patrones avanzados App Router (streaming, parallel routes)
- `/gsap-core` — API core de GSAP (tweens, easing, stagger, matchMedia, ScrollTrigger)
- `/supabase-postgres-best-practices` — Postgres (33 reglas: queries, indices, RLS, schema)
- `/next-intl-add-language` — Guia paso a paso para agregar un idioma nuevo
- `/brainstorming` — Explorar intencion y requisitos antes de implementar features nuevas
- `/writing-plans` — Crear planes detallados con tareas de 2-5 min
- `/test-driven-development` — Ciclo RED-GREEN-REFACTOR
- `/systematic-debugging` — Proceso de 4 fases para encontrar root cause
- `/verification-before-completion` — Verificar con evidencia antes de declarar completo
