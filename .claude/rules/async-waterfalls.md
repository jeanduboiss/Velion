---
paths:
  - "src/lib/actions/**/*.ts"
  - "src/app/api/**/*.ts"
  - "src/app/**/*.tsx"
---

# Eliminar waterfalls async (CRITICAL)

## Promise.all() para operaciones independientes

Cuando varias operaciones async no dependen entre si, ejecutarlas en paralelo:

```typescript
// MAL — secuencial, 3 round trips
const user = await fetchUser()
const posts = await fetchPosts()
const comments = await fetchComments()

// BIEN — paralelo, 1 round trip
const [user, posts, comments] = await Promise.all([
  fetchUser(),
  fetchPosts(),
  fetchComments()
])
```

## Diferir await hasta que se necesite

Mover el `await` al branch donde realmente se usa:

```typescript
// MAL — bloquea ambos paths
async function handleRequest(userId: string, skip: boolean) {
  const data = await fetchData(userId)
  if (skip) return { skipped: true }
  return process(data)
}

// BIEN — solo bloquea cuando es necesario
async function handleRequest(userId: string, skip: boolean) {
  if (skip) return { skipped: true }
  const data = await fetchData(userId)
  return process(data)
}
```

## Condiciones baratas antes de await

Si hay una condicion sincrona barata, evaluarla antes del await:

```typescript
// MAL
const flag = await getFlag()
if (flag && cheapCondition) { /* ... */ }

// BIEN
if (cheapCondition) {
  const flag = await getFlag()
  if (flag) { /* ... */ }
}
```

## En API routes y Server Actions: iniciar promesas temprano, await tarde

```typescript
export async function GET(request: Request) {
  const sessionPromise = auth()
  const configPromise = fetchConfig()
  const session = await sessionPromise
  const [config, data] = await Promise.all([
    configPromise,
    fetchData(session.user.id)
  ])
  return Response.json({ data, config })
}
```

## Suspense boundaries para streaming

En vez de bloquear toda la pagina esperando datos, usar Suspense para mostrar el layout inmediatamente:

```tsx
// MAL — bloquea toda la pagina
async function Page() {
  const data = await fetchData()
  return (
    <div>
      <Sidebar />
      <DataDisplay data={data} />
      <Footer />
    </div>
  )
}

// BIEN — layout se muestra inmediatamente
function Page() {
  return (
    <div>
      <Sidebar />
      <Suspense fallback={<Skeleton />}>
        <DataDisplay />
      </Suspense>
      <Footer />
    </div>
  )
}

async function DataDisplay() {
  const data = await fetchData()
  return <div>{data.content}</div>
}
```
