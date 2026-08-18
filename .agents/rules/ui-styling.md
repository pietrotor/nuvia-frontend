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

## Superficies: una sola caja por vista

El error más común y más feo es **cajas dentro de cajas**: un `div` con borde y fondo, adentro
otro `div` con borde, y adentro otro. Cada borde extra es una línea más que el ojo tiene que
procesar sin que aporte información. Prohibido.

**Presupuesto: una sola superficie por vista.** Una superficie es un contenedor que se dibuja
solo: tiene borde, o fondo propio (`bg-card`), o sombra. `Card`, `Sheet`, `Dialog`, `Popover` y
la caja del calendario ya son superficies. Todo lo que va adentro de una superficie **no vuelve
a dibujar una caja**.

Para agrupar contenido adentro de una superficie hay tres recursos, y se usa **uno solo**, nunca
dos combinados:

| Recurso | Cómo | Cuándo |
|---|---|---|
| Espacio + título | `gap-*` y un `<p className="text-sm font-medium">` | Grupos de campos, columnas de filtros. Es el default. |
| Una línea divisoria | `border-t border-border pt-4` o `divide-y divide-border` | Ítems repetidos (días, FAQs, filas de una lista). |
| Relleno tonal sin borde | `bg-muted/40`, `bg-primary/5` | Marcar selección o estado, no estructura. |

```tsx
// MAL — caja adentro de la Card, con header con borde adentro de la caja
<Card>
  <CardContent>
    <section className="rounded-xl border border-border bg-card">
      <header className="border-b border-border px-4 py-3">Profesionales</header>
      <div className="p-2">{items}</div>
    </section>
  </CardContent>
</Card>

// BIEN — la Card es la única caja; adentro, título y espacio
<Card>
  <CardContent className="flex flex-col gap-3">
    <p className="text-sm font-medium">Profesionales</p>
    <div>{items}</div>
  </CardContent>
</Card>
```

Reglas que se derivan de esto:

- No pongas `border` + `bg-card` + `shadow` en un elemento que ya vive adentro de una `Card`,
  `Sheet` o `Dialog`. El fondo ya es ese.
- Una lista de ítems repetidos no es una pila de tarjetas: son filas separadas por hairline
  (`divide-y`) o solo por espacio. Reservá la tarjeta para cuando el ítem es navegable por sí solo.
- `border-b` / `border-t` como **divisoria** de un header o footer de una superficie está bien:
  es una línea, no una caja. Lo que no va es cerrar los cuatro lados adentro de otra caja.
- Los controles con borde propio (botones `outline`, chips `rounded-full`, segmented controls,
  inputs) no cuentan como superficie: son controles. No los envuelvas en otro `div` con borde.
- Un solo nivel de sombra en la pantalla (`shadow-surface`, y `shadow-surface-raised` cuando la
  superficie responde al puntero). Sin sombras apiladas ni `shadow-sm/md/lg` de Tailwind.

Antes de agregar `border` a un `div`, preguntate qué información aporta esa línea. Si la respuesta
es "separar visualmente", usá espacio o un cambio de tono. Si es "esto es una pieza aparte en la
que se puede hacer clic", es una superficie: se dibuja con `shadow-surface`, no con un borde.

Cómo se le da profundidad y jerarquía a una superficie sin volver a llenarla de líneas está en
[ui-depth-and-hierarchy.md](ui-depth-and-hierarchy.md).

## Mobile-first

El dueño mira el dashboard desde el celular y la secretaria opera caja desde el mostrador. Escribí las clases base para móvil y agregá `sm:`/`md:`/`lg:` para arriba. Toda tabla necesita un plan para pantalla chica (scroll horizontal o layout de tarjetas), no se resuelve solo.

## Estados de carga, vacío y error

Los tres estados son parte de la feature, no un extra:

- Carga: `Skeleton` con la forma del contenido, o `PageLoader` en cambios de ruta. No un `<div>Loading...</div>`.
- Vacío: `EmptyState` con texto en español que diga qué hacer, no una tabla en blanco.
- Error: `toast.error` de Sonner para acciones, y un mensaje en la vista con opción de reintentar para fallos de carga.

## Accesibilidad mínima

Todo control interactivo es un `<button>` o un componente del design system, nunca un `<div onClick>`. Los iconos que van solos llevan `aria-label`. Los formularios usan `Label` asociado al input.
