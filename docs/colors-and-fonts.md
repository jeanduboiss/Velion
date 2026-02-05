# 🎨 Identidad Visual y Sistema de Estilos: Velion (v1.8)

Este documento define la base cromática y tipográfica obligatoria para el proyecto. Se prohíbe el uso de valores externos para mantener la integridad de la marca y su posicionamiento como una empresa de ingeniería de software sólida y de alto nivel.

## 1. Paleta de Colores (Strict Palette)

La paleta se basa estrictamente en los puntos de control proporcionados, priorizando un enfoque **Dark Mode** nativo y profesional.

| Valor (%) | Hex Code | Variable Tailwind | Función Técnica / UX |
| :--- | :--- | :--- | :--- |
| **0%** | `#67a0c1` | `brand-tech-light` | Detalles de precisión, iconos técnicos y micro-bordes. |
| **19%** | `#4968a9` | `brand-tech-deep` | Capas de profundidad, sombras de elevación y fondos secundarios. |
| **40%** | `#1c171e` | **`background`** | **Fondo Base del Sitio**. Dominante en el 90% de la UI. |
| **65%** | `#c2210f` | **`brand-primary`** | **Acción Primaria**. Color de marca para CTAs y botones de conversión. |
| **83%** | `#e87121` | `brand-accent` | Acentos de energía, gradientes de marca y estados hover. |
| **100%** | `#ffffff` | **`foreground`** | Títulos masivos y lectura de alto contraste. |

---

## 2. Sistema Tipográfico Premium

La jerarquía busca el contraste entre la **fuerza técnica** de los títulos y la **elegancia minimalista** del cuerpo de texto.

### A. Tipografía de Títulos (Headings)
* **Fuente:** **CyGrotesk Key-Regular**
* **Uso:** `H1`, `H2`, `H3` y elementos de navegación destacados.
* **Estilo:** Carácter técnico, moderno y de impacto visual sólido.
* **Ajuste:** Kerning (letter-spacing) de `-0.04em` en tamaños grandes para mayor sofisticación.

### B. Tipografía de Cuerpo y UI (Body / Text)
* **Fuente:** **Neue Haas Grotesk Display Pro 35 Thin**
* **Uso:** Párrafos, descripciones de servicios, etiquetas de formularios y micro-copy.
* **Estilo:** Minimalismo extremo, elegancia y limpieza visual absoluta.

---

## 3. Configuración para Tailwind CSS

Copia este bloque en el archivo `tailwind.config.ts` para que Cursor y el compilador apliquen los estilos correctamente.

```typescript
export default {
  theme: {
    extend: {
      colors: {
        background: "#1c171e",
        foreground: "#ffffff",
        brand: {
          primary: "#c2210f",
          accent: "#e87121",
          tech: {
            light: "#67a0c1",
            deep: "#4968a9"
          }
        }
      },
      fontFamily: {
        title: ["CyGrotesk Key", "sans-serif"],
        sans: ["Neue Haas Grotesk Display Pro", "sans-serif"]
      },
      letterSpacing: {
        premium: "-0.04em"
      }
    }
  }
}