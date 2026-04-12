---
paths:
  - "src/**/*.{ts,tsx}"
---

# Verificacion de calidad

## Antes de declarar trabajo completo

1. **Correr lint**: `pnpm lint` — corregir errores antes de commitear
2. **Verificar build**: `pnpm build` — asegurarse de que no rompe el build
3. **Probar lo que se cambio** — si es UI, verificar visualmente. Si es logica, verificar con datos
4. **No romper lo que ya funciona** — si el cambio toca archivos compartidos, verificar que las paginas/features existentes siguen funcionando

## Reglas de modificacion

- **Solo modificar lo que se pidio** — no refactorizar codigo adyacente "de paso"
- **Si un fix crea nuevos errores, PARAR** — explicar la situacion y replantear el approach en vez de seguir parcheando
- **Explicar cada cambio** — que se cambio, por que, y que efecto tiene
