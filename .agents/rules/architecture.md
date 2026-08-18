---
description: Screaming Architecture por features + convención de carpetas index.ts (componentes, hooks, utils, constants, types)
activation: paths
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Arquitectura

Dos capas: **dónde vive el código** (por feature) y **cómo se arma cada unidad** (carpeta con
`index.ts`, como en hd-igniter). Las dos son obligatorias.

Los nombres del dominio van en inglés según
[domain-vocabulary.md](../../../.agents/rules/domain-vocabulary.md). El español es solo para el texto
que lee el usuario — ver [strings-and-vocabulary.md](strings-and-vocabulary.md).

No existe `context/` en los features. Ver [state.md](state.md).

---

## 1. Dónde vive el código (Screaming Architecture)

Organización por **feature de negocio**, no por tipo de archivo. Si algo pertenece a un solo feature,
vive ahí; solo lo compartido por dos o más features sube a `src/`.

```
src/features/appointments/
├── routes/                         # páginas montadas en el router
│   └── AppointmentsCalendarPage/
│       ├── index.tsx               # la página es el index
│       └── types/index.ts
├── components/
│   └── AppointmentsDayView/
│       ├── index.tsx
│       ├── types/index.ts
│       ├── constants/index.ts
│       ├── hooks/useAppointmentsColumns/index.ts
│       ├── utils/getDaySlots/index.ts
│       └── components/             # subcomponentes solo del padre
│           └── DaySlot/
│               ├── index.tsx
│               └── types/index.ts
├── services/                       # API + hooks de React Query
│   └── useAppointments/index.ts
├── hooks/                          # hooks de UI del feature (no atados a un componente)
│   └── useAppointmentFilters/index.ts
├── store/                          # Zustand del feature, si hace falta
├── constants/index.ts
├── types/index.ts
└── index.ts                        # API pública del feature
```

Compartido en `src/`:

| Carpeta | Qué va |
|---|---|
| `components/` | UI transversal y layouts (no primitivas del design system) |
| `hooks/` | Hooks usados por ≥2 features |
| `utils/` | Funciones puras compartidas |
| `lib/` | Clientes y config de librerías (axios, react-query) |
| `routes/` | Router y guards de navegación |
| `config/` | Config de app |
| `types/` | Tipos compartidos entre features |

---

## 2. Cómo se arma cada unidad (convención index.ts)

Cada componente, hook, util o servicio vive en **su propia carpeta**. Los archivos de implementación
se llaman **`index.ts` / `index.tsx`** — nunca el nombre del feature como filename
(`Button.tsx`, `useDisclosure.ts` suelto). El nombre del concepto es el de la **carpeta**.

El `index.ts(x)` de implementación contiene **solo la implementación principal**:

- Prohibido declarar ahí interfaces, types o enums: van en `types/index.ts`.
- Prohibido declarar ahí constantes/configuraciones nombradas: van en `constants/index.ts`.
- Prohibido declarar helpers, formatters, mappers o type guards top-level: cada función va en
  `utils/{nombre}/index.ts`.
- Prohibido declarar dos componentes top-level en el mismo archivo: cada subcomponente va en
  `components/{Nombre}/index.tsx`.
- Se permiten callbacks/handlers internos que cierren sobre estado del componente o hook.
- En servicios, la función HTTP y su hook de React Query forman una sola operación y permanecen juntos;
  sus tipos y query keys sí se extraen.

```
MyComponent/
  index.tsx                 # implementación (o barrel que reexporta)
  types/index.ts            # props e interfaces del componente
  constants/index.ts        # constantes propias (opcional)
  utils/myHelper/index.ts   # helpers propios, cada uno en su carpeta
  hooks/useMyHook/index.ts  # hooks propios, cada uno en su carpeta
  components/               # subcomponentes solo de este padre
```

### Utils y hooks

Misma regla: una carpeta por unidad, `index.ts` adentro.

```
utils/formatBolivianos/index.ts
hooks/useDisclosure/index.ts
features/auth/hooks/useAuth/index.ts
```

Si el util/hook necesita tipos o constantes propias, van colocalizados:

```
utils/formatBolivianos/
  index.ts
  types/index.ts      # opcional
  constants/index.ts  # opcional
```

**No hay `helpers/` paralelo a `utils/`.** Una función pura es un util. Si hoy existe algo bajo
`helpers/`, tratálo como util al tocarlo: carpeta propia + `index.ts`.

### Constants

- Carpeta `constants/` con `index.ts` (o archivos temáticos reexportados por ese barrel).
- Valores en `CAPITAL_SNAKE_CASE`: `APPOINTMENT_STATUS_LABELS`, `MAX_PROFESSIONALS`.
- Sin magic numbers/strings sueltos en el componente: si se usa más de una vez o no es obvio, constante.

### Types

- Props e interfaces del componente → `types/index.ts` de esa carpeta.
- Tipos del feature → `features/<feature>/types/index.ts`.
- Tipos transversales → `src/types/`.
- Interfaces con prefijo `I` (`IAppointment`, `IAppointmentsDayViewProps`).
- Type aliases con prefijo `T` (`TAppointmentStatus`).
- Preferí `interface` para objetos y `type` para uniones/utilitarios.
- Sin bloques JSDoc en tipos: si un campo necesita explicación, un comentario de una línea sobre la
  restricción. El JSDoc sí aplica a utils/hooks cuando el comportamiento no se entiende por el nombre
  (`@param`, `@returns`).

### Subcomponentes

Solo los usa el padre → viven en `components/` **dentro** del padre, con la misma estructura.
Los usan dos o más componentes → suben a `components/` del feature o a `src/components/`.

---

## 3. Nombres

| Qué | Convención | Ejemplo |
|---|---|---|
| Carpeta de componente / página | PascalCase | `AppointmentsDayView/` |
| Archivo de implementación | `index.tsx` / `index.ts` | `AppointmentsDayView/index.tsx` |
| Carpeta de hook o servicio | camelCase con `use` | `useAppointments/` |
| Carpeta de util | camelCase descriptivo | `formatBolivianos/` |
| Constantes (valores) | `CAPITAL_SNAKE_CASE` | `MAX_DEPOSIT_HOURS` |
| Variables / funciones | camelCase | `getDaySlots` |
| Barrel | `index.ts` | |

---

## 4. Exports e imports

**Siempre exports nombrados, nunca `export default`.** Cada carpeta expone su API por el `index`;
los imports usan el alias `@/` y **rutas de carpeta**, no `.../index`:

```ts
// AppointmentsDayView/index.tsx — el componente vive en el index
export const AppointmentsDayView = ({ columns }: IAppointmentsDayViewProps) => { /* ... */ }

// features/appointments/components/index.ts — barrel del feature
export { AppointmentsDayView } from './AppointmentsDayView'
export type { IAppointmentsDayViewProps } from './AppointmentsDayView/types'

// consumo
import { AppointmentsDayView } from '@/features/appointments/components'
import { formatBolivianos } from '@/utils/formatBolivianos'
import { useDisclosure } from '@/hooks/useDisclosure'

// local al componente — relativo corto está bien
import type { IAppointmentsDayViewProps } from './types'
import { DAY_COLUMN_WIDTH } from './constants'
import { getDaySlots } from './utils/getDaySlots'
```

Mal: `from './utils/getDaySlots/index'`, `from '@/features/appointments/components/AppointmentsDayView/AppointmentsDayView'`.

Nunca atravieses la estructura interna de otro feature. Si necesitás algo de otro feature, sale por su
barrel (`features/<x>/index.ts`); si se vuelve frecuente, el símbolo debería subir a `src/`.

No importes desde el barrel raíz de un feature hacia adentro del mismo feature (riesgo de ciclos):
usá paths relativos o al path concreto del módulo hermano.

---

## 5. Patrones de implementación

- Desestructurá props en la firma del componente. Evitá spread de props desconocidas hacia el DOM
  (`{...rest}` solo cuando envolvéis un elemento nativo y el tipo lo restringe, p. ej. atributos HTML).
- Sin lógica compleja en el JSX: extraé a variables, utils o hooks.
- Un concepto = una implementación. Prohibido dejar dos hooks/componentes que resuelven lo mismo con
  nombres parecidos. Si reemplazás, borrá la vieja en el mismo cambio.
- Código nuevo sigue esta convención. Al tocar código viejo con `MyComponent.tsx` + barrel, migrá a
  `index.tsx` en el mismo cambio si el diff lo permite sin inflar el PR.
