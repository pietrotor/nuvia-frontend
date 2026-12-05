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

Pantalla de lectura sobre una persona: clienta y profesional. Se lee de arriba abajo en
tarjetas hermanas (`DetailPanel`, nunca anidadas), cada una con un título escrito como frase
(`text-sm font-semibold`, no la etiqueta chica en mayúsculas):

```
DetailHeader (volver + avatar lg con halo + nombre + señal + acción operativa + Editar en outline)
KeyFactsCard a lo ancho: tres cifras con su línea de contexto
grid xl: columna principal | columna lateral de 20rem
  principal → UpcomingAppointmentsPanel (la próxima destacada) + AppointmentHistoryPanel (por mes)
  lateral   → lo fijo de la persona, cada tarjeta con el acceso a donde se cambia
```

- Las piezas compartidas son `DetailPanel` y `KeyFactsCard` (`src/components/`) y
  `UpcomingAppointmentsPanel` / `AppointmentHistoryPanel` / `AppointmentListRow`
  (`features/appointments/components`, con `perspective` para nombrar a la otra persona de la
  cita). Una ficha nueva las compone; no copia su markup.
- En mobile las cifras quedan en tres columnas compactas y todo lo demás se apila: primero la
  actividad, después lo fijo.

**Pestañas solo cuando hay dos trabajos distintos.** Partir en pestañas la misma lista de citas
o los mismos datos obliga a adivinar dónde está cada cosa: todo lo que se consulta seguido va
en la primera pestaña, aunque sea larga. Si además hay configuración que se toca una vez y se
olvida (avisos, horarios por servicio), va en una segunda pestaña "Ajustes":

- `TabsList variant="line"` del design system: subrayado de acento, icono + etiqueta, sin la
  bandeja gris del segmented control (que queda para filtros de vista, no para navegar
  secciones de una página).
- La pestaña activa vive en la URL (`?tab=`) y la primera **no** se escribe. Un valor que ya no
  existe cae en la primera.
- Desde el resumen, la tarjeta que muestra el estado de un ajuste lleva el botón que abre esa
  pestaña ("Configurar avisos"): el dueño llega a la configuración desde el dato, no buscándola.
- Los ajustes son la anatomía #3 dentro de `DetailPanel`: cada tarjeta con su propio submit,
  en una columna de `max-w-3xl`.

Referencias: `ClientDetailPage` (solo lectura, sin pestañas) y `ProfessionalDetailPage`
(Resumen / Ajustes).

Reglas propias:

- El nombre vive **solo** en el `DetailHeader`. Ninguna sección lo repite.
- La bajada del header dice algo de la persona (desde cuándo viene, en qué sucursal se lee),
  nunca describe la página **ni repite** un dato que una tarjeta de abajo ya muestra. Un número
  que todavía se está contando no va: `null` y `0` no son lo mismo, y un "0 citas" equivocado
  es peor que ningún número.
- La acción primaria del header es la **operativa** sobre la persona —WhatsApp en la
  clienta, ver en agenda en el profesional— y "Editar" siempre queda en `variant="outline"`.
  Editar es lo que menos se hace: no puede ser el botón más fuerte de la pantalla.
- Los enlaces a otra pantalla del panel viajan por el contrato de query string de la
  pantalla destino (`useAgendaFilters` para la agenda) y con `resolveRoutePath`; nunca
  armando la ruta a mano.
- Los números no pesan todos igual: uno es el titular y el resto es metadato. El color aparece
  solo cuando significa algo: si el problema es un plantón, se marca su línea
  (`isDetailAlert`), no la cifra de atendidas.
- Cada cita abre `AppointmentDetailDrawer`. Una ficha que no se puede tocar es un reporte,
  no una herramienta.

## Vocabulario compartido

| Pieza | Dónde | Regla |
|---|---|---|
| `StatusBadge` | `src/components/StatusBadge` | Único para activo / inactivo. Texto siempre visible. |
| Lista de equipo | `features/professionals/components/ProfessionalRow` | Las personas viven en una sola superficie: avatar con tint de identidad, nombre y servicios a la izquierda; hoy (turno + citas del día en una celda) y días que atiende en columnas compartidas; acciones `ghost` visibles. La columna de sucursal existe solo en el alcance "todas". Cada label dice qué contesta la columna, no su abreviatura. En mobile la fila se apila, no se convierte en otra tarjeta. |
| `WeekStrip` | `src/components/WeekStrip` | La semana de un vistazo. Peso y color, un solo acento (hoy); cada día abre el mismo tooltip panel con sus horarios (una sucursal → solo el rango; varias → una línea por sucursal) más el texto accesible, sin siete casilleros pintados. |
| `BranchIcon` / `BranchTag` / `BranchSelector` | `src/components/` | Sucursal = un solo glifo (el del sidebar). `BranchTag` para "dónde atiende" con `+N`, nunca badge de estado: `variant="meta"` al lado de un nombre (con icono), `variant="value"` cuando contesta una columna ya etiquetada. `BranchSelector` para elegir sucursal, con el icono en el trigger y en cada opción; ningún `Selector` de sucursales se arma a mano. |
| `ProfessionalAvatar` + `getAvatarTint` | `features/professionals/components/ProfessionalAvatar` | Avatar de una persona con su tint de identidad (paleta fija de seis). Identidad, no estado; inactivo → neutro. Único lugar con hue fuera de `primary` y la escala semántica. |
| `DetailHeader` / `DetailPanel` / `KeyFactsCard` | `src/components/` | Encabezado, tarjeta y cifras de una ficha. `DetailSection` queda para agrupar dentro de drawers; `PageHeader` para listados y config. |
| `WeeklySchedule` | `src/components/WeeklySchedule` | Semana día por día para leer; `today` marca el día del negocio. `formatWeeklyHours` es para celdas de tabla. |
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
