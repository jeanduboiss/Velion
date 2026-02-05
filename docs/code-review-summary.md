# Code Review Summary (pre-deploy)

## Estructura y organización
- Componentes por sección (Hero, Services, Empathy) y layout (Navbar, providers) bien separados.
- `use client` solo donde hace falta (Lenis, theme, motion, scroll).
- Rutas bajo `[locale]` con i18n centralizado en `src/i18n/request.ts`.

## Bugs y edge cases corregidos
- **Build Vercel**: Error de tipo en `ScrollTrigger.clearScrollProxy` (no declarado en tipos GSAP). Corregido con comprobación en runtime y type assertion segura.
- **Hero**: Enlace "Explorar Portafolio" usaba `/works` fijo; ahora usa `/${locale}/proyectos` para consistencia con la navegación.
- **LenisProvider**: Limpieza de ref en unmount (`lenisRef.current = null`) para evitar referencias huérfanas.

## Convenciones y mejoras
- **next.config**: Path explícito del plugin next-intl `./src/i18n/request.ts` para que el build en Vercel resuelva bien la config.
- **Navbar**: Constantes `SCROLL_THRESHOLD_SHRINK` y `SCROLL_THRESHOLD_EXPAND` en lugar de números mágicos.
- **LenisProvider**: JSDoc en el componente.
- **Error boundaries**: Añadidos `src/app/[locale]/error.tsx` y `src/app/global-error.tsx` para errores inesperados (convención Next.js).

## Recomendaciones
- 🔴 Crítico: Ninguno pendiente; build pasa.
- 🟡 Sugerencias: Valorar Suspense en layouts que carguen datos; imágenes con `sizes` para mejor LCP.
- 🟢 Opcional: Tests E2E para flujos críticos; más constantes compartidas para rutas i18n.
