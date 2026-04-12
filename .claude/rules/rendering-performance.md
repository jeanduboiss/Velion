---
paths:
  - "src/components/**/*.tsx"
  - "src/app/**/*.tsx"
---

# Rendering performance (MEDIUM)

## content-visibility para listas largas

Aplicar `content-visibility: auto` para diferir el rendering de elementos fuera de pantalla:

```css
.list-item {
  content-visibility: auto;
  contain-intrinsic-size: 0 80px;
}
```

Para 1000 elementos, el browser salta layout/paint de ~990 items fuera de pantalla.

## Hoistear JSX estatico fuera de componentes

```tsx
// MAL — recrea el elemento en cada render
function Container() {
  return loading && <div className="animate-pulse h-20 bg-gray-200" />
}

// BIEN — reutiliza la misma referencia
const skeleton = <div className="animate-pulse h-20 bg-gray-200" />

function Container() {
  return loading && skeleton
}
```

Especialmente util para nodos SVG grandes.

## Prevenir flicker en hidratacion

Para contenido que depende de datos del cliente (localStorage, cookies), inyectar un script sincrono que actualice el DOM antes de la hidratacion:

```tsx
<>
  <div id="theme-wrapper">{children}</div>
  <script
    dangerouslySetInnerHTML={{
      __html: `(function() {
        try {
          var theme = localStorage.getItem('theme') || 'light';
          document.getElementById('theme-wrapper').className = theme;
        } catch(e) {}
      })();`,
    }}
  />
</>
```

## Ternario en vez de && para condicionales

Cuando la condicion puede ser `0` o `NaN`, usar ternario:

```tsx
// MAL — renderiza "0" cuando count es 0
{count && <Badge>{count}</Badge>}

// BIEN — no renderiza nada cuando count es 0
{count > 0 ? <Badge>{count}</Badge> : null}
```

## Resource hints de React DOM

Usar APIs de preloading en Server Components:

```tsx
import { preconnect, prefetchDNS, preload } from 'react-dom'

export default function RootLayout({ children }) {
  prefetchDNS('https://analytics.example.com')
  preconnect('https://api.example.com')
  preload('/fonts/inter.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  
  return <html><body>{children}</body></html>
}
```

## useTransition en vez de estado de loading manual

```tsx
// MAL — estado manual de loading
const [isLoading, setIsLoading] = useState(false)
const handleSearch = async (value: string) => {
  setIsLoading(true)
  const data = await fetchResults(value)
  setResults(data)
  setIsLoading(false)
}

// BIEN — isPending automatico
const [isPending, startTransition] = useTransition()
const handleSearch = (value: string) => {
  startTransition(async () => {
    const data = await fetchResults(value)
    setResults(data)
  })
}
```
