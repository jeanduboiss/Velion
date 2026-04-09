---
paths:
  - "src/**/*.{ts,tsx}"
  - "prisma/schema.prisma"
---

# Coordinacion de equipo — Dos vibecoders

Este repo lo trabajan DOS desarrolladores en paralelo (Jean y Lucas), cada uno con su propia IA (Claude, Gemini). Las IAs DEBEN ser conscientes de esto para evitar conflictos.

## Archivos compartidos (ALTO RIESGO de conflicto)

Antes de modificar cualquiera de estos archivos, verificar con `git status` y `git log -3 -- <archivo>` si hay cambios recientes del otro developer:

- `src/middleware.ts`
- `src/app/[locale]/layout.tsx`
- `prisma/schema.prisma`
- `tailwind.config.ts`
- `next.config.ts`
- `package.json`
- `src/lib/utils.ts`
- `src/lib/auth/permissions.ts`
- `src/components/ui/*` (componentes base de shadcn)

## Reglas

- **No tocar archivos que no sean parte de la tarea** — si la tarea es modificar la pagina de servicios, no tocar el layout global
- **Commits atomicos** — un commit por cambio logico, no commits gigantes que tocan 20 archivos
- **Branches de feature** — cada feature en su propia branch (`feature/nombre-de-la-feature`), nunca pushear directo a `develop` o `main`
- **Pull antes de push** — siempre `git pull` antes de pushear para detectar conflictos temprano
- **Si hay conflicto, no resolverlo automaticamente** — avisar al usuario y explicar las opciones
