# Code Review Summary

Revisión del código siguiendo las convenciones del proyecto (TypeScript, Next.js 14 App Router, React, Tailwind, Radix/Shadcn).

---

## Estructura y organización

- **App Router:** Uso correcto de `[locale]`, layout público y página principal. Server Components en layout y page; client solo donde hace falta (Hero, Services, Navbar por hooks/context).
- **Separación:** `hero-client.tsx` y `services-client.tsx` encapsulan `dynamic(..., { ssr: false })` en componentes cliente; `navbar-client.tsx` igual para la navbar. Buena separación para evitar "useContext/useRef of null" en SSR.
- **Nomenclatura:** Archivos en kebab-case; exportaciones nominadas en secciones y layout. Constantes en MAYÚSCULAS donde aplica (`SCROLL_THRESHOLD_*`, `NAVBAR_LIGHT_THRESHOLD`, `CARD_KEYS`).
- **Convención de componentes:** Uso de `function` en la mayoría de los componentes (Hero, Process, Empathy, etc.). El `Button` de UI usa `forwardRef` (patrón habitual en Shadcn).

---

## Bugs y casos borde

### Corregido en esta revisión

1. **Navbar – botón menú móvil:** Añadidos `type="button"`, `aria-label` (“Abrir menú” / “Cerrar menú”) y `aria-expanded={mobileMenuOpen}` para accesibilidad.
2. **Process – keys en lista:** Sustituido `key={index}` por `key={\`${step.mainHeading}-${index}\`}` para una key más estable en la lista de pasos.

### Sin cambios (aceptable o por diseño)

- **Hero / Navbar – CTAs:** “Iniciar Proyecto” y “Agendar llamada” son `<Button>` sin `href` ni `onClick`; asumido como placeholders hasta conectar rutas o modales.
- **IntersectionObserver (Navbar):** El cleanup del `useEffect` (interval + observer) está bien: cuando `setup()` tiene éxito desde el interval, `observer` se asigna en el closure y el return hace `observer?.disconnect()` correctamente.
- **Error boundaries:** Existen `error.tsx` (ruta) y `global-error.tsx` (raíz); mensajes en español y botón “Reintentar” adecuados.

---

## Legibilidad y mantenibilidad

- **Early returns / guardas:** Process hace `if (!sectionRef.current || !contentRef.current) return` antes de GSAP; buenas prácticas.
- **Constantes:** Umbrales de scroll y de navbar en constantes con nombres claros; gradientes largos en Process construidos con array y `.join(", ")` para legibilidad.
- **Comentarios:** Comentarios útiles en Hero (gradiente VELION, marca de agua) y en Services (visuales). Algunos bloques de gradiente en Process/empathy podrían documentar la intención (ej. “transición a negro”) en una línea.

---

## Convenciones del proyecto

### Cumplimiento

- TypeScript en uso; sin `any` en los archivos revisados.
- Interfaces/const para datos (ej. `steps` con `t.raw("steps") as Array<...>`).
- Tailwind utility-first; `cn()` y CVA en `Button`.
- Mobile-first en clases (sm:, md:, lg:).
- `aria-labelledby` en secciones (Process, Empathy); `id` en headings correspondientes.
- Sin punto y coma; estilo consistente.

### Sugerencias

- **Formularios:** Si más adelante se añaden formularios (contacto, etc.), usar Zod + `useActionState` / server actions según las reglas del proyecto.
- **Imágenes decorativas:** En Hero y Empathy, `alt=""` en imágenes de fondo es correcto para que se consideren decorativas.

---

## Recomendaciones

### Crítico (corregido)

- Ninguno pendiente; ajustes de accesibilidad y keys aplicados.

### Sugerencias (opcionales)

1. **CTAs Hero / Navbar:** Cuando se definan destinos (ej. `/contacto` o modal), convertir en `<Link>` o añadir `onClick` para evitar botones que no hacen nada en producción.
2. **Traducciones del menú móvil:** `aria-label` del botón menú está en español; si hay soporte EN, considerar `t("openMenu")` / `t("closeMenu")` en mensajes de Navbar.
3. **theme-toggle.tsx:** Ya no se usa en la navbar; se puede eliminar o dejar por si se reutiliza en otra parte (ej. footer o ajustes).

### Nice to have

- **Suspense:** Envolver `<HeroClient />` y/o `<ServicesClient />` en `<Suspense fallback={...}>` si se quiere un fallback único además del `loading` del dynamic.
- **JSDoc:** Añadir JSDoc en funciones como `setup()` del observer en Navbar o en los componentes de sección exportados para mejor IntelliSense.
- **LenisProvider:** Ya hace cleanup de ScrollTrigger y Lenis en el `useEffect`; sin cambios necesarios.

---

## Resumen

El código está bien estructurado, con separación clara entre Server y Client Components y uso correcto de dynamic import para evitar hidratación con next-themes/Framer Motion. Se han aplicado mejoras de accesibilidad (navbar móvil) y de listas (keys en Process). No se han detectado vulnerabilidades ni violaciones de tipo; las sugerencias son mejoras opcionales de UX, i18n y limpieza de código.
