---
description: Anatomía de pantallas del panel y vocabulario visual compartido
activation: paths
paths:
  - "src/features/**/*.tsx"
  - "src/components/**/*.tsx"
---

# Patrones de UI del panel

Complementa `ui-styling.md`. Acá no se redefine identidad de marca (primario, tipografía, tokens base):
se fija cómo se ve y se comporta *cualquier* pantalla del panel. Ninguna feature inventa una anatomía
propia.

Los siete principios de `docs/frontend-panel-v1.md` §2 son ley, sobre todo:

- Nada importante detrás de un hover (acciones = botones visibles con texto).
- Color **más** texto, nunca color solo.

## Cuatro anatomías

### 1. Listado

```
PageHeader (título + descripción + acción primaria a la derecha)
filtros / búsqueda (si aplica)
DataTable (densidad fija, FilterModeEnum.SERVER)
paginación al pie
```

Sirve para servicios, profesionales, sucursales, clientes y usuarios. Usá `PageHeader` y
`useResourceTable` (o paginación de servidor para clientes). No armar encabezados a mano.

### 2. Drawer de formulario

- Un solo tamaño: `size="sm"` del `Drawer` del design system.
- **En mobile el `Drawer` no entra del costado: sube desde abajo**, con la barra de agarre
  arriba, y se cierra empujándolo hacia abajo desde esa zona (barra + encabezado). Lo maneja el
  design system (`useIsCompactViewport` + `useDragToDismiss`), así que `side` y `size` solo
  describen el panel lateral de pantallas anchas. Cualquier `Sheet` propio que se abra en el
  celular sigue la misma regla: `side="bottom"`, `SheetGrabber` y gesto (ver `AgendaFilters`).
- Campos en orden de importancia (lo que la usuaria decide primero, primero).
- Footer fijo: primario a la derecha ("Guardar"), "Volver" al lado. Todo deshabilitado mientras
  `isPending`.
- Errores debajo del campo que los causa (`ErrorField` / mensaje de RHF).
- Confirmaciones irreversibles (desactivar) van por `ConfirmDialog`, no dentro del drawer.

### 3. Formulario largo en página

Secciones con título y descripción, cada una con su propio submit. Sirve para detalle de sucursal
y configuración del negocio. No meter todo en un solo "Guardar" gigante.

### 4. Ficha

Pantalla de lectura sobre una persona: clienta y profesional.

```
DetailHeader (volver + avatar + nombre + señal + acción operativa + Editar en outline)
grid de dos columnas en lg: identidad (19rem) | actividad (44rem)
  izquierda  → DetailSection: cómo contactarla, sus datos fijos, su resumen
  derecha    → lo que viene (el historial completo, si hay pestañas, es de la suya)
```

Cuando la ficha carga **más de un trabajo** —leer el estado de la persona y además
configurarla— se parte en pestañas (`Tabs` del design system) en vez de apilar todo en un
scroll:

- La pestaña activa vive en la URL (`?tab=`), y la primera **no** se escribe en la query
  string. Así se comparte o recarga la pantalla exacta, igual que la agenda.
- La primera pestaña es siempre la de lectura operativa (lo que se consulta todos los días)
  y es la que conserva el grid de dos columnas.
- Un editor de configuración va en **su propia** pestaña. La anatomía #4 es de lectura: un
  formulario por sección con su propio submit es la #3, y metido en la columna de identidad
  le gana el lugar de arriba a lo que se mira a diario.
- La barra va envuelta en `-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0`, para que en el
  celular scrollee la barra y no la página. Mientras carga, `SkeletonTabsList` reserva su
  alto para que no aparezca una fila nueva al montar.

Referencias: `ProfessionalDetailPage` (Resumen / Citas / Servicios / Horarios) y
`ClientDetailPage`.

Reglas propias:

- El nombre vive **solo** en el `DetailHeader`. Ninguna sección lo repite.
- La bajada del header dice algo de la persona (desde cuándo viene, cuánto hace que no
  aparece, qué turno tiene hoy), nunca describe la página **ni repite** un dato que una
  sección de abajo ya muestra. Un número que todavía se está contando no va: `null` y `0`
  no son lo mismo, y un "0 citas" equivocado es peor que ningún número.
- La acción primaria del header es la **operativa** sobre la persona —WhatsApp en la
  clienta, ver en agenda en el profesional— y "Editar" siempre queda en `variant="outline"`.
  Editar es lo que menos se hace: no puede ser el botón más fuerte de la pantalla.
- Los enlaces a otra pantalla del panel viajan por el contrato de query string de la
  pantalla destino (`useAgendaFilters` para la agenda) y con `resolveRoutePath`; nunca
  armando la ruta a mano.
- **En mobile la columna de actividad va primera**, y primera en el DOM, no solo en el
  orden visual: lo que sigue le gana al dato fijo, y el foco tiene que seguir a lo que se
  ve. Desde `lg` se reordena con `lg:order-*`.
- Cero cajas nuevas: `DetailSection` agrupa con título chico en mayúsculas, aire y, cuando hace
  falta marcar estado, relleno tonal (`bg-muted/40`). Vale la regla de una superficie por vista.
- Los números no pesan todos igual: uno es el titular y el resto es metadato. El color aparece
  solo cuando significa algo (plantones > 0).
- Cada cita del historial abre `AppointmentDetailDrawer`. Una ficha que no se puede tocar es un
  reporte, no una herramienta.

## Vocabulario compartido

| Pieza | Dónde | Regla |
|---|---|---|
| `StatusBadge` | `src/components/StatusBadge` | Único para activo / inactivo. Texto siempre visible. |
| Lista de equipo | `features/professionals/components/ProfessionalRow` | Las personas viven en una sola superficie: avatar con tint de identidad, nombre y servicios a la izquierda; hoy (turno + citas del día en una celda) y días que atiende en columnas compartidas; acciones `ghost` visibles. La columna de sucursal existe solo en el alcance "todas". Cada label dice qué contesta la columna, no su abreviatura. En mobile la fila se apila, no se convierte en otra tarjeta. |
| `WeekStrip` | `src/components/WeekStrip` | La semana de un vistazo. Peso y color, un solo acento (hoy); cada día abre el mismo tooltip panel con sus horarios (una sucursal → solo el rango; varias → una línea por sucursal) más el texto accesible, sin siete casilleros pintados. |
| `BranchIcon` / `BranchTag` / `BranchSelector` | `src/components/` | Sucursal = un solo glifo (el del sidebar). `BranchTag` para "dónde atiende" con `+N`, nunca badge de estado: `variant="meta"` al lado de un nombre (con icono), `variant="value"` cuando contesta una columna ya etiquetada. `BranchSelector` para elegir sucursal, con el icono en el trigger y en cada opción; ningún `Selector` de sucursales se arma a mano. |
| `ProfessionalAvatar` + `getAvatarTint` | `features/professionals/components/ProfessionalAvatar` | Avatar de una persona con su tint de identidad (paleta fija de seis). Identidad, no estado; inactivo → neutro. Único lugar con hue fuera de `primary` y la escala semántica. |
| `DetailHeader` / `DetailSection` | `src/components/` | Encabezado y agrupador de fichas y detalles. `PageHeader` queda para listados y config. |
| `WeeklySchedule` | `src/components/WeeklySchedule` | Semana día por día para leer. `formatWeeklyHours` es para celdas de tabla. |
| Celdas | `src/components/table-cells` | Dinero (`formatMoney`), duración, equipo, horario resumido. |
| Acciones de fila | botones visibles | Prohibido menú de tres puntos: en touch es una trampa. |
| Carga de tabla | `Skeleton` del DataTable | No un spinner suelto. |
| Vacío | `EmptyState` | Con la acción que corresponde (ej. "Agregar servicio"). |
| Error de carga | `Alert` | Con opción de reintentar. Errores de mutación → toast. |
| Espaciado | `gap-4` / `gap-5` / `p-4` / `p-6` | Escala corta; nada fuera de ella. |
| Iconos | `design-system-eduno` | Un icono por concepto, el mismo en las seis pantallas. Lucide no es dependencia directa. |

## Motion

`framer-motion` está instalado. Presupuesto:

- Entrada de drawers: sí.
- Feedback de una fila que cambió de estado: sí.
- Animación ambiental: no.
- Respetar `prefers-reduced-motion`.

## Pantalla de referencia

`/app/services` es el molde vivo. Antes de inventar un patrón nuevo en otra feature, mirá Servicios.
Si el patrón no alcanza, se ajusta acá (regla + componentes compartidos) y después se replica.
