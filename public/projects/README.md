# 📸 Projects Assets Directory

Esta carpeta contiene todas las imágenes de los proyectos del portfolio de Velion Agency.

## Estructura de Archivos

Los archivos deben seguir la nomenclatura definida en `src/data/projects.ts`:

```
projects/
├── liga-mockup.png          # Sistema de Ligas (Featured - Mockup 3D)
├── erp-screenshot.png        # ERP Corporativo (Regular - Screenshot)
├── fintech-screenshot.png    # Dashboard Fintech (Regular - Screenshot)
├── booking-mockup.png        # SaaS Reservaciones (Featured - Mockup 3D)
├── ecommerce-screenshot.png  # E-commerce Premium (Regular - Screenshot)
├── fitness-screenshot.png    # App Fitness (Regular - Screenshot)
├── realestate-mockup.png     # Plataforma Inmobiliaria (Featured - Mockup 3D)
└── lms-screenshot.png        # LMS Educativo (Regular - Screenshot)
```

## Especificaciones Técnicas

### Mockups 3D (Featured Projects)
- **Formato:** WebP (PNG como fallback)
- **Dimensiones:** 1200x800px (3:2 aspect ratio)
- **Calidad:** 85%
- **Peso máximo:** 150KB
- **Características:**
  - Perspectiva 3D de dispositivos (MacBook, iPhone, iPad)
  - Fondo oscuro o transparente
  - Buena iluminación y sombras
  - Screenshot del proyecto visible en el dispositivo

**Herramientas recomendadas:**
- [Mockuuups Studio](https://mockuuups.studio/)
- [Rotato](https://rotato.app/)
- [Figma con plugins de mockup](https://www.figma.com/)

### Screenshots (Regular Projects)
- **Formato:** WebP (PNG como fallback)
- **Dimensiones:** 1200x800px (3:2 aspect ratio)
- **Calidad:** 80%
- **Peso máximo:** 100KB
- **Características:**
  - Captura de pantalla limpia del proyecto
  - Preferiblemente vista desktop
  - Recortar elementos innecesarios (toolbars del navegador, etc.)

## Optimización

Todas las imágenes deben ser optimizadas antes de subirlas:

```bash
# Usando imagemagick para convertir a WebP
convert input.png -quality 85 -resize 1200x800 output.webp

# Usando cwebp (más control)
cwebp -q 85 -resize 1200 800 input.png -o output.webp
```

## Placeholders Temporales

Mientras no tengas las imágenes finales, puedes usar:

1. **Unsplash**: `https://source.unsplash.com/1200x800/?tech,dashboard`
2. **Placeholder.com**: `https://via.placeholder.com/1200x800/1c171e/ffffff?text=Project+Name`
3. **Generador de gradientes**: Crear fondos abstractos con Tailwind CSS

## Checklist Pre-Deploy

Antes de lanzar a producción, asegúrate de:

- [ ] Todas las imágenes están en formato WebP
- [ ] Ninguna imagen pesa más de 150KB
- [ ] Todas las rutas en `src/data/projects.ts` son correctas
- [ ] Las imágenes tienen alt text descriptivo
- [ ] Los mockups 3D muestran claramente el proyecto
- [ ] Los screenshots están limpios (sin elementos extraños)

## Performance Tips

- Primera imagen (liga-mockup.png) usa `loading="eager"` → debe estar super optimizada
- Resto de imágenes usan `loading="lazy"` → pueden ser ligeramente más pesadas
- Considera usar `<picture>` con fallback PNG si necesitas soporte IE11

---

**Next steps:** Reemplaza estos placeholders con imágenes reales antes del deploy a producción.
