---
description: Uso del design system, Tailwind y estados de carga y error
activation: paths
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
---

# UI y estilos

## Design system primero

`design-system-eduno` es la fuente de los componentes de UI. **Prohibido reimplementar un componente que la librería ya provee.**

Disponibles hoy, entre otros: `Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `RadioGroup`, `Label`, `Typography`, `Card`, `Badge`, `Tag`, `Alert`, `Dialog`, `Drawer`, `Sheet`, `Popover`, `Tooltip`, `Tabs`, `Accordion`, `Table`, `DataTable`, `DatePicker`, `Calendar`, `Stepper`, `Sidebar`, `Header`, `Breadcrumb`, `Searchbar`, `Progress`, `Skeleton`, `Spinner`/`PageLoader`, `EmptyState`, `ErrorField`, `FileUpload`, `Avatar`, `ProfileImage`, `Toast`, `Icons`.

```tsx
// BIEN
import { Button, Input, Typography } from 'design-system-eduno'

// MAL — botón artesanal con clases sueltas
<button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white">
```

Si falta un componente o le falta una variante, el cambio va **en el design system** (ver su propio `AGENTS.md`), no en un componente local que lo duplica. Componentes locales en `src/components/` solo para composiciones específicas del producto (layouts, widgets del dashboard), nunca para primitivas.

## Tailwind

Tailwind v3, clases **sin prefijo** en esta app: `className="flex items-center gap-4"`.

Las clases con prefijo `ed-` son internas del design system. No las uses acá: no están generadas por el Tailwind de esta app y no van a aplicar estilo.

Sin CSS modules, sin styled-components, sin archivos `.css` por componente. El único CSS global es `src/index.css`.

## Mobile-first

El dueño mira el dashboard desde el celular y la secretaria opera caja desde el mostrador. Escribí las clases base para móvil y agregá `sm:`/`md:`/`lg:` para arriba. Toda tabla necesita un plan para pantalla chica (scroll horizontal o layout de tarjetas), no se resuelve solo.

## Estados de carga, vacío y error

Los tres estados son parte de la feature, no un extra:

- Carga: `Skeleton` con la forma del contenido, o `PageLoader` en cambios de ruta. No un `<div>Loading...</div>`.
- Vacío: `EmptyState` con texto en español que diga qué hacer, no una tabla en blanco.
- Error: `toast.error` de Sonner para acciones, y un mensaje en la vista con opción de reintentar para fallos de carga.

## Accesibilidad mínima

Todo control interactivo es un `<button>` o un componente del design system, nunca un `<div onClick>`. Los iconos que van solos llevan `aria-label`. Los formularios usan `Label` asociado al input.
