# Code Review Senior: Backend, Performance y Navegacion

Fecha: 2026-04-27  
Alcance: revision estatica de Velion Platform, con foco en backend, lag entre cambios de pagina, rendimiento de App Router, Prisma/Supabase, Server Actions y deuda tecnica visible.  
Restriccion aplicada: no se modifico codigo de aplicacion; este archivo es el unico artefacto generado.

## Resumen Ejecutivo

El proyecto tiene una base razonable: Next.js App Router, Server Components, Prisma, Supabase, `React.cache()` para el perfil actual y algunos usos correctos de `Promise.all`. El problema principal no parece ser un unico bug, sino la suma de trabajo repetido en cada navegacion:

- Middleware consulta Supabase en casi todas las rutas de pagina.
- Layout raiz consulta configuracion en DB y carga providers globales en todo el arbol.
- Dashboard vuelve a consultar Supabase y perfil aunque el middleware ya hizo parte del trabajo.
- Algunas paginas hacen consultas N+1 por proyecto.
- Faltan indices para varias queries que ya existen en el codigo.
- Hay animaciones globales pesadas que aumentan la latencia percibida, incluso cuando el backend responde aceptablemente.
- El typecheck no esta limpio, aunque el lint pase.

Mi lectura senior: primero hay que atacar la latencia base de navegacion y DB. Luego recien optimizar animaciones/UX. Si se empieza por micro-refactors de componentes, se va a invertir tiempo sin resolver el lag real.

## Estado de Verificacion

Comandos ejecutados:

- `pnpm lint`: pasa, pero con muchas advertencias de imports/variables no usadas.
- `pnpm exec tsc --noEmit`: falla.

Errores de typecheck detectados:

- `src/components/animate-ui/components/backgrounds/bubble.tsx`: no resuelve `motion/react`.
- `src/components/ui/accordion.tsx`: no resuelve `@radix-ui/react-accordion`.
- `src/components/ui/tabs.tsx`: no resuelve `@radix-ui/react-tabs`.

Observacion: `package.json` declara esas dependencias, pero `node_modules/@radix-ui` no contiene `react-accordion` ni `react-tabs` en el entorno revisado. Esto puede ser un problema de instalacion local, lockfile, store de pnpm o workspace inconsistente.

## Prioridad P0: Causas Probables del Lag entre Paginas

### 1. Middleware hace round-trip de Supabase en casi todas las rutas

Referencia:

- `src/middleware.ts:39-40`
- `src/lib/supabase/middleware.ts:35-37`

El matcher cubre casi todo lo que no sea API, `_next`, `_vercel` o archivo estatico. Para cada navegacion normal se ejecuta `supabase.auth.getUser()`.

Impacto:

- En paginas publicas, el usuario paga coste de auth aunque no lo necesite.
- En dashboard, se suma al trabajo del layout y de la pagina.
- Si Supabase tiene latencia, se siente como lag al cambiar pagina.

Recomendacion:

- Dividir middleware en fast path publico y protected path.
- Solo llamar `getUser()` en rutas protegidas o en `/auth/login` y `/auth/register`.
- Para rutas publicas, ejecutar solo `next-intl`.
- Medir TTFB antes/despues con un header temporal `Server-Timing`.

### 2. Dashboard duplica validacion de sesion y perfil

Referencia:

- `src/app/[locale]/dashboard/layout.tsx:14-22`
- `src/lib/auth/permissions.ts:13-24`

El layout de dashboard llama `supabase.auth.getUser()` y luego `getCurrentUserProfile()`, que vuelve a crear cliente Supabase y vuelve a llamar `auth.getUser()`. `React.cache()` evita duplicados dentro de `getCurrentUserProfile()`, pero no deduplica el `getUser()` manual del layout.

Impacto:

- Cada navegacion de dashboard puede tener dos llamadas de auth antes de renderizar.
- En paginas hijas, se llama de nuevo `getCurrentUserProfile()`, aunque ahi si se beneficia de cache por request.

Recomendacion:

- Usar solo `getCurrentUserProfile()` en `DashboardLayout`.
- Si no hay profile, redirigir/signOut desde ese resultado.
- Evitar llamadas auth separadas salvo que exista una razon fuerte.

### 3. Layout raiz consulta configuracion en DB para todo el sitio

Referencia:

- `src/app/[locale]/layout.tsx:67-71`
- `src/lib/actions/config.ts:89-95`

`RootLayout` ejecuta `getSiteConfig()` y esta funcion hace `prisma.siteConfiguration.findFirst()`; si no existe, crea la fila. Esto ocurre en el layout mas alto del arbol.

Impacto:

- Toda navegacion RSC queda acoplada a DB.
- Una tabla singleton no deberia bloquear cada pagina.
- La funcion de lectura tiene side effect de escritura (`create`) si no existe config.

Recomendacion:

- Separar lectura pura de bootstrap.
- Cachear `getSiteConfig()` con `unstable_cache` y revalidar en `updateSiteConfig()`.
- Evitar crear configuracion desde el layout. Hacer seed/admin bootstrap.

### 4. Providers globales aumentan coste de hidratacion

Referencia:

- `src/app/[locale]/layout.tsx:81-99`
- `src/components/providers/lenis-provider.tsx:5-11`
- `src/components/loading-screen.tsx:1-5`

El layout raiz mete `NextIntlClientProvider`, `ThemeProvider`, `LenisProvider`, `NuqsAdapter`, `LoadingScreen`, `GlobalBackground`, `Toaster` y `ClarityScript` a nivel global.

Impacto:

- Mas JS en la ruta critica.
- `LenisProvider` importa GSAP, ScrollTrigger y SplitText en el proveedor global.
- `LoadingScreen` importa Framer Motion y monta portal global.
- Aunque parte del provider haga early return, el bundle ya pago imports.

Recomendacion:

- Separar providers publicos y dashboard.
- Cargar Lenis/GSAP solo en layout publico, idealmente dynamic client provider.
- No montar loading screen en dashboard/auth.
- Mantener dashboard lo mas estatico y liviano posible.

## Prioridad P1: Backend y Base de Datos

### 5. Falta de indices para queries existentes

Referencias de schema:

- `prisma/schema.prisma:95-132` `ClientProject`
- `prisma/schema.prisma:245-271` `Ticket`
- `prisma/schema.prisma:274-285` `TicketComment`
- `prisma/schema.prisma:359-386` `Invoice`
- `prisma/schema.prisma:418-451` `EmailCampaign` / `EmailLog`

Queries relevantes:

- Tickets filtran por `status`, `priority`, `category`, `type`, `assigned_to_id`, `created_at`, `project_id`.
- Roadmap ordena por `project_id`, `start_date`, `sort_order`.
- Invoices filtran por `status`, `project_id`, `paid_at`, `created_at`, `invoice_number startsWith`.
- Projects filtran por `client_id`, `is_active`, `clarity_api_token`, ordenan por `project_name` y `updated_at`.
- Audit ordena por `created_at` y filtra por `entity_type`.

Indices faltantes o debiles:

- `ClientProject.client_id`
- `ClientProject.client_id + is_active`
- `ClientProject.is_active + project_name`
- `ClientProject.clarity_api_token`
- `ClientProject.updated_at`
- `Ticket.created_at`
- `Ticket.status + created_at`
- `Ticket.priority + created_at`
- `Ticket.category`
- `Ticket.type`
- `TicketComment.ticket_id`
- `TicketComment.author_id`
- `TicketLabelAssignment.label_id`
- `Invoice.status + paid_at`
- `Invoice.project_id + created_at`
- `Invoice.invoice_number` ya es unique, pero revisar plan para `startsWith`.
- `EmailCampaign.template_id`
- `EmailCampaign.status`
- `EmailLog.created_at`
- `RoadmapItem.project_id + start_date + sort_order`

Recomendacion:

- Crear una migracion dedicada solo a indices.
- Validar con `EXPLAIN ANALYZE` en Supabase antes/despues.
- Priorizar tickets, invoices, projects y audit logs.

### 6. Pagina de tickets cliente hace N+1 por proyecto y duplica carga de proyectos

Referencia:

- `src/app/[locale]/dashboard/tickets/page.tsx:75-90`
- `src/lib/actions/tickets.ts:46-61`
- `src/lib/actions/tickets.ts:112-153`

La pagina llama `getClientProjectsForTickets()` como parte de `Promise.all`, y para usuarios no admin vuelve a llamarla dentro del branch async. Luego ejecuta `getProjectTickets()` por cada proyecto.

Impacto:

- Si un cliente tiene N proyectos, la pagina hace 1 consulta de proyectos duplicada + 2N queries de tickets/count, mas validaciones de acceso por proyecto.
- La paginacion queda incorrecta a nivel global: cada proyecto aplica `skip/take` individualmente y luego se mezclan resultados.
- A mayor cantidad de proyectos, el lag crece linealmente.

Recomendacion:

- Para cliente, construir una sola query con `where: { project: { client_id: profile.id } }`.
- Si se necesita filtrar por proyectos permitidos, usar `project_id: { in: projectIds }` con una sola `findMany` y un solo `count`.
- Eliminar la segunda llamada a `getClientProjectsForTickets()`.

### 7. Roadmap hace N+1 por proyecto

Referencia:

- `src/app/[locale]/dashboard/roadmap/page.tsx:22-29`
- `src/lib/actions/roadmap.ts:8-21`

Primero se obtienen proyectos y luego se llama `getRoadmapItems(p.id)` por cada proyecto. Cada llamada vuelve a validar acceso y consulta DB.

Impacto:

- En clientes con varios proyectos, el coste escala por proyecto.
- Se duplica trabajo de auth/access control.

Recomendacion:

- Crear una action `getRoadmapItemsForProjects(projectIds)` o query unica con `project_id: { in: ... }`.
- Agrupar en memoria por `project_id`.
- Mantener la validacion de ownership una sola vez.

### 8. Numeracion de tickets y facturas usa patrones con riesgo de contencion/concurrencia

Tickets:

- `src/lib/actions/tickets.ts:254-273`

Usa `count + 1` dentro de transaccion serializable. Puede funcionar, pero con concurrencia real genera retries/fallos o contencion por proyecto.

Facturas:

- `src/lib/actions/invoices.ts:9-22`
- `src/lib/actions/invoices.ts:71-88`

Usa `findFirst` por prefijo y calcula siguiente numero antes del `create`. Con dos requests concurrentes, ambos pueden calcular el mismo invoice number y uno fallara por unique constraint.

Recomendacion:

- Para tickets: tabla/counter por proyecto o retry explicito ante conflict.
- Para invoices: secuencia DB, tabla de counters por year, o retry al capturar unique violation.

### 9. Campanas de email bloquean Server Action hasta terminar todos los envios

Referencia:

- `src/lib/actions/email.ts:134-224`

`sendCampaign()` obtiene recipients y envia emails secuencialmente en un `for...of` con `await`. Tambien escribe un log por recipient.

Impacto:

- Para listas medianas/grandes, la request queda abierta demasiado tiempo.
- Riesgo de timeout.
- El usuario percibe la UI congelada.
- Si falla a mitad, el estado queda parcialmente completado.

Recomendacion:

- Mover envio a job/background worker.
- Si no hay queue todavia, procesar en batches con limite de concurrencia y checkpoint.
- Cambiar la action a "enqueue campaign" y refrescar estado por polling.

### 10. Auditoria se documenta como fire-and-forget, pero muchas actions la esperan

Referencia:

- `src/lib/audit.ts:12-16`
- Ejemplo: `src/lib/actions/tickets.ts:275-284`

El comentario dice que audit no bloquea, pero la funcion es async y muchas actions hacen `await logAudit(...)`.

Impacto:

- Cada mutacion paga una escritura extra antes de responder.
- En operaciones masivas, aumenta latencia.

Recomendacion:

- Usar `after()` de Next.js para audit/logging no critico.
- O llamar `void logAudit(...)` solo donde sea aceptable.
- Definir que eventos son criticos y deben bloquear.

### 11. Analytics admin lanza demasiadas queries en paralelo

Referencia:

- `src/lib/actions/stats.ts:160-285`

`getAnalyticsDashboard()` dispara mas de 20 operaciones Prisma en paralelo. Tiene cache de 30s, lo cual ayuda, pero cuando vence cache puede generar picos.

Impacto:

- Puede saturar pool de conexiones.
- Varias queries hacen `findMany` para luego agrupar en Node.
- Si el dashboard admin se visita seguido, cada expiracion pega fuerte.

Recomendacion:

- Reducir query count con agregaciones SQL o `groupBy`.
- Separar widgets en endpoints/cache por seccion.
- Aumentar revalidate si la precision real no necesita 30s.

### 12. Cache de metricas Clarity puede mezclar proyectos

Referencia:

- `src/lib/actions/metrics.ts:158-164`

`unstable_cache` usa key fija `['project-metrics']` y recibe `token, period` como argumentos. En Next, los argumentos suelen formar parte del cache key cuando se invoca la funcion cacheada, pero por seguridad operativa no conviene usar tokens sensibles como dimension implicita ni confiar en una key generica para datos por cliente.

Impacto:

- Riesgo de cache confusa si cambia la semantica o se refactoriza.
- El token de Clarity queda muy cerca de la capa de UI bajo el alias `clarity_project_id`.

Recomendacion:

- Usar una key estable por `projectSlug` o `projectId`, no por token.
- No exponer ni transportar tokens bajo nombres de "project id".
- Separar `clarity_api_token` interno de `clarity_project_id` visible.

## Prioridad P1: Performance de Navegacion y UX

### 13. Loading screen impone 2.3s en primera carga

Referencia:

- `src/components/loading-screen.tsx:33-39`
- `src/components/loading-screen.tsx:58-68`

`MIN_VISIBLE_MS` es 2300ms. Aunque sea solo primera carga por modulo, si hay reloads o navegacion fria el usuario vera una demora artificial.

Impacto:

- Puede confundirse con "backend lag".
- Penaliza percepcion de velocidad.

Recomendacion:

- Reducir o eliminar en entornos autenticados.
- Aplicar solo a landing si es una decision de marca.
- Preferir skeletons reales por seccion.

### 14. Page transition con blur/scale y `mode="wait"`

Referencia:

- `src/components/providers/page-transition-provider.tsx:12-21`

`AnimatePresence mode="wait"` espera salida antes de entrada. El blur + scale de 700ms genera latencia percibida aunque la pagina ya este lista.

Nota: este provider no aparece montado en el layout raiz actual, pero si se usa en alguna rama futura, puede explicar lag de navegacion.

Recomendacion:

- Evitar `mode="wait"` para navegacion principal.
- Reducir duracion a 150-250ms o quitar blur.
- No usar transiciones de pagina en dashboard/productividad.

### 15. Navbar publico se carga sin SSR

Referencia:

- `src/components/layout/navbar-client.tsx:5-8`
- `src/components/layout/navbar.tsx:1-15`

El Navbar completo se importa dinamicamente con `ssr: false`. Esto evita HTML inicial para la nav y retrasa interactividad/visibilidad hasta hidratacion.

Impacto:

- En public pages, header aparece tarde.
- Aumenta sensacion de pagina "pesada".

Recomendacion:

- Separar navbar server/static de menu interactivo.
- SSR del shell visible: logo, links, CTA.
- Hidratar solo menu/animaciones.

### 16. Lenis/GSAP global debe quedar fuera del dashboard

Referencia:

- `src/components/providers/lenis-provider.tsx:5-11`
- `src/components/providers/lenis-provider.tsx:23-31`

El provider desactiva logicamente Lenis en `/dashboard`, pero los imports de Lenis/GSAP/ScrollTrigger/SplitText existen en el modulo client global.

Impacto:

- Bundle e inicializacion mas pesados.
- Riesgo de side effects entre secciones publicas y dashboard.

Recomendacion:

- Montar LenisProvider solo en `src/app/[locale]/(public)/layout.tsx`.
- Dashboard no deberia importar ese provider indirectamente.

## Prioridad P2: Calidad de Codigo y Mantenibilidad

### 17. Archivos cliente demasiado grandes

Ejemplos:

- `src/app/[locale]/dashboard/tickets/tickets-client.tsx`: 1497 lineas.
- `src/components/dashboard/documentation/tab-sections/sections-tab.tsx`: 1035 lineas.
- `src/components/sections/about/about-bento.tsx`: 874 lineas.
- `src/components/ui/sidebar.tsx`: 776 lineas.

Impacto:

- Dificil auditar estado y efectos.
- Mas riesgo de re-renders amplios.
- Menor velocidad de cambio.

Recomendacion:

- Dividir por responsabilidad: data table, filters, detail sheet, bulk actions, dialogs.
- Mantener estado local cerca del subcomponente que lo usa.
- Extraer hooks para acciones asincronas y serializacion.

### 18. Lint permite deuda acumulada

`pnpm lint` pasa, pero hay muchas advertencias de imports/variables sin uso en dashboard, admin, blog, tickets, docs y componentes.

Impacto:

- Ruido permanente: el equipo aprende a ignorar warnings.
- Variables no usadas suelen indicar features incompletas o ramas muertas.

Recomendacion:

- Convertir `no-unused-vars` a error cuando el backlog inicial se limpie.
- Hacer PR pequeño solo de higiene.
- Migrar de `next lint` a ESLint CLI antes de Next 16.

### 19. Typecheck roto

El typecheck falla por modulos no resueltos. Aunque `next build` podria comportarse diferente por `prisma generate`, no deberia aceptarse un repo donde `tsc --noEmit` falla.

Recomendacion:

- Verificar `pnpm install --frozen-lockfile` desde cero.
- Revisar si `pnpm-lock.yaml` y `package.json` estan alineados.
- Agregar script `"typecheck": "tsc --noEmit"`.
- CI debe correr lint + typecheck + build.

### 20. `allowJs: true` y archivo JS pesado

Referencia:

- `tsconfig.json` tiene `allowJs: true`.
- `src/components/ui/stripe-shader.js` pesa 853 lineas y esta ignorado por ESLint.

Impacto:

- Menor control de tipos.
- Un archivo ignorado por lint puede esconder problemas de runtime.

Recomendacion:

- Mantener JS solo si es vendor/shader intencional.
- Documentar por que se ignora.
- Si es codigo propio, migrarlo gradualmente a TS o aislarlo como asset.

## Seguridad y Correctitud

### 21. Server Actions generalmente autentican, pero hay que estandarizar

La mayoria de actions revisadas usan `requireAdmin`, `requireClient` o `getCurrentUserProfile`. Esto es correcto. El riesgo esta en consistencia futura porque hay muchas Server Actions exportadas.

Recomendacion:

- Crear wrappers `adminAction`, `clientAction`, `publicAction`.
- Usar `next-safe-action` de forma sistematica, ya esta instalado.
- Validar inputs con Zod en todas las mutations, no solo algunas.

### 22. Pagos Culqi no usan idempotencia ni transaccion local fuerte

Referencia:

- `src/app/api/culqi/charge/route.ts:49-84`

La ruta crea charge externo y luego marca factura como pagada. No se ve idempotency key ni registro del charge antes de update.

Impacto:

- Reintentos de cliente/proxy pueden duplicar cargos si Culqi no bloquea por su lado.
- Si Culqi cobra y el update DB falla, queda inconsistencia.

Recomendacion:

- Usar idempotency key si Culqi la soporta.
- Guardar intent/payment record propio.
- Bloquear factura durante procesamiento o validar estado justo antes del cargo.

## Plan de Mejora Recomendado

### Semana 1: bajar lag base

1. Cambiar middleware para que Supabase solo corra en rutas protegidas/auth.
2. Simplificar `DashboardLayout` para usar una sola fuente de verdad: `getCurrentUserProfile()`.
3. Cachear `getSiteConfig()` y quitar side effect de creacion desde el layout.
4. Sacar Lenis/GSAP/LoadingScreen del dashboard.
5. Medir TTFB por ruta antes/despues.

### Semana 2: backend y DB

1. Migracion de indices para projects, tickets, invoices, audit, comments y roadmap.
2. Reescribir tickets cliente para una sola query global.
3. Reescribir roadmap cliente para una sola query por lista de proyectos.
4. Corregir numeracion de invoices/tickets con retry/counter.
5. Definir estrategia para audit logs no bloqueantes.

### Semana 3: calidad y CI

1. Arreglar typecheck.
2. Agregar script `typecheck`.
3. Migrar lint a ESLint CLI.
4. Limpiar warnings.
5. Dividir `tickets-client.tsx` y tabs grandes de documentation.

## Orden de Ataque Si Solo Hay 1 Dia

1. Middleware fast path publico.
2. Dashboard layout sin doble `auth.getUser()`.
3. Cache de site config.
4. Tickets page sin N+1.
5. Indices de tickets/projects.

Esto deberia dar la mejora mas visible en navegacion y backend sin redisenar todo el sistema.

## Riesgos de No Hacerlo

- El lag crecera con mas clientes, proyectos, tickets e invoices.
- Dashboard admin se volvera progresivamente mas caro por analytics y tablas sin indices.
- Cualquier campana de email mediana puede bloquear requests o fallar a mitad.
- La deuda de typecheck puede ocultar errores reales antes de deploy.
- El equipo perdera confianza en lint/CI si las advertencias se mantienen como ruido permanente.

## Nota Final

No encontre un patron general de "mal backend" por negligencia; encontre una app que crecio rapido y mezcla marketing visual pesado con producto autenticado en el mismo arbol global. La mejora clave es separar caminos:

- Public marketing: puede tener motion, Lenis, branding y animaciones.
- Dashboard/app: debe ser sobrio, cacheado, medido, con queries predecibles y minimo JS global.

Esa separacion probablemente resolvera mas lag que cualquier micro-optimizacion aislada.
