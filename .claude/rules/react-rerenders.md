---
paths:
  - "src/components/**/*.tsx"
  - "src/app/**/*.tsx"
  - "src/hooks/**/*.ts"
---

# Optimizacion de re-renders (MEDIUM)

## No definir componentes dentro de componentes

Crear un componente dentro de otro causa remount en cada render, destruyendo estado y DOM:

```tsx
// MAL — remonta en cada render
function Profile({ user }) {
  const Avatar = () => <img src={user.avatarUrl} />
  return <Avatar />
}

// BIEN — componente separado con props
function Avatar({ src }: { src: string }) {
  return <img src={src} />
}

function Profile({ user }) {
  return <Avatar src={user.avatarUrl} />
}
```

Sintomas: inputs pierden foco, animaciones se reinician, efectos se re-ejecutan.

## Functional setState para callbacks estables

Usar la forma funcional de setState para evitar closures stale y dependencias innecesarias:

```tsx
// MAL — callback se recrea en cada cambio de items
const addItem = useCallback((item: Item) => {
  setItems([...items, item])
}, [items])

// BIEN — callback estable, sin dependencias
const addItem = useCallback((item: Item) => {
  setItems(curr => [...curr, item])
}, [])
```

## Derivar estado durante el render, no en effects

```tsx
// MAL — effect innecesario, render extra
const [fullName, setFullName] = useState('')
useEffect(() => {
  setFullName(firstName + ' ' + lastName)
}, [firstName, lastName])

// BIEN — derivado directamente
const fullName = firstName + ' ' + lastName
```

## Lazy state initialization

Para valores iniciales costosos, pasar una funcion a useState:

```tsx
// MAL — JSON.parse se ejecuta en cada render
const [settings, setSettings] = useState(
  JSON.parse(localStorage.getItem('settings') || '{}')
)

// BIEN — solo se ejecuta una vez
const [settings, setSettings] = useState(() =>
  JSON.parse(localStorage.getItem('settings') || '{}')
)
```

## Suscribirse a estado derivado, no a valores continuos

```tsx
// MAL — re-render en cada pixel
const width = useWindowWidth()
const isMobile = width < 768

// BIEN — re-render solo cuando cambia el booleano
const isMobile = useMediaQuery('(max-width: 767px)')
```

## Diferir lecturas de estado al punto de uso

No suscribirse a estado que solo se lee en callbacks:

```tsx
// MAL — re-render en cada cambio de searchParams
const searchParams = useSearchParams()
const handleShare = () => {
  const ref = searchParams.get('ref')
}

// BIEN — lee on-demand, sin suscripcion
const handleShare = () => {
  const params = new URLSearchParams(window.location.search)
  const ref = params.get('ref')
}
```

## useDeferredValue para renders costosos

Mantener inputs responsivos mientras se procesan listas pesadas:

```tsx
const [query, setQuery] = useState('')
const deferredQuery = useDeferredValue(query)
const filtered = useMemo(
  () => items.filter(item => fuzzyMatch(item, deferredQuery)),
  [items, deferredQuery]
)
```

## startTransition para updates no urgentes

```tsx
import { startTransition } from 'react'

const handler = () => {
  startTransition(() => setScrollY(window.scrollY))
}
```

## Dependencias de effects: usar primitivos

```tsx
// MAL — re-ejecuta con cualquier cambio en user
useEffect(() => { console.log(user.id) }, [user])

// BIEN — solo cuando id cambia
useEffect(() => { console.log(user.id) }, [user.id])
```

## Hoistear valores default no-primitivos en componentes memo

```tsx
const NOOP = () => {}

const UserAvatar = memo(function UserAvatar({ onClick = NOOP }: Props) {
  // ...
})
```
