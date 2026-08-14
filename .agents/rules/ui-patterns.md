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
DetailHeader (volver + avatar + nombre + señal + acción primaria)
grid de dos columnas en lg: identidad (19rem) | actividad (44rem)
  izquierda  → DetailSection: cómo contactarla, sus datos fijos, su resumen
  derecha    → próximas citas y después el historial agrupado por mes
```

Reglas propias:

- El nombre vive **solo** en el `DetailHeader`. Ninguna sección lo repite.
- La bajada del header dice algo de la persona (desde cuándo viene, cuánto hace que no
  aparece), nunca describe la página.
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
