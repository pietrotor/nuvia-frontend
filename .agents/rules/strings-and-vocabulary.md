---
description: Strings de UI en español, centralización y vocabulario Nuvi
activation: paths
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Strings y vocabulario

## Código en inglés, texto en español

Los identificadores (componentes, hooks, tipos, props, rutas de API) van en inglés, con los nombres del
glosario de [domain-vocabulary.md](../../../.agents/rules/domain-vocabulary.md).

Cualquier texto que vea un usuario va en español (registro de Bolivia): labels, botones, placeholders,
mensajes de error, estados vacíos, títulos de página, textos de carga. Incluye lo que suele quedar en
inglés por descuido: `"Loading..."`, `"No data"`, `"Something went wrong"`.

```tsx
// BIEN
<EmptyState title="Todavía no hay citas para hoy" action={<Button>Nueva cita</Button>} />

// MAL: identificador en español y texto en inglés, justo al revés
<EstadoVacio title="No appointments yet" />
```

El `lang` del documento es `es` y las fechas se formatean para Bolivia (`es-BO`). Los montos **no** llevan
moneda hardcodeada: la API devuelve `{ amount, currency, symbol }` y el símbolo que se muestra es el que
viene ahí, porque el negocio puede cobrar en algo que no sea `Bs`.

## No hardcodear el nombre del agente

El nombre del bot es configuración del negocio (default "Vale"). En UI usá el valor del tenant
(`agentName`), no el literal `"Vale"` salvo como placeholder de onboarding.

## Centralización

Los strings que se repiten o son parte del producto no viven inline:

- Mensajes de validación: `@/utils/validations/messages.ts`.
- Etiquetas de estados y enums: `constants/` del feature (por ejemplo `appointment-statuses.ts` con
  `{ pending_deposit: 'Pendiente de seña', confirmed: 'Confirmada', ... }`), nunca un `switch` con
  strings dentro de un componente.
- Mensajes de error de la API: no los reescribas. El backend devuelve `code` + `message` en español;
  usá el `message` para mostrar y el `code` para decidir.
- Breadcrumbs: `handle.breadcrumb` en la definición de la ruta.
- Nombre del negocio y datos del tenant: del estado de sesión, no de `@/config`.

Un texto de una sola aparición y sin reutilización puede ir inline; uno que aparece dos veces, ya no.

## Tono

Tono cuidado, alineado al PRD: el agente es transparente, no da consejos médicos, y la UI hacia la
dueña es directa y clara.
