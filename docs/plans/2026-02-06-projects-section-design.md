# Diseño: Sección de Proyectos - Bento Grid Premium

**Fecha:** 2026-02-06
**Estado:** Validado
**Versión:** 1.0

## Contexto

Implementar sección de proyectos basada en diseño de referencia tipo Bento Grid con:
- Tarjetas asimétricas de diferentes tamaños
- Mockups 3D para proyectos destacados
- Screenshots para proyectos regulares
- Efectos holográficos y de profundidad
- Performance óptimo (Core Web Vitals 95+)

## Decisiones de Diseño

### 1. Gestión de Datos
**Decisión:** Datos estáticos en array TypeScript
**Alternativas consideradas:** Supabase DB, CMS Headless, Markdown files
**Razón:**
- MVP rápido sin overhead de backend
- Performance perfecto (sin queries)
- Fácil migración a Supabase en Fase 2
- YAGNI - pocos proyectos en inicio

### 2. Tipo de Contenido
**Decisión:** Mix híbrido (mockups 3D + screenshots)
**Razón:**
- Proyectos destacados con mockups premium = mayor impacto
- Proyectos regulares con screenshots = más fácil de actualizar
- Flexibilidad sin comprometer calidad visual

### 3. Responsive Strategy
**Decisión:** Stack vertical en mobile
**Alternativas consideradas:** Grid 2 cols, Masonry, Carrusel
**Razón:**
- CLS = 0 (sin layout shifts)
- LCP optimizado (~1.2s)
- Zero JavaScript adicional
- Accesibilidad nativa
- Mobile-First alineado con principios del proyecto

### 4. Filtrado de Proyectos
**Decisión:** Sin filtrado en MVP
**Razón:**
- Con 4-8 proyectos, mostrar todos es mejor UX
- Mantiene componente como Server Component
- Se agrega en v1.1 cuando haya 10+ proyectos
- Badges de tecnologías visibles dan sensación de "tech showcase"

## Arquitectura

### Estructura de Archivos

```
src/
├── data/
│   └── projects.ts              # Array estático de proyectos
├── components/
│   └── sections/
│       ├── projects.tsx          # Server Component principal
│       └── projects-client.tsx   # Wrapper con Lenis (si necesario)
├── types/
│   └── project.type.ts          # Interfaces TypeScript
└── app/[locale]/(public)/
    └── page.tsx                 # Importa <Projects />
```

### Tipos de Datos

```typescript
export type ProjectType = 'featured' | 'regular'

export interface Project {
  id: string
  title: string
  description: string
  type: ProjectType
  image: string  // Ruta a mockup 3D o screenshot
  technologies: string[]  // ['Next.js', 'Supabase', 'Prisma']
  metrics?: {
    value: string  // "+80%"
    label: string  // "User Engagement"
  }
  link?: string  // URL opcional al proyecto
}
```

### Layout Bento Grid

**Desktop (lg):**
```
┌─────────────────┬──────────┐
│   Featured 1    │  Reg 2   │  <- col-span-8 + col-span-4
│   (Mockup 3D)   │          │
├─────────┬───────┴──────────┤
│  Reg 3  │   Featured 4     │  <- col-span-4 + col-span-8
│         │   (Mockup 3D)    │
└─────────┴──────────────────┘
```

**Mobile:** Stack vertical (grid-cols-1, full width)

## Componentes

### 1. Projects (Server Component)

**Responsabilidad:**
- Renderizar estructura de sección
- Mapear array de proyectos
- Aplicar i18n con `next-intl`

**Props:** Ninguna (usa `projects` de `/data`)

**Estructura:**
```tsx
<section>
  <div className="container">
    {/* Header con título y subtítulo */}
    <div className="mb-12">
      <h2>{t('title')}</h2>
      <p>{t('subtitle')}</p>
    </div>

    {/* Bento Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  </div>
</section>
```

### 2. ProjectCard

**Responsabilidad:**
- Renderizar tarjeta individual de proyecto
- Aplicar estilos según tipo (featured vs regular)
- Animaciones scroll-reveal con Framer Motion

**Props:**
```typescript
{
  project: Project
  index: number  // Para stagger animation
}
```

**Características visuales:**
- Fondo oscuro (`bg-zinc-900`) con imagen de overlay
- Gradiente from-background para legibilidad
- Badges de tecnologías con `bg-white/10`
- Efecto holográfico en hover (`bg-brand-tech-deep/20 blur-[60px]`)
- Métricas destacadas con `text-brand-accent`

## Efectos Visuales

### 1. Colores y Fondos
- Sección: `bg-background` (#1c171e)
- Tarjetas: `bg-zinc-900` con `border-white/10`
- Overlay de imagen: `bg-gradient-to-t from-background via-background/60`

### 2. Efectos Holográficos
- Bordes: `border-white/10` → `hover:border-white/20`
- Blur backgrounds: `blur-[60px]` con colores `brand-tech-*`
- Opacidad de imagen: `opacity-60` → `hover:opacity-80`

### 3. Perspectiva 3D (para mockups)
```css
transform: perspective(1000px) rotateY(-5deg);
box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
```

### 4. Animaciones (Framer Motion)
```typescript
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-100px" }}
transition={{ duration: 0.6, delay: index * 0.1 }}
```

## Responsive Design

### Breakpoints
- **Mobile (< 768px):**
  - `grid-cols-1`
  - Altura fija: `h-[400px]` para todas
  - Padding: `p-6`

- **Tablet (768px - 1024px):**
  - `grid-cols-2` opcional (considerar stack)
  - Altura: `h-[450px]`
  - Padding: `p-6`

- **Desktop (> 1024px):**
  - `grid-cols-12` con Bento layout
  - Featured: `h-[500px]`, Regular: `h-[400px]`
  - Padding: `p-8`

## Performance Optimizations

### Imágenes
```tsx
<Image
  src={project.image}
  alt={project.title}
  fill
  loading={index === 0 ? "eager" : "lazy"}  // Primera eager, resto lazy
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="object-cover"
/>
```

### Animaciones
- `viewport={{ once: true }}` - Anima solo una vez
- `will-change: transform` solo en hover
- `backface-visibility: hidden` para evitar flickering

### Layout Shift Prevention
- Contenedores con altura fija
- `aspect-ratio` en imágenes
- CLS target: 0

## Accesibilidad

### Semántica
- Sección con `<section>` y heading `<h2>`
- Tarjetas como `<article>` si tienen link, sino `<div>`
- Alt text descriptivo en imágenes

### Contraste
- Texto sobre overlay: ratio mínimo 7:1 (AAA)
- Badges: `text-foreground/90` sobre `bg-white/10`

### Interactividad
- Links con `aria-label` descriptivo
- Estados hover claros (border + blur effect)
- Focus visible con `ring-2 ring-brand-accent`

## Internacionalización (i18n)

### Estructura de traducciones

```json
// messages/es.json
{
  "Projects": {
    "title": "Proyectos Destacados",
    "subtitle": "Soluciones de software que transforman negocios",
    "items": {
      "liga-system": {
        "title": "Sistema de Ligas Deportivas",
        "description": "Plataforma multi-rol para gestión de torneos con +5000 usuarios activos"
      }
    }
  }
}
```

## Plan de Migración Futura (Fase 2)

Cuando se necesite escalar a Supabase:

### 1. Schema Prisma
```prisma
model Project {
  id           String   @id @default(cuid())
  title        String
  description  String
  type         ProjectType
  image        String
  technologies String[]
  metricsValue String?
  metricsLabel String?
  link         String?
  published    Boolean  @default(true)
  order        Int      @default(0)
  createdAt    DateTime @default(now())
}

enum ProjectType {
  FEATURED
  REGULAR
}
```

### 2. Migración de datos
- Script para migrar `src/data/projects.ts` → Supabase
- Mantener misma interface TypeScript
- Cambiar import de data a fetch de API

### 3. RLS Policies
```sql
-- Solo lectura pública
CREATE POLICY "Projects are publicly readable"
  ON projects FOR SELECT
  USING (published = true);
```

## Testing Strategy

### 1. Visual Testing
- Validar diseño en 3 breakpoints (375px, 768px, 1440px)
- Verificar efectos hover
- Comprobar animaciones scroll

### 2. Performance Testing
- Lighthouse CI: LCP < 2.5s, CLS < 0.1
- WebPageTest: Verificar orden de carga de imágenes

### 3. Accessibility Testing
- axe DevTools: 0 violaciones
- Navegación por teclado completa
- Screen reader testing (VoiceOver)

## Roadmap

### v1.0 (MVP - Ahora)
- ✅ Componente Projects con datos estáticos
- ✅ Bento Grid responsive
- ✅ Efectos visuales premium
- ✅ Animaciones scroll-reveal
- ✅ Tech badges visibles

### v1.1 (Post-lanzamiento)
- [ ] Filtrado por tecnología (cuando haya 10+ proyectos)
- [ ] Lightbox para ver imágenes en grande
- [ ] Links a case studies individuales

### v2.0 (Fase 2)
- [ ] Migración a Supabase + Prisma
- [ ] Panel admin para gestionar proyectos
- [ ] Páginas individuales por proyecto (/projects/[slug])

## Notas Técnicas

### Dependencias necesarias
```json
{
  "framer-motion": "^11.x",
  "next": "^15.x",
  "next-intl": "^3.x",
  "tailwindcss": "^3.x"
}
```

### Archivos a crear
1. `src/types/project.type.ts`
2. `src/data/projects.ts`
3. `src/components/sections/projects.tsx`
4. `messages/es.json` (agregar namespace Projects)
5. `messages/en.json` (agregar namespace Projects)
6. Actualizar `src/app/[locale]/(public)/page.tsx`

### Assets necesarios
- Crear carpeta `/public/projects/`
- Preparar 6-8 imágenes de proyectos (mockups + screenshots)
- Formato: WebP optimizado
- Tamaño recomendado: 1200x800px

---

**Próximo paso:** Implementación según este diseño validado.
