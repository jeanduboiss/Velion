# Design Spec — Dashboard /documentation

**Tokens de referencia verificados contra el codebase real.**

---

## 0. Contexto de entorno

El componente vive dentro de `DashboardShell`, que aplica:
- Fondo: `bg-[#171717]` en `<main>`
- Font body: `font-poppins` (el shell envuelve en `font-poppins` via `SidebarProvider`)
- Font headings: `font-title` (mapea a `var(--font-cygrotesk)`)
- Padding contenedor: `p-6 md:p-8 lg:p-10`

**Accordion no existe en el proyecto.** Instalar antes de implementar:
```
pnpm dlx shadcn@latest add accordion
```
Collapsible primitivo (`@radix-ui/react-collapsible`) sí existe en `src/components/ui/collapsible.tsx` — úsalo si no se quiere el estilo por defecto de Accordion.

---

## 1. Page Header

```
Estructura: igual que dashboard-overview.tsx líneas 74-93
```

**Eyebrow**
```
text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3
Texto: "Documentación"
```

**Título**
```
font-title text-4xl md:text-5xl font-black tracking-tight text-white leading-none
Texto: nombre del proyecto activo (ej. "Proyecto Acme")
```

**Selector de proyecto** (lado derecho, mismo row que título en lg)
```
flex items-center gap-2 px-3 py-2 rounded-lg
border border-white/[0.08] bg-white/[0.04]
text-white/80 hover:text-white hover:border-white/[0.12]
transition-all text-xs font-medium
Icono: ChevronDown h-3 w-3 (lucide) a la derecha del nombre
```

---

## 2. Tab Bar

Los tabs son links (`<a>` o `<Link>`), no Radix TabsTrigger, porque el estado vive en `?tab=` (URL).

### Contenedor

```
flex items-center gap-1 border-b border-white/[0.06] mb-8
overflow-x-auto scrollbar-none
```

### Tab item — anatomía

```
Estructura interna de cada tab:
<link> = flex items-center gap-2 px-4 py-3 text-sm font-medium
         whitespace-nowrap transition-all duration-200
         relative  ← para el underline activo
```

**Estado inactive**
```
text-white/40
hover:text-white/70
```

**Estado active**
```
text-white
after:absolute after:bottom-0 after:inset-x-0 after:h-[2px]
after:bg-[#ff5500] after:rounded-full
```

**Estado hover (inactive)**
```
text-white/70
(no underline)
```

### Badge por tab

Los badges van inline después del label, sin gap extra (el gap-2 del flex los separa).

**Tab Onboarding — Progress badge**
- Vacío (0%): no badge
- En progreso: `px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#e87121]/15 border border-[#e87121]/25 text-[#e87121]` — muestra "X%"
- Completado: `px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/25 text-emerald-400` — muestra "100%"

**Tab Resources — Contador de items**
- Sin recursos: no badge
- Con recursos: `px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.06] border border-white/[0.08] text-white/50` — muestra "N"

**Tab Legal — Dot de estado**
- Todo sin contenido: no badge
- Al menos un bloque con acción pendiente: dot `w-2 h-2 rounded-full bg-[#e87121] flex-shrink-0`
- Todo firmado/aceptado: dot `w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0`

**Tab Sections — Contador**
- Sin secciones: no badge
- Con secciones: mismo estilo que Resources

---

## 3. Card base para contenido de tabs

No usar VelionCard (glassmorphism distrae en contenido denso). Usar:

```
bg-[#1c1c1c] border border-white/[0.06] rounded-2xl
shadow-xl shadow-black/20
```

Variante interactiva (hover):
```
hover:border-white/[0.10] transition-colors duration-200
```

Variante sección colapsable (encabezado clickeable):
```
(sin hover en el card entero — el hover va sólo en el trigger row)
```

---

## 4. Tab 1 — Onboarding Forms

### Layout

```
Contenedor: flex flex-col gap-4
Max-width: max-w-3xl  ← formularios no necesitan full-width
```

### Progress bar global

Posición: inmediatamente debajo del tab bar, encima del primer acordeón.

```
Contenedor:
  flex items-center justify-between mb-6

Label izquierdo:
  text-xs text-white/50 font-poppins

Label derecho (porcentaje):
  text-xs font-semibold text-white/70

Barra:
  mt-2 h-1.5 w-full rounded-full bg-white/[0.06]
  overflow-hidden

Fill (inner div):
  h-full rounded-full transition-all duration-700 ease-out
  background: linear-gradient(to right, #ff5500, #ffaa33)
  width: dinámico con style={{ width: `${pct}%` }}
```

**Estado completado** (pct = 100):
```
Fill: bg-emerald-400 (sin gradiente)
Label derecho: text-emerald-400
```

### Sección acordeón (CollapsiblePrimitive)

Cada sección del formulario es un bloque colapsable.

**Trigger row (CollapsibleTrigger)**
```
flex items-center gap-3 w-full px-5 py-4
bg-[#1c1c1c] border border-white/[0.06] rounded-2xl
hover:border-white/[0.10] transition-colors cursor-pointer
group
```

Elementos dentro del trigger:
1. Icono rotación: `ChevronRight h-4 w-4 text-white/40 transition-transform duration-200 group-data-[state=open]:rotate-90`
2. Nombre de sección: `font-title text-sm font-semibold text-white flex-1 text-left`
3. Mini progress: `text-[11px] text-white/40` — "X / Y respuestas"
4. Admin drag handle (sólo admin, ver sección 10): a la derecha del mini progress

**Contenido colapsable (CollapsibleContent)**
```
mt-1 space-y-3 (gap entre preguntas)
```

**Card de pregunta individual**
```
bg-[#161616] border border-white/[0.04] rounded-xl px-5 py-4
```

Elementos:
1. Label pregunta: `text-sm text-white/80 font-poppins mb-3 leading-snug`
2. Textarea: ver spec de Textarea más abajo
3. Autosave indicator: ver spec de Autosave más abajo

**Textarea de respuesta**
```
w-full min-h-[80px] resize-y
bg-white/[0.03] border border-white/[0.06]
rounded-xl px-4 py-3 text-sm text-white
placeholder:text-white/20 font-poppins
focus:outline-none focus:border-white/[0.14] focus:ring-0
transition-colors duration-150
```

**Autosave indicator** (debounce 800ms, feedback inline sin toast)

```
Posición: flex justify-end mt-2 (debajo del textarea, alineado a la derecha)

Estado idle: oculto (opacity-0)
Estado guardando: 
  flex items-center gap-1.5 text-[11px] text-white/40
  Loader2 h-3 w-3 animate-spin + "Guardando..."
Estado guardado (3s visible, luego fade):
  flex items-center gap-1.5 text-[11px] text-emerald-400
  Check h-3 w-3 + "Guardado"
Estado error:
  flex items-center gap-1.5 text-[11px] text-[#ff5500]
  AlertCircle h-3 w-3 + "Error al guardar"
```

Transición entre estados: `transition-opacity duration-300`

### Admin controls — Tab Onboarding

**Botón "Agregar pregunta"** dentro de CollapsibleContent, al final de las preguntas:
```
w-full flex items-center justify-center gap-2 px-4 py-2.5
rounded-xl border border-dashed border-white/[0.10]
text-xs text-white/40 hover:text-white/70 hover:border-white/[0.18]
transition-all duration-200 cursor-pointer
Icono: Plus h-3.5 w-3.5
```

**Botón "Agregar sección"** al final del listado de acordeones:
```
Mismo estilo pero con rounded-2xl y py-4
text-sm
```

---

## 5. Tab 2 — Multimedia Resources

### Layout

```
Grid: grid grid-cols-1 sm:grid-cols-2 gap-4
```

### Resource card

```
Contenedor: group relative
  bg-[#1c1c1c] border border-white/[0.06] rounded-2xl p-5
  hover:border-white/[0.10] transition-colors duration-200
```

**Anatomía interna (flex row)**
```
flex items-start gap-4
```

1. **Icono de plataforma** (32×32):
```
w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
bg-white/[0.06] border border-white/[0.06]
Icono: 16×16, color según plataforma (ver tabla abajo)
```

2. **Contenido** (`flex-1 min-w-0`):
```
Título: text-sm font-semibold text-white leading-tight line-clamp-1
Descripción: text-[13px] text-white/50 font-poppins mt-0.5 line-clamp-2
URL/plataforma: text-[11px] text-white/30 mt-2 truncate
```

3. **Kebab menu** (sólo admin): ver sección 10.

**Colores de icono por plataforma**
```
Notion:    text-white  /  bg-white/[0.06]
Google:    text-[#4285F4] / bg-[#4285F4]/10
Figma:     text-[#A259FF] / bg-[#A259FF]/10
GitHub:    text-white/80  / bg-white/[0.06]
YouTube:   text-[#FF0000] / bg-[#FF0000]/10
Drive:     text-[#0F9D58] / bg-[#0F9D58]/10
Dropbox:   text-[#0061FF] / bg-[#0061FF]/10
Loom:      text-[#625DF5] / bg-[#625DF5]/10
Default:   text-white/50  / bg-white/[0.04]
```

### Admin — Botón "Agregar recurso"

Al final del grid, ocupa una celda completa:
```
sm:col-span-2 (si hay número impar de items, va al inicio como col-span-2)
```
Mismo estilo dashed que en Onboarding, con `rounded-2xl p-5 h-full min-h-[80px]`.

---

## 6. Tab 3 — Legal & Contracts

### Layout

```
Contenedor: flex flex-col gap-3 max-w-3xl
```

Cada bloque legal es un acordeón independiente (CollapsiblePrimitive).

### Trigger row — legal block

```
flex items-center gap-3 w-full px-5 py-4
bg-[#1c1c1c] border border-white/[0.06] rounded-2xl
hover:border-white/[0.10] transition-colors cursor-pointer
```

Elementos:
1. ChevronRight h-4 w-4 text-white/40 transition-transform group-data-[state=open]:rotate-90
2. Icono del tipo: FileText / FileCheck / Shield (h-4 w-4, color según estado)
3. Nombre del bloque: `font-title text-sm font-semibold text-white flex-1 text-left`
4. Badge de estado (ver tabla en sección 7)

### Contenido colapsable — Contrato (PDF)

```
mt-1 bg-[#161616] border border-white/[0.04] rounded-xl p-5
```

Ver estados visuales en sección 7.

### Contenido colapsable — T&C / Privacidad (Markdown)

```
mt-1 bg-[#161616] border border-white/[0.04] rounded-xl
```

Área de texto:
```
Textarea: mismo estilo que onboarding, min-h-[200px]
Toolbar mínima encima del textarea (sólo admin):
  flex items-center gap-2 px-4 pt-4 pb-2 border-b border-white/[0.04]
  text-[11px] text-white/40 (botones Bold, Italic, Link, Preview)
  Cada botón: px-2 py-1 rounded hover:bg-white/[0.06] hover:text-white/70 transition-colors
```

Preview del markdown (estado publicado/aceptado):
```
px-5 py-4 prose prose-invert prose-sm max-w-none
text-white/70 font-poppins
(headers via font-title, se hereda del CSS global)
```

---

## 7. Sistema de estados — Bloque Legal

Los estados están divididos por tipo de bloque. El bloque Contrato (PDF) y los bloques T&C / Privacidad (markdown) tienen máquinas de estado distintas.

### Bloque Contrato — estados posibles

Estados aplicables: `sin_contenido`, `pendiente_firma`, `cliente_subio`, `firmado`

### Bloques T&C y Privacidad — estados posibles

Estados aplicables: `sin_contenido`, `publicado_sin_aceptar`, `aceptado`

---

### Badge de estado (en trigger row)

| Estado | Bloque | Clases del badge | Texto badge |
|--------|--------|-----------------|-------------|
| `sin_contenido` | todos | `px-2.5 py-1 rounded-lg text-[11px] border bg-white/[0.04] border-white/[0.08] text-white/40` | Sin contenido |
| `pendiente_firma` | Contrato | `px-2.5 py-1 rounded-lg text-[11px] border bg-[#e87121]/12 border-[#e87121]/25 text-[#e87121]` | Pendiente firma |
| `cliente_subio` | Contrato | `px-2.5 py-1 rounded-lg text-[11px] border bg-blue-500/12 border-blue-500/25 text-blue-400` | Subido por cliente |
| `firmado` | Contrato | `px-2.5 py-1 rounded-lg text-[11px] border bg-emerald-500/12 border-emerald-500/25 text-emerald-400` | Firmado |
| `publicado_sin_aceptar` | T&C / Privacidad | `px-2.5 py-1 rounded-lg text-[11px] border bg-[#e87121]/12 border-[#e87121]/25 text-[#e87121]` | Pendiente aceptación |
| `aceptado` | T&C / Privacidad | `px-2.5 py-1 rounded-lg text-[11px] border bg-emerald-500/12 border-emerald-500/25 text-emerald-400` | Aceptado |

### Icono en trigger row (posición 2, a la izquierda del nombre)

| Estado | Bloque | Icono lucide | Color del icono |
|--------|--------|-------------|----------------|
| `sin_contenido` | todos | `FileText` | `text-white/20` |
| `pendiente_firma` | Contrato | `FileText` | `text-[#e87121]` |
| `cliente_subio` | Contrato | `FileUp` | `text-blue-400` |
| `firmado` | Contrato | `FileCheck2` | `text-emerald-400` |
| `publicado_sin_aceptar` | T&C / Privacidad | `FileWarning` | `text-[#e87121]` |
| `aceptado` | T&C / Privacidad | `FileCheck2` | `text-emerald-400` |

### CTAs visibles dentro del bloque (contenido colapsado)

#### Bloque Contrato (PDF)

**sin_contenido (Admin)**
```
Upload zone activa (ver sección 9)
```

**sin_contenido (Cliente)**
```
Mensaje: "El contrato aún no ha sido preparado."
  text-sm text-white/40 font-poppins text-center py-8
```

**pendiente_firma (Admin)**
```
PDF viewer placeholder:
  bg-[#141414] border border-white/[0.06] rounded-xl p-4 flex items-center gap-3
  FileText h-5 w-5 text-white/40
  text-sm text-white/70 font-poppins flex-1 (nombre del archivo)
  Botón "Reemplazar PDF": px-3 py-1.5 rounded-lg text-xs border border-white/[0.08] text-white/50
                          hover:text-white/80 hover:border-white/[0.14] transition-all
```

**pendiente_firma (Cliente)**
```
PDF viewer placeholder (mismo estilo, sin botón reemplazar)
Botón CTA principal:
  mt-4 w-full px-4 py-2.5 rounded-xl text-sm font-semibold
  bg-[#ff5500] hover:bg-[#e84a00] text-white
  transition-colors duration-200
  Texto: "Firmar contrato" + ArrowUpRight h-4 w-4
  (abre URL externa en nueva pestaña)
```

**cliente_subio (Admin)**
```
PDF placeholder con nombre
Botón "Ver contrato firmado": mismo estilo outline que "Reemplazar PDF"
Botón "Marcar como firmado": px-3 py-1.5 rounded-lg text-xs
  bg-emerald-500/15 border border-emerald-500/25 text-emerald-400
  hover:bg-emerald-500/25 transition-all
```

**cliente_subio (Cliente)**
```
Mensaje: "Contrato enviado. Velion lo revisará."
  text-sm text-white/50 font-poppins
  flex items-center gap-2: Clock h-4 w-4 text-[#e87121]
```

**firmado (ambos)**
```
PDF placeholder con nombre + icono FileCheck2 text-emerald-400
Tag "Firmado el [fecha]": text-[11px] text-white/40
Sin CTA destructivo visible
```

**publicado_sin_aceptar (Admin)**
```
Editor markdown (textarea + toolbar) activo
Tag: "Publicado — pendiente aceptación del cliente"
  text-[11px] text-[#e87121]
```

**publicado_sin_aceptar (Cliente)**
```
Markdown renderizado (prose)
Botón CTA principal:
  mt-6 w-full px-4 py-2.5 rounded-xl text-sm font-semibold
  bg-[#ff5500] hover:bg-[#e84a00] text-white
  Texto: "Acepto los términos"
Confirm inline antes de ejecutar: ver sección 8
```

**aceptado (ambos)**
```
Markdown renderizado
Tag "Aceptado el [fecha]": flex items-center gap-1.5 text-[11px] text-emerald-400
  CheckCircle2 h-3.5 w-3.5
Admin: botón "Editar" en esquina superior derecha del área markdown
  text-[11px] text-white/40 hover:text-white/60 transition-colors
```

---

## 8. Patrones de interacción compartidos

### Drawer (Sheet)

Configuración base para todos los drawers de gestión:

```
<SheetContent
  side="right"
  className="
    bg-[#1c1c1c] border-l border-white/[0.06]
    sm:max-w-md        ← override del sm:max-w-sm por defecto
    flex flex-col p-0  ← quitar padding del root, manejarlo por zona
  "
>
```

**Header del drawer**
```
Zona: px-6 py-5 border-b border-white/[0.06]
SheetTitle: font-title text-lg font-bold text-white
SheetDescription: text-sm text-white/50 font-poppins mt-1
```

**Cuerpo del drawer**
```
flex-1 overflow-y-auto scrollbar-none px-6 py-5 space-y-5
```

**Footer del drawer**
```
px-6 py-4 border-t border-white/[0.06] flex justify-end gap-3

Botón cancelar:
  px-4 py-2 rounded-xl text-sm font-medium
  border border-white/[0.08] text-white/60
  hover:text-white/80 hover:border-white/[0.14]
  transition-all duration-200

Botón confirmar (primario):
  px-4 py-2 rounded-xl text-sm font-semibold
  bg-[#ff5500] hover:bg-[#e84a00] text-white
  transition-colors duration-200
  disabled:opacity-40 disabled:cursor-not-allowed

Botón confirmar (destructivo):
  bg-red-500/80 hover:bg-red-500 text-white
  (mismas dimensiones)
```

### Confirm inline (Popover sin overlay)

Para eliminar items o aceptar T&C. Usa shadcn Popover (`src/components/ui/popover.tsx` existe).

```
<PopoverContent
  className="
    w-72 p-4
    bg-[#1c1c1c] border border-white/[0.08]
    rounded-xl shadow-xl shadow-black/40
  "
  side="top"
  align="end"
>
```

Contenido interno:
```
Icono + mensaje:
  flex items-start gap-3
  AlertTriangle h-5 w-5 text-[#e87121] flex-shrink-0 mt-0.5
  p text-sm text-white/80 font-poppins leading-snug

Botones (mt-4 flex gap-2 justify-end):
  Cancelar: mismo estilo outline del drawer (pero text-xs)
  Confirmar destructivo: bg-red-500/80 hover:bg-red-500 text-white text-xs
                         px-3 py-1.5 rounded-lg transition-colors
```

### Upload zone PDF

```
Contenedor base:
  relative flex flex-col items-center justify-center gap-3
  min-h-[120px] rounded-xl cursor-pointer
  border border-dashed border-white/[0.12]
  bg-white/[0.02]
  hover:border-white/[0.20] hover:bg-white/[0.04]
  transition-all duration-200
  text-center px-6 py-8

Icono: Upload h-6 w-6 text-white/30
Texto principal: text-sm text-white/50 font-poppins
Texto secundario: text-[11px] text-white/30 mt-1 ("PDF hasta 10MB")
```

**Estado drag-over**
```
border-[#ff5500]/50 bg-[#ff5500]/[0.04]
(aplicar con clase condicional en onDragOver/onDragLeave)
```

**Estado uploading**
```
Reemplaza el contenido con:
  Loader2 h-5 w-5 text-white/50 animate-spin
  text-sm text-white/50 mt-2 "Subiendo..."
  Progress bar debajo:
    mt-3 w-full max-w-[160px] h-1 rounded-full bg-white/[0.06]
    Fill: bg-[#ff5500] transition-all duration-300
    width: dinámica con style={{ width: `${progress}%` }}
```

**Estado error upload**
```
border-red-500/30 bg-red-500/[0.03]
AlertCircle h-5 w-5 text-red-400
text-sm text-red-400 mt-2 "Error al subir"
Botón reintentar: text-[11px] text-white/50 hover:text-white/80 underline cursor-pointer
```

---

## 9. Tab 4 — Extensible Sections

### Layout

```
flex flex-col gap-3
```

### SectionContainer

```
Contenedor: bg-[#1c1c1c] border border-white/[0.06] rounded-2xl overflow-hidden
```

**Header de sección**
```
flex items-center gap-3 px-5 py-4 border-b border-white/[0.06]

1. Drag handle (sólo admin): ver sección 10
2. Icono tipo: h-4 w-4 text-white/50 (FileText / Paperclip / Link2 / ClipboardList)
3. Nombre sección: font-title text-sm font-semibold text-white flex-1
4. Admin actions: flex items-center gap-1 ml-auto (ver sección 10)
```

**Área de bloques** (dentro del SectionContainer)
```
p-4 flex flex-col gap-2
```

**Bloque individual** (4 tipos con mismo shell)
```
bg-[#161616] border border-white/[0.04] rounded-xl
```

**Tipo texto (markdown)**
```
px-4 py-3
Label: text-[11px] text-white/30 uppercase tracking-[0.12em] mb-2 flex items-center gap-1.5
  FileText h-3 w-3
  "Texto"
Contenido: text-sm text-white/70 font-poppins leading-relaxed (preview)
Inline edit admin: al hacer click en contenido → textarea overlay con autosave igual que onboarding
```

**Tipo archivo**
```
px-4 py-3 flex items-center gap-3
Icono: Paperclip h-4 w-4 text-white/40
Nombre: text-sm text-white/80 flex-1 truncate
Tamaño: text-[11px] text-white/30
Botón descargar: ExternalLink h-3.5 w-3.5 text-white/40 hover:text-white/70 transition-colors
```

**Tipo link externo**
```
px-4 py-3 flex items-center gap-3
Icono: Link2 h-4 w-4 text-white/40
Texto: text-sm text-white/80 flex-1 line-clamp-1
URL: text-[11px] text-white/30 truncate (segunda línea)
Botón: ArrowUpRight h-3.5 w-3.5 text-white/40 hover:text-white/70 transition-colors
```

**Tipo formulario**
```
px-4 py-3
Label: text-[11px] text-white/30 uppercase tracking-[0.12em] mb-2 flex items-center gap-1.5
  ClipboardList h-3 w-3
  "Formulario"
Mini preview: lista de 3 primeras preguntas en text-[11px] text-white/40, truncadas
Botón "Ver / responder": en la última línea, text-[11px] text-[#ff5500] hover:text-[#ff7a2e] transition-colors cursor-pointer
```

### Admin — Botón "Agregar sección"

Al final del listado:
```
w-full flex items-center justify-center gap-2 px-4 py-4
rounded-2xl border border-dashed border-white/[0.10]
text-sm text-white/40 hover:text-white/70 hover:border-white/[0.18]
transition-all duration-200 cursor-pointer
Icono: Plus h-4 w-4
```

---

## 10. Admin Controls Pattern

Regla: los controles de admin son siempre invisibles para clientes. Condición `isAdmin &&` en JSX.

### Drag handle

```
Posición: primer elemento del flex row del header/item
Cursor: cursor-grab active:cursor-grabbing
Icono: GripVertical h-4 w-4 text-white/20 hover:text-white/40 transition-colors
```

### Kebab menu

```
Botón trigger:
  flex items-center justify-center w-7 h-7 rounded-lg
  text-white/20 hover:text-white/60 hover:bg-white/[0.06]
  transition-all duration-150
  Icono: MoreVertical h-3.5 w-3.5

DropdownMenuContent (shadcn DropdownMenu):
  bg-[#1c1c1c] border border-white/[0.08] rounded-xl shadow-xl shadow-black/40
  p-1 min-w-[140px]

DropdownMenuItem base:
  px-3 py-2 rounded-lg text-sm text-white/70
  hover:bg-white/[0.06] hover:text-white
  cursor-pointer flex items-center gap-2 transition-colors

Item "Editar":
  Pencil h-3.5 w-3.5 + "Editar"

Item "Eliminar":
  text-red-400 hover:text-red-300
  Trash2 h-3.5 w-3.5 + "Eliminar"
  (abre Confirm inline al hacer click)
```

### Botón add flotante (vista sección llena)

No existe floating button global. Los botones add siempre están contextualizados al final de su lista (ver spec de cada tab). Esto evita confusión sobre a qué sección pertenece la acción.

### Edit mode inline

Para acordeones con título editable (secciones del Tab 4):
```
Click en nombre → cambia <p> por:
  <input> con:
    bg-transparent border-b border-white/[0.14] text-sm font-title font-semibold text-white
    focus:outline-none focus:border-[#ff5500]/50 w-full
    onBlur → guardar + volver a <p>
    onKeyDown Enter → guardar
```

---

## 11. Empty States

### Selector sin proyectos

```
Posición: ocupa el área de la página completa, centrado verticalmente
Icono: FolderOpen h-12 w-12 text-white/20 mx-auto mb-4
Título: font-title text-xl font-bold text-white/50 text-center
  "Sin proyectos asignados"
Subtítulo: text-sm text-white/30 font-poppins text-center mt-2 max-w-xs mx-auto
  "Tu gestor de proyectos aún no te ha asignado ningún proyecto."
(Sin CTA para cliente — el admin gestiona esto)
```

### Tab Resources — vacío

```
Posición: ocupa el grid completo, padding py-16
Icono: FolderOpen h-10 w-10 text-white/20 mx-auto mb-3
Título: text-base text-white/40 font-poppins text-center
  "No hay recursos todavía"
Subtítulo (sólo cliente): text-sm text-white/25 font-poppins text-center mt-1
  "Tu equipo de Velion los agregará aquí pronto."
Botón add (sólo admin): mt-4 — botón outline normal, no dashed:
  px-4 py-2 rounded-xl text-sm border border-white/[0.10] text-white/50
  hover:text-white/80 hover:border-white/[0.18] transition-all
  Plus h-4 w-4 + "Agregar recurso"
```

### Tab Legal — sin contenido

Cada bloque legal vacío usa el trigger row con badge `sin_contenido`. El contenido del acordeón vacío muestra:

```
py-8 flex flex-col items-center gap-2
FileX h-8 w-8 text-white/15
text-sm text-white/30 font-poppins text-center
  (cliente): "Aún no hay contenido en este bloque."
  (admin): upload zone o textarea vacío directamente (sin mensaje intermedio)
```

### Tab Sections — sin secciones

```
py-16 flex flex-col items-center gap-3
Layers h-10 w-10 text-white/20
text-base text-white/40 font-poppins text-center "Sin secciones"
text-sm text-white/25 font-poppins text-center mt-1
  "Crea la primera sección para organizar el contenido del proyecto."
Botón (sólo admin): mt-6 — botón outline:
  px-5 py-2.5 rounded-xl text-sm font-medium
  border border-white/[0.10] text-white/60
  hover:border-white/[0.20] hover:text-white/90
  transition-all duration-200
  Plus h-4 w-4 + "Crear primera sección"
```

---

## 12. Skeletons de carga

Usar el mismo patrón en todos los tabs:

```
Bloque skeleton base:
  rounded-2xl bg-white/[0.03] border border-white/[0.04]
  animate-pulse

Skeleton de texto:
  rounded-md bg-white/[0.04]
  h-4 (body line)
  h-3 (caption line)
  h-6 (subtitle line)
  h-8 (heading line)

Regla de ancho: usar w-full, w-3/4, w-1/2 alternando entre líneas
```

Tab Onboarding skeleton: 3 bloque-acordeón → cada uno `h-14 rounded-2xl` + progress bar `h-1.5`

Tab Resources skeleton: grid 2col, 4 cards → cada una `h-[80px]` con `flex gap-4`, icono `w-8 h-8 rounded-lg` + 2 líneas de texto

Tab Legal skeleton: 3 bloques `h-14 rounded-2xl`

Tab Sections skeleton: 2 bloques `h-[160px] rounded-2xl`

---

## 13. Inputs shadcn — overrides para este contexto

shadcn Input base ya tiene estilos dark, pero aplicar estas clases adicionales en todos los campos del drawer:

```
bg-white/[0.03] border-white/[0.08]
focus-visible:ring-[#ff5500]/30 focus-visible:border-[#ff5500]/30
text-white placeholder:text-white/25
rounded-xl h-10 text-sm font-poppins
```

shadcn Textarea en drawer:
```
bg-white/[0.03] border-white/[0.08]
focus-visible:ring-[#ff5500]/30 focus-visible:border-[#ff5500]/30
text-white placeholder:text-white/25
rounded-xl text-sm font-poppins resize-none min-h-[100px]
```

---

## 14. Componentes shadcn requeridos — checklist de instalación

| Componente | Ruta | Estado |
|-----------|------|--------|
| Accordion | `src/components/ui/accordion.tsx` | **FALTA** — `pnpm dlx shadcn@latest add accordion` |
| Collapsible | `src/components/ui/collapsible.tsx` | Existe (alternativa a Accordion) |
| Sheet | `src/components/ui/sheet.tsx` | Existe |
| Badge | `src/components/ui/badge.tsx` | Existe |
| Tabs | `src/components/ui/tabs.tsx` | Existe (los tabs de este página son links, no Radix) |
| Popover | `src/components/ui/popover.tsx` | Existe |
| DropdownMenu | `src/components/ui/dropdown-menu.tsx` | Existe |
| Progress | `src/components/ui/progress.tsx` | Verificar — si no existe usar `<div>` con `style={{ width }}` |
| Separator | `src/components/ui/separator.tsx` | Existe |

**Plugin Tailwind Typography** — requerido para `prose prose-invert prose-sm` en bloques markdown (T&C / Privacidad estado `publicado_sin_aceptar` y `aceptado`):
```bash
pnpm add -D @tailwindcss/typography
```
Agregar en `tailwind.config.ts`:
```ts
plugins: [require('@tailwindcss/typography')],
```
El plugin actualmente no está registrado (`plugins: []` en el config).

---

## 15. Mapa de iconos lucide — referencia rápida

| Uso | Icono | Tamaño |
|-----|-------|--------|
| Drag handle | GripVertical | h-4 w-4 |
| Kebab | MoreVertical | h-3.5 w-3.5 |
| Agregar | Plus | h-3.5 w-3.5 / h-4 w-4 |
| Chevron acordeón | ChevronRight | h-4 w-4 |
| Guardando | Loader2 | h-3 w-3 animate-spin |
| Guardado | Check | h-3 w-3 |
| Error guardar | AlertCircle | h-3 w-3 |
| Upload | Upload | h-6 w-6 |
| Confirm warning | AlertTriangle | h-5 w-5 |
| Archivo | Paperclip | h-4 w-4 |
| Link | Link2 | h-4 w-4 |
| Formulario | ClipboardList | h-4 w-4 |
| Texto | FileText | h-4 w-4 |
| Contrato sin contenido | FileText | h-4 w-4 text-white/20 |
| Contrato pendiente firma | FileText | h-4 w-4 text-[#e87121] |
| Contrato subido | FileUp | h-4 w-4 text-blue-400 |
| Contrato firmado | FileCheck2 | h-4 w-4 text-emerald-400 |
| Contrato advertencia | FileWarning | h-4 w-4 text-[#e87121] |
| Aceptado | CheckCircle2 | h-3.5 w-3.5 text-emerald-400 |
| Editar | Pencil | h-3.5 w-3.5 |
| Eliminar | Trash2 | h-3.5 w-3.5 |
| ArrowUp externo | ArrowUpRight | h-4 w-4 |
| ExternalLink | ExternalLink | h-3.5 w-3.5 |
| Proyecto vacío | FolderOpen | h-12 w-12 / h-10 w-10 |
| Secciones vacías | Layers | h-10 w-10 |
| Legal sin contenido | FileX | h-8 w-8 |
| Selector proyecto | ChevronDown | h-3 w-3 |
| Pendiente | Clock | h-4 w-4 text-[#e87121] |
