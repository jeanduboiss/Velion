# CLAUDE.md

Guia rapida para Claude Code en Velion. Mantener este archivo corto. Cargar detalle desde `.claude/` y `docs/` segun la tarea.

## Proyecto

Velion es una plataforma Next.js 15 para sitio marketing + portal cliente + panel admin.

- Stack principal: Next.js App Router, React 19, TypeScript, `next-intl`, Supabase, Prisma, Stripe, Tailwind v3, shadcn/ui, Framer Motion, GSAP
- Locale default: `es`
- Alias: `@/*` -> `src/*`

## Session Start Protocol

Leer primero estos archivos:

1. `.claude/COMMON_MISTAKES.md`
2. `.claude/QUICK_START.md`
3. `.claude/ARCHITECTURE_MAP.md`
4. `.claude/LEARNINGS_INDEX.md`

Luego cargar solo docs relevantes desde `docs/INDEX.md`.

No auto-cargar:

- `.claude/completions/**`
- `.claude/sessions/**`
- `docs/archive/**`
- `docs/audits/**`
- `docs/plans/**`

## Reglas criticas

- Branching: nunca push directo a `main` o `develop`. Usar `feature/*` + PR.
- Archivos alto riesgo: `src/middleware.ts`, layouts globales, `prisma/schema.prisma`, configs, auth, i18n. Revisar historial antes de cambiar.
- ClickUp es obligatorio al cerrar cualquier tarea. Ver `.claude/DOCUMENTATION_MAINTENANCE.md`.
- Si `.claude/rules/` cubre el tema, seguir esas reglas antes de improvisar.

## Carga por tarea

- Auth, roles, onboarding, dashboard: `docs/learnings/authentication.md`
- UI, layout, motion, secciones marketing: `docs/learnings/component-patterns.md`
- Tests, QA, deploy, releases: `docs/learnings/testing-and-release.md`
- Setup, producto, specs historicas: `docs/INDEX.md`

## Referencias rapidas

- Comandos: `.claude/QUICK_START.md`
- Mapa de carpetas: `.claude/ARCHITECTURE_MAP.md`
- Reglas y errores comunes: `.claude/COMMON_MISTAKES.md`
- Navegacion de docs: `docs/INDEX.md`
- Mantenimiento documental + ClickUp: `.claude/DOCUMENTATION_MAINTENANCE.md`

## Skills y reglas existentes

- Reglas del repo: `.claude/rules/`
- Skills frecuentes: Next.js, React performance, GSAP, Supabase/Postgres, debugging, TDD, verification

Ultima actualizacion: 2026-04-21
