---
description: Screaming Architecture por features, estructura de carpetas y convenciones de nombres
activation: paths
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Arquitectura por features

El código se organiza por **feature de negocio**, no por tipo de archivo. Si algo pertenece a un solo
feature, vive dentro de ese feature; solo lo compartido por dos o más features sube a `src/`.

Los nombres de los conceptos del dominio van en inglés y salen del glosario de
[domain-vocabulary.md](../../../.agents/rules/domain-vocabulary.md) (`appointments`, no `citas`). El español es
solo para el texto que lee el usuario, ver [strings-and-vocabulary.md](strings-and-vocabulary.md).

```
src/features/appointments/
├── routes/                    # páginas montadas en el router
│   └── AppointmentsCalendarPage/
│       ├── AppointmentsCalendarPage.tsx
│       └── index.ts
├── components/                # componentes propios del feature
│   └── AppointmentsDayView/
│       ├── AppointmentsDayView.tsx
│       ├── hooks/useAppointmentsColumns.tsx
│       ├── types/index.ts
│       └── index.ts
├── services/                  # llamadas a la API + hooks de React Query
│   └── useAppointments/index.ts
├── hooks/                     # lógica de UI reutilizable del feature
├── store/                     # estado cliente del feature (Zustand), si hace falta
├── constants/
├── types/index.ts
└── index.ts
```

Compartido: `src/components/` (UI transversal y layouts), `src/hooks/`, `src/lib/` (clientes y config de
librerías), `src/routes/`, `src/utils/`, `src/config/`, `src/types/`.

No existe `context/` en los features. Ver [state.md](state.md).

## Nombres

| Qué | Convención | Ejemplo |
|---|---|---|
| Carpeta de componente o página | PascalCase, igual que el componente | `AppointmentsDayView/` |
| Archivo de componente | PascalCase | `AppointmentsDayView.tsx` |
| Carpeta de servicio o hook | camelCase con prefijo `use` | `useAppointments/` |
| Archivo de hook dentro de su carpeta | `index.ts` | `hooks/useAppointmentForm/index.ts` |
| Hook suelto compartido | camelCase | `hooks/useDisclosure.ts` |
| Constantes | kebab-case | `constants/appointment-statuses.ts` |
| Barrel | `index.ts` | |

Interfaces con prefijo `I` (`IAppointment`, `IAppointmentsDayViewProps`), type aliases con prefijo `T`
(`TAppointmentStatus`). Preferí `interface` para objetos y `type` para uniones y utilitarios.

No documentes los tipos con bloques JSDoc: si un campo necesita explicación, va un comentario de una línea
sobre la restricción, no un párrafo describiendo el nombre.

## Exports

**Siempre exports nombrados, nunca `export default`.** Cada carpeta expone un `index.ts` que reexporta su
API pública, y los imports usan el alias `@/`:

```ts
// index.ts
export { AppointmentsDayView } from './AppointmentsDayView'
export type { IAppointmentsDayViewProps } from './types'

// consumo
import { AppointmentsDayView } from '@/features/appointments/components'
```

Nunca importes atravesando la estructura interna de otro feature
(`@/features/appointments/components/AppointmentsDayView/AppointmentsDayView`). Si necesitás algo de otro
feature, sale por su barrel; si eso se vuelve frecuente, es señal de que el componente debería subir a
`src/components/`.

## Una implementación por concepto

Prohibido tener dos hooks, componentes o formularios que resuelven lo mismo con nombres parecidos —o peor,
con el mismo nombre de export en carpetas distintas. Si vas a reemplazar una implementación, borrá la vieja
en el mismo cambio; no la dejes "por si acaso".
