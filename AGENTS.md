# Repository Guidelines

## Reglas Globales, Agentes y ClickUp

Este repo complementa el `AGENTS.md` global en `/Users/jxan/.codex/AGENTS.md`. Sigue sus reglas de idioma, RTK y operacion. Al cerrar una tarea significativa, usa siempre la skill `clickup-documentacion` para documentar el trabajo en ClickUp para Velion Platform, salvo indicacion contraria de Jean.

La documentacion de cierre debe quedar como tarea de ClickUp en la lista/fase correcta, no como Doc suelto ni comentario aislado. La tarea debe registrar que se hizo, estado final, fecha, responsable, PR/branch si aplica y verificaciones relevantes. No omitas este paso al cerrar trabajo sostenido.

## Estructura del Proyecto

Velion es una plataforma Next.js 15 con App Router, React 19 y TypeScript. El codigo principal vive en `src/`: rutas en `src/app`, componentes en `src/components`, hooks en `src/hooks`, utilidades en `src/lib`, i18n en `src/i18n` y tipos en `src/types`. Los tests end-to-end estan en `e2e/`. Los assets publicos estan en `public/`. Prisma usa `prisma/` y `prisma.config.ts`.

## Comandos de Desarrollo, Build y Test

Usa `pnpm` como gestor de paquetes. `pnpm dev` inicia Next.js en `http://localhost:3000`. `pnpm build` genera Prisma Client y compila produccion. `pnpm start` sirve el build. `pnpm lint` ejecuta ESLint. `pnpm exec playwright test` corre los E2E de `e2e/` y levanta el servidor desde Playwright si hace falta.

## Estilo de Codigo y Convenciones

Escribe codigo, nombres de archivos, ramas y commits en ingles. Mantén TypeScript estricto y usa `@/*` para imports desde `src/*`. Componentes en PascalCase, hooks como `useSomething`, utilidades en camelCase y rutas segun App Router. No agregues comentarios en cada archivo; usalos solo para decisiones, restricciones o logica compleja. ESLint extiende `next/core-web-vitals` y `next/typescript`; variables o argumentos no usados deben empezar con `_`.

## Guias de Testing

Los tests E2E usan Playwright y viven en `e2e/*.spec.ts`. Cubre flujos visibles: home, i18n, navegacion, responsive y scroll. Antes de cerrar cambios de UI o routing, ejecuta `pnpm exec playwright test`; para cambios menores, al menos `pnpm lint`. Mantén tests independientes y basados en comportamiento observable.

## Commits y Pull Requests

El historial usa Conventional Commits con scope: `feat(public): ...`, `fix(navbar): ...`, `perf(public): ...`, `chore: ...`. No hagas push directo a `main` o `develop`; crea ramas `feature/*` y abre PR. Incluye descripcion, comandos ejecutados, issues relacionados y screenshots o videos si afecta UI.

## Seguridad y Configuracion

No commitees secretos ni `.env.local`. Son areas de alto riesgo: `src/middleware.ts`, layouts globales, auth, i18n, Prisma, Stripe, Supabase y configuraciones de build. Revisa contexto e historial antes de modificarlas.
