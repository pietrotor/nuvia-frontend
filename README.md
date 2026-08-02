# React + TypeScript + Vite

Base project con React, TypeScript y Vite.

## Code Guidelines

### Arquitectura de Carpetas

Basada en Screaming Architecture adaptada. La lógica de negocio se organiza por **features/módulos**.

```
src/
├── features/                    # Módulos de negocio
│   └── properties/              # Ejemplo: módulo de propiedades
│       ├── routes/              # Páginas (van directo al router.tsx)
│       ├── components/          # Componentes exclusivos del módulo
│       ├── services/            # Llamadas al backend
│       ├── hooks/               # Hooks del módulo (si aplica)
│       ├── context/             # Context del módulo (si aplica)
│       ├── utils/               # Utilidades del módulo (si aplica)
│       ├── lib/                 # Librerías del módulo (si aplica)
│       └── types/               # Tipos del módulo (si aplica)
│
├── components/                  # Componentes compartidos/comunes
├── hooks/                       # Hooks compartidos
├── utils/                       # Utilidades compartidas
├── types/                       # Tipos compartidos
├── lib/                         # Librerías compartidas
├── services/                    # Servicios compartidos
└── routes/                      # Configuración del router
```

### Estructura de Componentes/Páginas

Cada componente sigue esta estructura:

```
Button/
├── Button.tsx                   # Componente principal
├── index.ts                     # Re-export del componente
├── types/
│   └── index.ts                 # Interfaces y types
├── constants/
│   └── index.ts                 # Constantes
├── hooks/
│   └── useButtonState/
│       └── index.ts             # Hook con su lógica
└── utils/
    └── formatButtonText/
        └── index.ts             # Utilidad con su lógica
```

### Convenciones de Naming

#### Archivos
| Tipo | Formato | Ejemplo |
|------|---------|---------|
| Componentes | `PascalCase` | `Button.tsx`, `PropertyCard.tsx` |
| Hooks | `camelCase` + prefijo `use` | `useProperties.ts` |
| Utils/Helpers | `camelCase` | `formatPrice.ts` |
| Constantes (archivo) | `camelCase` | `constants.ts` |
| Constantes (valores) | `UPPER_SNAKE_CASE` | `MAX_ITEMS`, `API_URL` |

#### Tipos e Interfaces
- **Interfaces**: Prefijo `I` → `IButtonProps`, `IProperty`
- **Types**: Prefijo `T` → `TPropertyStatus`, `TButtonVariant`
- Preferir `interface` sobre `type` cuando sea posible

### Imports

#### Orden de imports
1. Externos (react, librerías)
2. Internos (components, hooks, utils)
3. Tipos
4. Estilos

```tsx
// Externos
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

// Internos
import { Button } from '@/components/Button';
import { useProperties } from '@/features/properties/hooks';

// Tipos
import type { IProperty } from '@/features/properties/types';

// Estilos
import './styles.css';
```

#### Path Aliases
Usar aliases en lugar de imports relativos largos:
```tsx
// Bien
import { Button } from '@/components/Button';

// Evitar
import { Button } from '../../../components/Button';
```

### Exports

- Usar **barrel files** (`index.ts`) para re-exportar desde carpetas
- Preferir **named exports** sobre default exports

```tsx
// Button/index.ts
export { Button } from './Button';
export type { IButtonProps } from './types';
```

### Servicios

Nombrar funciones con verbos descriptivos:

```tsx
// services/propertyService.ts
export const getProperties = () => { ... }
export const getPropertyById = (id: string) => { ... }
export const createProperty = (data: IProperty) => { ... }
export const updateProperty = (id: string, data: IProperty) => { ... }
export const deleteProperty = (id: string) => { ... }
```

### Componentes

- Props siempre con interface: `IButtonProps`
- Un componente por archivo
- Estilos en archivo separado si son extensos

```tsx
// Button.tsx
import type { IButtonProps } from './types';

export const Button = ({ children, variant = 'primary' }: IButtonProps) => {
  return <button className={variant}>{children}</button>;
};
```
