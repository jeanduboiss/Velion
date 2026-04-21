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

## Documentacion OBLIGATORIA de tareas en ClickUp

**Regla estricta, sin excepciones.** Cada tarea finalizada en este proyecto — independientemente de su tamano o complejidad — DEBE registrarse en ClickUp usando el MCP (`clickup_create_task`) antes de cerrar la conversacion o hacer el commit final.

Esto aplica a **toda tarea hecha**: features, fixes, refactors, rediseños de secciones, ajustes responsive, bumps de dependencias, tweaks de estilo, fixes de bugs, cambios de copy, reescrituras de componentes. Si se ejecuto trabajo, se documenta. No hay umbral de "significancia" ni de "relevancia" — la unica exclusion valida es si el usuario dice explicitamente "no documentes esto en ClickUp".

Olvidarse o "que se te pase" **no es aceptable**. Es un paso obligatorio del flujo de trabajo, no un nice-to-have. Si terminaste una tarea y no la documentaste, no has terminado.

### Estructura del workspace

- **Workspace ID**: `90171134657`
- **Space**: "Team Space" (`90175211211`)
- **Folder**: "Velion Platform" (`90178154138`)

La tarea se crea en la lista (`list_id`) que corresponde a la etapa del proyecto:

| Etapa | list_id | Cuando usarla |
|-------|---------|---------------|
| 01. Setup e Infraestructura Inicial | `901712887336` | Tooling, dependencias, configs, bootstrap, i18n setup, ORM setup |
| 02. Estrategia y Diseno de Producto | `901712887338` | Decisiones de arquitectura, schemas de datos, especificaciones, diseno de sistemas |
| 03. Desarrollo de Funcionalidades Core | `901712887337` | Features del dashboard, auth, billing, admin panel, APIs, sistemas de tickets/roadmap/docs |
| 04. Onboarding y Experiencia de Usuario | `901712887341` | Flujos onboarding, layouts globales, navbar, sidebar, transiciones de pagina, toasts |
| 05. Refinamiento y Pulido de Diseno | `901712887340` | Rediseños de secciones existentes, ajustes visuales, animaciones, responsive |
| 06. QA, DevOps y Lanzamiento | `901712887342` | Tests E2E, CI/CD, deploys, security hardening, scripts, docs tecnica, lanzamiento |

### Propiedades de la task

Las listas NO tienen custom fields — solo propiedades estandar de ClickUp. Al llamar `clickup_create_task`:

- **`name`** (obligatorio) — titulo directo y descriptivo. Estilo del repo: oraciones claras sin emojis decorativos al inicio (ej: "Sistema de tickets completo con estados, prioridades, comentarios y labels"). Emojis solo si es un rediseño mayor tipo `🚀 Rediseño...`.
- **`list_id`** (obligatorio) — de la tabla de arriba segun etapa.
- **`status`** — setear a `"complete"` al crear la task ya que se documenta al finalizar.
- **`assignees`** (obligatorio) — array de user IDs de quienes hicieron el trabajo:
  - Jean Dubois: `204191335`
  - Lucas Cruz: `101149268`
  - Fernando Benites: `204204148`
  - Juan Benites: `101149269`
- **`markdown_description`** (obligatorio) — resumen de 3-8 lineas: que cambio, archivos principales tocados, link al PR si existe, decisiones tecnicas relevantes.
- **`priority`** (opcional) — `urgent` | `high` | `normal` | `low`. Solo cuando amerite.
- **`tags`** (opcional) — solo si aplica (`bug`, `feature`, etc.) y existen en el space.

### Flujo al completar cualquier tarea

1. **Identificar la etapa** correspondiente → elegir el `list_id` de la tabla.
2. **Llamar `clickup_create_task`** con `name`, `list_id`, `status: "complete"`, `assignees`, `markdown_description` (incluyendo link al PR si hay).
3. **Confirmar al usuario**: "Documentado en ClickUp [etapa] → [URL de la task]".

Solo se omite este paso si el usuario dice textualmente "no documentes esto en ClickUp" o equivalente. En cualquier otro caso, es obligatorio.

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
