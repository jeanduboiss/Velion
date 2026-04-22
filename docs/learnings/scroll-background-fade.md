# Scroll-Driven Background Fade (GSAP + ScrollTrigger)

Patrón para alternar entre **fondo animado** (imagen + gradient) y **fondo negro puro** conforme el usuario scrollea distintas secciones de una página. Extraído de Velion (hero-credo-wrapper.tsx, commit `d63cc8a`).

## Qué hace

- Fondo global `position: fixed` cubre todo el viewport con imagen + gradient radial + overlay.
- Mientras haces scroll, ciertas secciones **disparan fade a opacity 0** (queda negro puro detrás).
- Otras secciones **vuelven a opacity 1** (fondo animado visible).
- Transición con GSAP tween, ease `power2.inOut`, duraciones asimétricas (rápido a negro, más lento a animación).
- Un atributo `data-background` en `<body>` se sincroniza con el modo, para que otros componentes puedan reaccionar (overlays, navbar, etc.).

## Stack

- React 18/19 + TypeScript
- `gsap` + `gsap/ScrollTrigger`
- `next/image` (opcional, podés usar `<img>` normal)
- `next-themes` (opcional, solo si querés dark/light con distintos gradientes)

Instalación:

```bash
pnpm add gsap @gsap/react next-themes
```

## Arquitectura

Un **wrapper component** envuelve el contenido de la página. Dentro renderiza:

1. **Capa de fondo fija** (div con `position: fixed, inset: 0, z-index: 0`) con imagen + gradients + overlay.
2. **Capa de contenido** (div con `position: relative, z-index: 10`) que contiene los `children`.

El wrapper monta un `useEffect` que:
- Espera (polling) a que las secciones lazy-loaded aparezcan en el DOM (IDs conocidos).
- Crea un `ScrollTrigger` por sección con callbacks `onEnter/onLeave/onEnterBack/onLeaveBack`.
- Cada callback llama a `setBackgroundMode("black" | "animation")`.
- `setBackgroundMode` dispara un tween que anima `opacity` del fondo entre 0 y 1 y escribe/remueve `data-background` en el body.

## IDs de sección requeridos

Las secciones deben tener `id="..."` para que el wrapper las encuentre:

```tsx
<section id="what-we-do-section">...</section>
<section id="projects-section">...</section>
<section id="process-section">...</section>
<section id="techstack-section">...</section>
<section id="testimonials-section">...</section>
```

Si alguna no existe, ese trigger simplemente no se crea.

## Código completo

```tsx
"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTheme } from "next-themes"

// --- estilos hoisteados (referencias estables) ---
const BG_STYLE_DARK = {
    zIndex: 0,
    background: "linear-gradient(180deg, #1c0b04 0%, #0b0908 52%, #000000 100%)",
} as const

const BG_STYLE_LIGHT = {
    zIndex: 0,
    background: "linear-gradient(180deg, #f4eee8 0%, #ece3dc 52%, #e4ddd7 100%)",
} as const

const OVERLAY_DARK = {
    background: "linear-gradient(180deg, rgba(5,5,5,0.08) 0%, rgba(12,12,12,0.38) 55%, rgba(0,0,0,0.78) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(244,239,234,0.24) 55%, rgba(228,221,215,0.56) 100%)",
} as const

const CONTENT_Z = { zIndex: 1 } as const

interface HeroCredoWrapperProps {
    children: React.ReactNode
}

export function HeroCredoWrapper({ children }: HeroCredoWrapperProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    useEffect(() => {
        if (!mounted) return

        const container = containerRef.current
        const bg = bgRef.current
        if (!container || !bg) return

        // --- tween helper: cancela el anterior para evitar overlaps ---
        let activeTween: gsap.core.Tween | null = null
        const fadeTo = (opacity: number, duration: number) => {
            activeTween?.kill()
            activeTween = gsap.to(bg, {
                opacity,
                duration,
                ease: "power2.inOut",
                overwrite: true,
            })
        }

        // Fondo encendido al montar
        gsap.set(bg, { opacity: 1 })

        const initTriggers = () => {
            const ctx = gsap.context(() => {
                const setBackgroundMode = (mode: "animation" | "black") => {
                    if (mode === "black") {
                        fadeTo(0, 0.8)
                        document.body.setAttribute("data-background", "black")
                    } else {
                        fadeTo(1, 1.2)
                        document.body.removeAttribute("data-background")
                    }
                }

                // 1. ZONA NEGRA: SERVICIOS → PROYECTOS
                const servicesEl = document.getElementById("what-we-do-section")
                const projectsEl = document.getElementById("projects-section")

                if (servicesEl && projectsEl) {
                    ScrollTrigger.create({
                        trigger: servicesEl,
                        endTrigger: projectsEl,
                        start: "top 65%",
                        end: "bottom 35%",
                        onEnter: () => setBackgroundMode("black"),
                        onEnterBack: () => setBackgroundMode("black"),
                        onLeave: () => setBackgroundMode("animation"),
                        onLeaveBack: () => setBackgroundMode("animation"),
                    })
                }

                // 2. ZONA ANIMADA: cada sección que debe mostrar fondo animado
                //    se registra con su propio trigger independiente.
                const processEl = document.getElementById("process-section")
                const techstackEl = document.getElementById("techstack-section")

                if (processEl) {
                    ScrollTrigger.create({
                        trigger: processEl,
                        start: "top 75%",
                        onEnter: () => setBackgroundMode("animation"),
                        onEnterBack: () => setBackgroundMode("animation"),
                    })
                }

                if (techstackEl) {
                    ScrollTrigger.create({
                        trigger: techstackEl,
                        start: "top 80%",
                        onEnter: () => setBackgroundMode("animation"),
                        onEnterBack: () => setBackgroundMode("animation"),
                    })
                }
            }, container)

            ScrollTrigger.refresh()
            return ctx
        }

        // --- Polling: secciones lazy-loaded pueden no existir aún ---
        let ctx: gsap.Context | null = null
        let attempts = 0
        const maxAttempts = 20 // 4 segundos (20 * 200ms)

        const checkAndInit = setInterval(() => {
            const allElements = [
                "what-we-do-section",
                "projects-section",
                "process-section",
                "techstack-section",
                "testimonials-section",
            ].every((id) => !!document.getElementById(id))

            attempts++

            if (allElements || attempts >= maxAttempts) {
                clearInterval(checkAndInit)
                ctx = initTriggers()
            }
        }, 200)

        return () => {
            clearInterval(checkAndInit)
            ctx?.revert()
        }
    }, [mounted])

    return (
        <div ref={containerRef} className="relative w-full">
            {/* Capa de fondo fija */}
            <div
                ref={bgRef}
                className="fixed inset-0 pointer-events-none transform-gpu z-0"
                style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
            >
                <Image
                    src="/assets/backgrounds/velion-bg-test.png"
                    alt=""
                    role="presentation"
                    fill
                    className={`object-cover object-center ${isDark ? "opacity-[0.92]" : "opacity-[0.72]"}`}
                    priority
                    quality={85}
                    sizes="100vw"
                />
                <div
                    className={`absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,140,64,0.32),transparent_40%)] ${isDark ? "opacity-100" : "opacity-60"}`}
                    aria-hidden="true"
                />
                <div
                    className="absolute inset-0"
                    style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT}
                />
            </div>

            {/* Capa de contenido */}
            <div className="relative z-10" style={CONTENT_Z}>
                {children}
            </div>
        </div>
    )
}
```

## Uso

Envolver el root de la página:

```tsx
export default function HomePage() {
    return (
        <HeroCredoWrapper>
            <Hero />
            <WhatWeDo />        {/* id="what-we-do-section" */}
            <Projects />        {/* id="projects-section" */}
            <Process />         {/* id="process-section" */}
            <TechStack />       {/* id="techstack-section" */}
            <Testimonials />    {/* id="testimonials-section" */}
        </HeroCredoWrapper>
    )
}
```

## Conceptos clave

### Doble capa: zona negra vs zona animada

Dos estrategias combinadas:

- **Zona negra** — un único `ScrollTrigger` con `trigger` + `endTrigger` distintos: el fondo se apaga cuando entras en la primera sección oscura y vuelve a encenderse cuando dejas la última. Callbacks `onLeave`/`onLeaveBack` manejan los bordes.
- **Zona animada** — un `ScrollTrigger` por sección con solo `start` y `onEnter`/`onEnterBack`: cada vez que esa sección entra en viewport, fuerza el modo `animation`. Es un "pull-to-animated" defensivo, por si el usuario salta secciones con anclas o scroll rápido.

### Tween overwrite + cancel

Mantener una referencia `activeTween` y llamar `.kill()` antes de crear uno nuevo evita tweens superpuestos que causarían saltos visuales. El `overwrite: true` en GSAP añade protección redundante.

### Duración asimétrica

- A negro: `0.8s` (rápido, sensación decisiva).
- A animación: `1.2s` (más lento, reaparece suave).
- Ease `power2.inOut` mantiene simetría entre in/out del tween.

### `gsap.context` + `ctx.revert()`

`gsap.context` agrupa todos los ScrollTriggers y tweens creados dentro. Al desmontar, `ctx.revert()` limpia todo de golpe. Sin esto, ScrollTriggers huérfanos sobreviven cambios de ruta y causan leaks.

### Polling por secciones lazy-loaded

Si las secciones se cargan con `next/dynamic` o `React.lazy`, su DOM no existe al montar el wrapper. El polling espera hasta 4 segundos a que todas aparezcan; si no, monta lo que haya. Alternativa más moderna: `MutationObserver` o callbacks de `onLoad` de cada sección.

### `data-background` en body

Cada vez que se entra a modo negro, se setea `document.body.setAttribute("data-background", "black")`. Otros componentes (navbar, floating buttons, text overlays) pueden escuchar este attr via:

- CSS: `body[data-background="black"] .navbar { color: white }`
- JS: `MutationObserver` sobre `attributes` de body.
- React: componente que expone `const mode = useBodyAttr("data-background")`.

Útil para sincronizar **colores de UI secundaria** con el modo de fondo.

### Imagen + gradient + overlay stack

```
<div fixed z=0>
  <Image fill />                      // foto/ilustración
  <div gradient radial orange />      // glow decorativo
  <div gradient vertical fade />      // legibilidad sobre contenido
</div>
```

Tres capas apiladas producen profundidad sin photoshop. El overlay oscurece más abajo para que texto blanco quede legible incluso sobre zonas claras de la imagen.

## Adaptación a otro proyecto

### 1. Copiar el componente

Renombrar el componente a algo significativo para tu proyecto (`GlobalBackgroundLayer`, `PageBackdrop`, etc.).

### 2. Ajustar la imagen y gradients

- Reemplazar `/assets/backgrounds/velion-bg-test.png` por tu imagen.
- Ajustar los stops de `BG_STYLE_*` y `OVERLAY_*` al lenguaje visual de tu marca.
- Si no querés tema dark/light, eliminar `useTheme` y dejar solo una versión.

### 3. Editar los IDs

Los IDs de sección son contractuales entre el wrapper y las secciones. Cambiar ambos lados.

### 4. Tunear los triggers

`start: "top 65%"`, `end: "bottom 35%"`, etc. — ajustar según la densidad de contenido de tus secciones. `"top 65%"` significa "dispara cuando el top del trigger llegue al 65% de viewport desde arriba".

### 5. Si hay secciones con pin/ScrollTrigger propios

**Cuidado**: secciones con `pin: true` expanden su altura con `pin-spacer`, rompen los cálculos de `endTrigger` de este patrón. En ese caso:
- Usar triggers independientes (uno por sección) con solo `start` y callbacks `onEnter/onEnterBack/onLeaveBack`, sin `endTrigger`.
- Escuchar un evento custom emitido por el hijo cuando termina de montar su pin, y llamar `ScrollTrigger.refresh()` desde el wrapper para recalcular posiciones.

### 6. Next.js App Router

El componente es `"use client"`. No podés ponerlo en un Server Component. Importarlo dentro de otro Client Component o usar `next/dynamic` con `ssr: false` si necesitás que no haga SSR.

### 7. Performance

- La imagen de fondo usa `priority` y `quality={85}` — ajustar para tu imagen.
- `transform-gpu` en el div promueve al fondo a su propia layer de composición.
- Los ScrollTriggers son baratos pero si tenés 20+ secciones, considerar refactor a un solo trigger con `onUpdate` y mapeo por ranges.

## Reduced motion

El patrón no respeta `prefers-reduced-motion` out of the box. Para agregar:

```tsx
const mm = gsap.matchMedia()
mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    (context) => {
        const { reduceMotion } = context.conditions!
        const duration = reduceMotion ? 0 : 0.8
        // ... usar duration en todos los fadeTo
    }
)
```

O simplemente setear `opacity: 1` siempre y no crear ScrollTriggers si `matchMedia('(prefers-reduced-motion: reduce)').matches`.

## Troubleshooting

**El fondo nunca cambia**: verificar que los IDs de las secciones coincidan exactamente. Abrir DevTools, scrollear, y mirar si `document.body` recibe `data-background="black"`.

**Salta bruscamente sin fade**: `fadeTo` no está cancelando el tween anterior, o hay otro `gsap.set(bg, { opacity: ... })` por fuera pisando la animación.

**Rompe con pin en una sección hija**: ver sección "Si hay secciones con pin/ScrollTrigger propios" arriba.

**Se rompe al navegar back y volver**: falta `ctx.revert()` en cleanup, ScrollTriggers duplicados. O el polling dispara múltiples `initTriggers`. Asegurarse que el cleanup limpia `setInterval` y el contexto.

**El fade va bien abajo pero feo arriba (scroll up)**: el trigger único con `endTrigger` maneja ambas direcciones con `onLeave/onLeaveBack`. Si se usa patrón de dos triggers separados, necesitás callbacks simétricos (`onEnter`+`onEnterBack` y `onLeave`+`onLeaveBack`) en ambos.

## Referencias

- GSAP ScrollTrigger docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- `gsap.context`: https://gsap.com/docs/v3/GSAP/gsap.context()
- GSAP matchMedia: https://gsap.com/docs/v3/GSAP/gsap.matchMedia()
