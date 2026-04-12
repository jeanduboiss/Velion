---
paths:
  - "src/**/*.{ts,tsx}"
---

# Optimizacion de bundle size (CRITICAL)

## Evitar barrel imports

Importar directamente del archivo fuente, no de index.ts/barrel files:

```typescript
// MAL — puede cargar cientos de modulos no usados
import { Button } from '@/components/ui'

// BIEN — importa solo lo necesario
import { Button } from '@/components/ui/button'
```

Nota: Next.js `optimizePackageImports` en next.config.ts ya optimiza algunos paquetes automaticamente.

## next/dynamic para componentes pesados

Lazy-load componentes grandes que no se necesitan en el render inicial:

```tsx
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('@/components/dashboard/heavy-chart'), {
  loading: () => <Skeleton className="h-[400px]" />,
})
```

## Diferir third-party scripts

Cargar analytics, logging y tracking despues de la hidratacion:

```tsx
const ClarityScript = dynamic(() => import('@/components/clarity-script'), {
  ssr: false,
})
```

## Carga condicional de modulos

Cargar modulos pesados solo cuando una feature esta activa:

```tsx
useEffect(() => {
  if (featureEnabled) {
    import('heavy-module').then(mod => {
      mod.init()
    })
  }
}, [featureEnabled])
```

## Preload en hover/focus

Para rutas con bundles pesados, precargar al hacer hover:

```tsx
import { preloadModule } from 'react-dom'

function Nav() {
  const preloadDashboard = () => {
    preloadModule('/dashboard.js', { as: 'script' })
  }

  return (
    <a href="/dashboard" onMouseEnter={preloadDashboard}>
      Dashboard
    </a>
  )
}
```
