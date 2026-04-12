# About Page — Nuevas secciones

**Fecha:** 2026-04-09
**Autor:** Jean + Claude
**Branch:** `feature/about-sections`

## Contexto

La pagina de About (`/nosotros`) actualmente solo tiene Hero + Bento Grid. Necesita las secciones restantes para comunicar la identidad, filosofia y capacidades de Velion como estudio premium de desarrollo y marketing.

## Secciones a implementar

### Orden final de la pagina

1. **AboutBackground** (existe, se mantiene)
2. **AboutHero** (existe, se mantiene)
3. **AboutBento** (existe, se mantiene)
4. **AboutManifesto** (NUEVO — reescribir desde cero)
5. **AboutVision** (NUEVO — reescribir desde cero)
6. **AboutAchievements** (NUEVO — reescribir desde cero)
7. **AboutCTA** (NUEVO — reescribir desde cero)

---

## Seccion 4: AboutManifesto

**Archivo:** `src/components/sections/about/about-manifesto.tsx`

### Concepto
Pantalla completa oscura. Texto teleprompter cinematografico que revela una palabra a la vez en el centro. Al completar la frase, las palabras explotan en 3D (se dispersan con translateZ y rotateX/Y aleatorios). Detras se revelan 3 tarjetas de valores que flotan en perspectiva 3D.

### Contenido
- **Eyebrow:** "NUESTRO ADN"
- **Frase manifiesto:** "No escribimos código. Escribimos destinos."
- **Valores:**
  1. Vision — "Vemos más allá del brief"
  2. Precision — "Cada píxel es una decisión"
  3. Squad — "Tu equipo, no tu proveedor"

### Animacion GSAP 3D
- Word-by-word reveal: cada palabra aparece en el centro con `opacity: 0 → 1`, stagger
- Explosion: al completar, cada palabra se dispersa con valores aleatorios de `rotateX(-60 a 60)`, `rotateY(-60 a 60)`, `translateZ(200-600px)`, `opacity → 0`
- Container: `perspective: 1000px`, `transform-style: preserve-3d`
- Cards de valores: entran desde `rotateY(-15°, 0°, 15°)` con `translateZ` diferentes
- Al scrollear, se alinean en fila horizontal
- Hover: tilt 3D interactivo (rotateX/Y segun posicion del mouse en la card)
- Glow radial `#ff5500` detras del texto
- ScrollTrigger con `scrub` para todas las animaciones

### Responsive
- Mobile: texto mas chico, sin explosion (solo fade), cards en columna vertical
- Tablet: explosion reducida, cards 3 en fila
- Desktop: efecto completo

---

## Seccion 5: AboutVision

**Archivo:** `src/components/sections/about/about-vision.tsx`

### Concepto
Dos paneles grandes lado a lado que se revelan como un "libro abierto" en 3D. El panel izquierdo rota desde `rotateY(-90deg)` y el derecho desde `rotateY(90deg)`.

### Contenido
- **Eyebrow:** "NUESTRA BRUJULA"
- **Vision** (panel izquierdo): "Ser el estudio de referencia en Latinoamérica para productos digitales que trascienden."
- **Mision** (panel derecho): "Diseñar y construir experiencias digitales que no solo funcionan — dominan."

### Animacion GSAP 3D
- Container: `perspective: 1200px`, `transform-style: preserve-3d`
- Panel Vision: `rotateY(-90deg)` → `rotateY(0)` con ScrollTrigger scrub
- Panel Mision: `rotateY(90deg)` → `rotateY(0)` con scrub, delay vs Vision
- Icono grande semi-transparente de fondo en cada panel (ojo/cohete)
- Al scrollear pasado: paneles se alejan `translateZ(-200px)` y opacity → 0.3

### Responsive
- Mobile: paneles stacked verticalmente, rotacion solo en X (no Y)
- Tablet: paneles lado a lado, rotacion reducida (45° en vez de 90°)
- Desktop: efecto completo 90°

---

## Seccion 6: AboutAchievements

**Archivo:** `src/components/sections/about/about-achievements.tsx`

### Concepto
4 contadores gigantes que emergen del fondo 3D y vuelan hacia la camara al scrollear.

### Contenido
- **Eyebrow:** "IMPACTO"
- **Metricas:**
  1. 24+ Proyectos Entregados
  2. 15+ Tecnologias
  3. 4 Miembros del Equipo
  4. 99.9% Uptime

### Animacion GSAP 3D
- Cada numero: `translateZ(-500px) rotateX(30deg)` → `translateZ(0) rotateX(0)` con scrub
- Stagger 0.15s entre numeros
- Counter animado de 0 al valor final con easing
- Glow `#ff5500` detras de cada numero al aterrizar
- Gradiente radial sutil de fondo

### Responsive
- Mobile: stack vertical, translateZ reducido (-200px)
- Tablet: 2x2 grid
- Desktop: 4 columnas

---

## Seccion 7: AboutCTA

**Archivo:** `src/components/sections/about/about-cta.tsx`

### Concepto
Full-width con gradiente mesh animado. Zoom-in al scrollear (`scale(0.9)` → `scale(1)`) con perspectiva.

### Contenido
- **Titulo:** "¿Listo para construir algo que *recordarán*?" (accent italic naranja en "recordarán")
- **Boton:** "Iniciar tu proyecto" → `/contacto`
- **Sub-texto:** "Sin contratos largos. Sin sorpresas. Solo resultados."

### Animacion GSAP 3D
- Container: zoom-in `scale(0.9, 0.9)` → `scale(1, 1)` con scrub
- Titulo: clip-path reveal de abajo hacia arriba
- Boton: MagneticButton (reutilizar componente existente)
- Fondo: gradiente mesh animado o radial gradient con glow

### Responsive
- Mismo efecto en todos los breakpoints, solo ajustar font sizes

---

## Patron visual compartido (subtitulos)

Todas las secciones usan el patron del home:
```tsx
<div className="flex items-center gap-3 mb-5">
  <div className="w-5 h-[1px] bg-[#ff5500]" />
  <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
    {eyebrow}
  </span>
</div>
```

## Tecnologias
- GSAP 3 + ScrollTrigger (ya instalado)
- SplitText plugin (ya instalado)
- Framer Motion solo para el MagneticButton (ya existe)
- Lenis smooth scroll (ya configurado, ScrollTrigger sincronizado via scrollerProxy)

## Archivos a modificar
- `src/app/[locale]/(public)/nosotros/page.tsx` — agregar las nuevas secciones
- `src/components/sections/about/about-manifesto.tsx` — reescribir
- `src/components/sections/about/about-vision.tsx` — reescribir
- `src/components/sections/about/about-achievements.tsx` — reescribir
- `src/components/sections/about/about-cta.tsx` — reescribir
- `messages/es.json` — agregar traducciones About
- `messages/en.json` — agregar traducciones About

## Verificacion
- `pnpm build` sin errores
- Visual: revisar cada seccion en Mac (1470px) y mobile
- Animaciones: verificar que funcionan con Lenis (ScrollTrigger pin/scrub)
- Responsive: verificar en 375px, 768px, 1200px, 1470px, 1920px
