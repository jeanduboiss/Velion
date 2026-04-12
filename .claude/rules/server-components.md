---
paths:
  - "src/app/**/*.tsx"
  - "src/lib/actions/**/*.ts"
  - "src/app/api/**/*.ts"
---

# Server Components y Server Actions (HIGH)

## Autenticar Server Actions como API routes

Los Server Actions son endpoints publicos. Siempre validar auth dentro de cada action:

```typescript
'use server'
async function updateProfile(data: FormData) {
  const profile = await requireClient() // Siempre autenticar
  // ... logica
}
```

## React.cache() para deduplicacion por request

Usar `React.cache()` para evitar queries duplicados en un mismo request. Este proyecto ya lo usa en `getCurrentUserProfile()` — seguir el mismo patron:

```typescript
import { cache } from 'react'

export const getProject = cache(async (id: string) => {
  return prisma.clientProject.findUnique({ where: { id } })
})
```

Pasar argumentos primitivos (no objetos inline) para que el cache funcione.

## Minimizar serializacion RSC -> Client

Solo pasar los campos que el componente cliente realmente necesita:

```tsx
// MAL — serializa todo el objeto
<ClientComponent project={project} />

// BIEN — solo lo necesario
<ClientComponent
  name={project.project_name}
  status={project.status}
/>
```

## Paralelizar fetches con composicion

Reestructurar componentes para que los fetches corran en paralelo como siblings:

```tsx
// MAL — secuencial
async function Dashboard() {
  const stats = await getStats()
  const tickets = await getTickets()
  return <div>...</div>
}

// BIEN — paralelo via composicion
function Dashboard() {
  return (
    <div>
      <Suspense fallback={<Skeleton />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <TicketList />
      </Suspense>
    </div>
  )
}
```

## after() para operaciones no bloqueantes

Usar `after()` de Next.js para logging, analytics y notificaciones que no deben bloquear la respuesta:

```typescript
import { after } from 'next/server'

export async function POST(request: Request) {
  const result = await processAction()
  
  after(async () => {
    await logAudit({ action: 'create', entity: result.id })
  })

  return Response.json(result)
}
```

## No usar estado mutable a nivel de modulo

En RSC/SSR, los renders pueden correr concurrentemente. No guardar datos de request en variables de modulo:

```typescript
// MAL — race conditions entre requests
let currentUser: User | null = null

// BIEN — pasar por props o usar React.cache()
```

## Hoistear I/O estatico a nivel de modulo

Assets estaticos (fuentes, logos, configs) se cargan una vez al inicializar el modulo:

```typescript
// BIEN — se ejecuta una vez
const logoBuffer = readFileSync('./public/logo.svg')

export function handler() {
  return new Response(logoBuffer)
}
```
