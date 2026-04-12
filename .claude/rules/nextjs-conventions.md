---
paths:
  - "src/app/**/*.{ts,tsx}"
  - "src/middleware.ts"
  - "next.config.ts"
---

# Convenciones Next.js 15 App Router

## APIs async (Next.js 15+)

`params`, `searchParams`, `cookies()` y `headers()` son async. Siempre await:

```tsx
// Pages y layouts
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
}

// Route handlers
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
}

// searchParams
type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ query?: string }>
}

// Componentes no-async: usar React.use()
import { use } from 'react'
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
}

// cookies y headers
const cookieStore = await cookies()
const headersList = await headers()
```

## RSC boundaries

### Componentes async = Server Components
No se puede usar `'use client'` + `async function`. Fetch en el Server Component padre, pasar datos como props.

### Props serializables
Props de Server → Client deben ser JSON-serializables:

| Tipo | Valido? | Fix |
|------|---------|-----|
| `string/number/boolean` | Si | — |
| Plain objects/arrays | Si | — |
| Server Actions (`'use server'`) | Si | — |
| Functions `() => {}` | No | Definir en el client component |
| `new Date()` | No | Usar `.toISOString()` |
| `Map`, `Set` | No | `Object.fromEntries()`, `Array.from()` |
| Class instances | No | Pasar plain object |

## Directivas

- `'use client'` — Para hooks, event handlers, browser APIs
- `'use server'` — Marca funciones como Server Actions (se pueden pasar a client components)
- `'use cache'` — Caching de Next.js (requiere config)

## Data fetching — arbol de decision

```
Necesitas datos?
├── Desde Server Component? → Fetch directo (sin API)
├── Desde Client Component?
│   ├── Mutacion? → Server Action
│   └── Lectura? → Pasar desde Server Component padre, o Route Handler
└── Webhook/API externa? → Route Handler
```

## Error handling

- `error.tsx` — Captura errores del segmento (DEBE ser client component)
- `global-error.tsx` — Errores en root layout (debe incluir `<html>` y `<body>`)
- `not-found.tsx` — Pagina 404
- `loading.tsx` — UI de loading automatica con Suspense

### NO envolver navigation APIs en try-catch

`redirect()`, `notFound()`, `forbidden()`, `unauthorized()` lanzan errores especiales que Next.js maneja. Si hay try-catch, usar `unstable_rethrow()`:

```tsx
import { unstable_rethrow } from 'next/navigation'

try {
  // ... logica
  redirect('/success')
} catch (error) {
  unstable_rethrow(error) // Re-lanza errores internos de Next.js
  return { error: 'Something went wrong' }
}
```

O mejor: mover el redirect fuera del try-catch:

```tsx
let result
try {
  result = await doSomething()
} catch (error) {
  return { error: 'Failed' }
}
redirect(`/success/${result.id}`) // Fuera del try-catch
```

## Hydration — causas comunes y fixes

| Causa | Fix |
|-------|-----|
| Browser APIs (`window`, `localStorage`) | Client component con `useState` + `useEffect` |
| `new Date().toLocaleString()` | Renderizar solo en client |
| `Math.random()` | Usar `useId()` |
| HTML invalido (`<p><div>`) | Corregir nesting |
| Third-party scripts | Usar `next/script` con `afterInteractive` |

## Metadata

```tsx
// Estatica
export const metadata: Metadata = { title: '...', description: '...' }

// Dinamica
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return { title: '...' }
}
```

## Imagenes y fuentes

- Siempre `next/image` en vez de `<img>`. Configurar `sizes` para responsive. `priority` para LCP.
- Fuentes via `next/font` con integracion Tailwind (este proyecto ya las tiene configuradas).
