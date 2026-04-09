---
paths:
  - "src/components/motion/**/*.{ts,tsx}"
  - "src/components/sections/**/*.{ts,tsx}"
  - "src/app/**/page.tsx"
---

# Animaciones GSAP

## Core tween methods

- `gsap.to(targets, vars)` — Anima del estado actual a vars (mas comun)
- `gsap.from(targets, vars)` — Anima desde vars al estado actual (entradas)
- `gsap.fromTo(targets, fromVars, toVars)` — Inicio y fin explicitos
- `gsap.set(targets, vars)` — Aplicar inmediatamente (duration 0)

## Vars comunes

- `duration` — Segundos (default 0.5)
- `delay` — Segundos antes de iniciar
- `ease` — `"power1.out"` (default), `"power3.inOut"`, `"back.out(1.7)"`, `"elastic.out(1, 0.3)"`, `"none"`
- `stagger` — Numero (`0.1`) u objeto: `{ amount: 0.3, from: "center" }`, `{ each: 0.1, from: "random" }`
- `overwrite` — `false` (default), `true`, o `"auto"`
- `repeat` — Numero o `-1` para infinito. `yoyo: true` para alternar
- `onComplete`, `onStart`, `onUpdate` — Callbacks
- `immediateRender` — Default `true` para from/fromTo. Poner `false` en tweens posteriores que apunten a la misma propiedad

## Transform aliases (preferir sobre CSS transform)

| GSAP | CSS equivalente |
|------|-----------------|
| `x`, `y`, `z` | translateX/Y/Z (px) |
| `xPercent`, `yPercent` | translateX/Y en % |
| `scale`, `scaleX`, `scaleY` | scale |
| `rotation` | rotate (deg) |
| `rotationX`, `rotationY` | 3D rotate |
| `skewX`, `skewY` | skew |
| `transformOrigin` | transform-origin |

- **autoAlpha** — Preferir sobre `opacity`. En 0 tambien aplica `visibility: hidden` (no bloquea clicks)
- **clearProps** — `"all"` para quitar estilos inline al completar
- Valores relativos: `x: "+=20"`, `rotation: "-=30"`
- Rotacion direccional: `rotation: "360_cw"`, `"_short"`, `"_ccw"`

## Uso en React

Siempre usar `useGSAP` (de `@gsap/react`), NO useEffect:

```tsx
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function Component() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.element', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
    })
  }, { scope: containerRef }) // Scope limita selectores al contenedor

  return <div ref={containerRef}>...</div>
}
```

`useGSAP` limpia automaticamente al desmontar. No hacer cleanup manual.

## Responsive y accesibilidad con matchMedia

```tsx
useGSAP(() => {
  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: '(min-width: 768px)',
      isMobile: '(max-width: 767px)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions!
      gsap.to('.box', {
        rotation: isDesktop ? 360 : 180,
        duration: reduceMotion ? 0 : 2, // Sin animacion si prefiere reducir movimiento
      })
    }
  )
})
```

## Function-based values

```javascript
gsap.to('.item', {
  x: (i, target, targets) => i * 50, // Cada item se mueve mas
  stagger: 0.1,
})
```

## Reglas

- Scope siempre con ref para limitar selectores al componente
- NO animar propiedades de layout (width, height, top, left) — usar transforms (x, y, scale)
- Este proyecto usa Lenis para smooth scroll — compatible con GSAP ScrollTrigger
- Preferir timelines sobre encadenar con `delay`
- Almacenar return de tweens cuando se necesite controlar playback: `tween.pause()`, `.play()`, `.reverse()`, `.kill()`
- No usar `svgOrigin` y `transformOrigin` juntos en el mismo elemento SVG
