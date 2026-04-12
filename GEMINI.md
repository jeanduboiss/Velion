# GEMINI.md

Este archivo proporciona contexto a Gemini CLI cuando trabaja en este repositorio.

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

**Next.js 15 App Router** con i18n mediante `next-intl`. Todas las paginas en `src/app/[locale]/`. Locale por defecto: `es`, soportados: `es`, `en`. Traducciones en `messages/es.json` y `messages/en.json`.

### Estructura de rutas

```
src/app/[locale]/
├── (public)/          # Paginas publicas: home, servicios, proceso, proyectos, nosotros, blog
│   ├── page.tsx       # Home
│   ├── servicios/
│   ├── proceso/
│   ├── proyectos/
│   ├── nosotros/
│   └── blog/
├── auth/              # Login/registro (Supabase Auth)
├── dashboard/         # Portal de cliente
│   ├── tickets/
│   ├── invoices/
│   ├── changelog/
│   ├── roadmap/
│   ├── docs/
│   ├── documentation/
│   ├── metrics/
│   ├── settings/
│   └── profile/
└── admin/             # Panel de administracion
    ├── users/
    └── page.tsx
```

### Capa de datos

- **Supabase** para auth y hosting de PostgreSQL
- **Prisma** (v7) como ORM — schema en `prisma/schema.prisma`, cliente generado en `src/generated/prisma`
- **Supabase client** via helpers en `src/lib/supabase/`:
  - `server.ts` — Server Components y Server Actions
  - `client.ts` — Client Components
  - `admin.ts` — Operaciones admin (bypass RLS, solo server)
  - `middleware.ts` — Refresco de sesion
- **Server Actions** en `src/lib/actions/` — un archivo por dominio (tickets.ts, invoices.ts, stripe.ts, changelog.ts, etc.), usando `next-safe-action`
- **API Routes** en `src/app/api/` — solo para webhooks y APIs externas (stripe, avatar, culqi)

### Auth y permisos

- Supabase Auth gestiona sesiones
- Middleware (`src/middleware.ts`) encadena refresco de sesion Supabase + enrutamiento i18n de next-intl
- Sistema de roles en `src/lib/auth/permissions.ts`:
  - `getCurrentUserProfile()` — memoizado con React `cache()`, seguro para llamar multiples veces por request
  - `requireAdmin()` — verifica rol admin, lanza error si no
  - `requireClient()` — verifica flag is_client o rol admin
  - Roles: `user`, `admin`, flag `is_client`
- Las Server Actions DEBEN autenticar dentro de cada action (son endpoints publicos)

### UI y diseno

- **Tailwind CSS v3** con tema oscuro personalizado:
  - Fondo: `#000000`, Cards: `#221d25`, Muted: `#2a2430`
  - Rojo de marca: `#c2210f`, Accent: `#e87121`
  - Bordes: `#333333`, Texto: `#ffffff` / `#a1a1aa`
- **shadcn/ui** (estilo new-york) — componentes en `src/components/ui/`
- Registros adicionales: Magic UI (`@magicui`) y Animate UI (`@animate-ui`)
- **Animaciones**: Framer Motion para transiciones de componentes, GSAP para animaciones complejas y scroll-driven, Lenis para smooth scroll
- **Fuentes**:
  - `font-title` — CyGrotesk Key (headings, letter-spacing: -0.04em)
  - `font-sans` — Neue Haas Grotesk Display Pro (body)
  - `font-poppins` — Poppins (secundaria)
- **Iconos**: Phosphor Icons (`@phosphor-icons/react`) + Lucide (`lucide-react`)

### Pagos

- Stripe para checkout de facturas
- API routes en `src/app/api/stripe/`
- Actions en `src/lib/actions/stripe.ts`

### Alias de rutas

- `@/*` apunta a `src/*` (configurado en tsconfig.json)

## Equipo y branching

Dos developers trabajan en paralelo (Jean + Lucas), cada uno con su propia IA (Claude/Gemini). Para evitar conflictos:

- **Branching**: `main` (produccion) ← `develop` (integracion) ← `feature/*` (trabajo individual)
- **Nunca pushear directo a main o develop** — siempre crear feature branch y luego PR
- **Archivos de alto riesgo** (middleware.ts, layout.tsx, schema.prisma, configs): verificar `git log -3 -- <archivo>` antes de modificar
- Commits atomicos: un commit por cambio logico, no commits gigantes
- Si hay merge conflict, NO resolverlo automaticamente — avisar y explicar opciones

## Internacionalizacion (next-intl)

- Traducciones en `messages/es.json` y `messages/en.json`
- Configuracion en `src/i18n/request.ts`
- Todo texto visible al usuario DEBE usar traducciones, nunca strings hardcodeados
- Al agregar texto nuevo, agregar la key en AMBOS archivos
- Algunos modelos Prisma usan campos Json bilingues: `{"es": "...", "en": "..."}` (ej: Demo.title, Demo.description)
- Server Components: `const t = await getTranslations('Namespace')` de `next-intl/server`
- Client Components: `const t = useTranslations('Namespace')` de `next-intl`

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

## Idioma del codebase

Espanol para comentarios, nombres de variables en algunos lugares, y todo el contenido visible al usuario. Identificadores de codigo (funciones, componentes, types) en ingles.

## Modelos principales (Prisma)

- `Profile` — Usuarios (roles, is_client, avatar, billing)
- `Demo` — Demos/templates del marketplace
- `ClientProject` — Proyectos de clientes (presupuesto, tecnologias, progreso)
- `Ticket` / `TicketComment` / `TicketAdminNote` — Sistema de tickets
- `Invoice` / `InvoiceItem` — Facturacion con Stripe
- `ChangelogEntry` — Changelog por proyecto
- `RoadmapItem` — Roadmap por proyecto
- `ProjectDocument` — Wiki con arbol jerarquico (parent/children)
- `SiteConfiguration` — Singleton de configuracion del sitio
- `AuditLog` — Log de auditoria (action, entity_type, metadata)
- `EmailTemplate` / `EmailCampaign` / `EmailLog` — Email marketing con Resend
- `DocumentationSection` / `SectionBlock` — Documentacion modular

## Workflow de desarrollo

1. **Brainstorming** — Antes de crear features nuevas, explorar intencion, requisitos y diseno
2. **Plan** — Para tareas multi-paso, crear plan con tareas de 2-5 minutos
3. **TDD** — Test que falle (RED), implementar (GREEN), refactorizar (REFACTOR)
4. **Verificacion** — Antes de declarar completo, ejecutar tests y confirmar con evidencia
5. **Debugging** — Observar → hipotesis → verificar → corregir causa raiz. No adivinar

## Skills disponibles (referencia)

Skills instaladas que se pueden usar para profundizar en temas especificos cuando las reglas importadas no sean suficientes:

- `/vercel-react-best-practices` — React performance (69 reglas detalladas con ejemplos)
- `/next-best-practices` — Convenciones Next.js (file conventions, RSC, async APIs, metadata, bundling)
- `/nextjs-app-router-patterns` — Patrones avanzados App Router (streaming, parallel routes)
- `/gsap-core` — API core de GSAP (tweens, easing, stagger, matchMedia, ScrollTrigger)
- `/supabase-postgres-best-practices` — Postgres (33 reglas: queries, indices, RLS, schema)
- `/next-intl-add-language` — Guia paso a paso para agregar un idioma nuevo

## Reglas de codigo

Las siguientes reglas se importan de archivos detallados con patrones correctos/incorrectos y ejemplos de codigo:

@./.claude/rules/async-waterfalls.md
@./.claude/rules/bundle-size.md
@./.claude/rules/server-components.md
@./.claude/rules/react-rerenders.md
@./.claude/rules/rendering-performance.md
@./.claude/rules/nextjs-conventions.md
@./.claude/rules/gsap-animations.md
@./.claude/rules/supabase-postgres.md
@./.claude/rules/i18n.md
@./.claude/rules/team-coordination.md
@./.claude/rules/quality-checks.md
