---
paths:
  - "prisma/schema.prisma"
  - "src/lib/actions/**/*.ts"
  - "src/lib/prisma/**/*.ts"
  - "src/lib/supabase/**/*.ts"
  - "database/**/*.sql"
---

# Supabase & Postgres

## Prisma en este proyecto

- Schema en `prisma/schema.prisma`, cliente en `src/generated/prisma`
- Tras cambios: `pnpm dlx prisma generate` + `pnpm dlx prisma migrate dev --name <name>`
- Usa adaptador PrismaPg para Supabase PostgreSQL

## Supabase Auth — que cliente usar

| Contexto | Importar de | Notas |
|----------|-------------|-------|
| Server Components / Actions | `@/lib/supabase/server` | `createClient()` |
| Client Components | `@/lib/supabase/client` | `createClient()` |
| Operaciones admin (bypass RLS) | `@/lib/supabase/admin` | `createAdminClient()` — solo server |
| Middleware | `@/lib/supabase/middleware` | Refresca sesion automaticamente |

## Server Actions — SIEMPRE autenticar

Server Actions son endpoints publicos. Validar auth dentro de cada action:

```typescript
'use server'
async function updateTicket(data: FormData) {
  const profile = await requireClient() // SIEMPRE primero
  // ... mutacion
}
```

## Indices — reglas criticas

### Indexar columnas de WHERE y JOIN (CRITICAL)
Queries sin indice causan full table scan. En tablas grandes es 100-1000x mas lento:

```sql
-- Crear indices en columnas filtradas frecuentemente
create index orders_customer_id_idx on orders (customer_id);
```

### Indexar foreign keys (HIGH)
Postgres NO indexa FK automaticamente. Sin indice, JOINs y CASCADE son lentos:

```sql
create index orders_customer_id_idx on orders (customer_id);
```

El schema Prisma de este proyecto usa `@@index` — verificar que las queries frecuentes tengan indices.

### Indices compuestos para multi-columna (HIGH)
Columnas de igualdad primero, rango despues:

```sql
-- status (=) antes de created_at (>)
create index orders_status_created_idx on orders (status, created_at);
```

### Indices parciales para queries filtradas (HIGH)
Solo indexar filas relevantes:

```sql
-- Solo tickets abiertos
create index tickets_open_idx on tickets (created_at) where status = 'open';
```

## Evitar N+1 queries (MEDIUM-HIGH)

```sql
-- MAL: 1 query + N queries en loop
select id from users where active = true;
-- for each: select * from orders where user_id = ?

-- BIEN: 1 query con JOIN
select u.id, u.name, o.*
from users u
left join orders o on o.user_id = u.id
where u.active = true;
```

En Prisma, usar `include` o `select` con relaciones en vez de queries separadas.

## Paginacion — cursor en vez de offset

OFFSET escanea todas las filas saltadas. Cursor es O(1):

```typescript
// Prisma cursor-based
const results = await prisma.ticket.findMany({
  take: 20,
  cursor: lastId ? { id: lastId } : undefined,
  skip: lastId ? 1 : 0,
  orderBy: { created_at: 'desc' },
})
```

## RLS (Row Level Security)

- Policies se gestionan en Supabase, no en Prisma
- El admin client bypasea RLS — usar solo en server
- Envolver `auth.uid()` en `(select auth.uid())` para que se llame 1 vez, no por fila:

```sql
-- MAL: auth.uid() se llama por cada fila
create policy orders_policy on orders using (auth.uid() = user_id);

-- BIEN: se cachea, 100x+ mas rapido en tablas grandes
create policy orders_policy on orders using ((select auth.uid()) = user_id);
```

## Tipos de datos correctos

| Uso | Tipo correcto | Evitar |
|-----|---------------|--------|
| IDs | `bigint identity` o UUID | `serial` (legacy) |
| Strings | `text` | `varchar(n)` sin necesidad |
| Timestamps | `timestamptz` | `timestamp` sin timezone |
| Dinero | `numeric(10,2)` | `float` |
| Booleanos | `boolean` | `varchar(5)` |

## Transacciones cortas

No hacer llamadas HTTP o procesos largos dentro de transacciones. Adquirir locks solo para la operacion minima:

```typescript
// Validar y llamar APIs FUERA de la transaccion
const paymentResult = await stripe.charges.create(...)

// Transaccion solo para el update
await prisma.$transaction(async (tx) => {
  await tx.invoice.update({ where: { id }, data: { status: 'paid' } })
})
```
