# AGENTS.md — nuvia-frontend

App web de Nuvi (panel de la dueña + superficies web del producto): React 19 + TypeScript + Vite,
React Router v7, TanStack Query, Zustand, Tailwind v3 y el design system `design-system-eduno`.
Package manager: **pnpm**.

Antes de escribir código leé el producto ([../docs/prd-nuvi-v1.md](../docs/prd-nuvi-v1.md)), la
arquitectura ([../docs/architecture.md](../docs/architecture.md)) y el overview de este proyecto en
[CLAUDE.md](CLAUDE.md). Booking web y panel consumen la **misma** API de availability/appointments que
el agente — no calcules slots en el cliente.

## Comandos

```bash
pnpm install
pnpm dev
pnpm build          # tsc -b && vite build
pnpm lint           # correr antes de terminar cualquier tarea
```

## Decisiones fijas

- **Se queda en Vite + React Router.** No propongas un rewrite a Next.js.
- **Tailwind v3**, no v4 (el `CLAUDE.md` de este proyecto puede decir v4 y estar equivocado).
- El panel es **mobile-first**: la dueña lo usa desde el celular.

## Reglas

| Regla | Aplica a |
|---|---|
| [.agents/rules/architecture.md](.agents/rules/architecture.md) | `src/**/*.{ts,tsx}` |
| [.agents/rules/routing.md](.agents/rules/routing.md) | `src/routes/**`, `src/features/**/routes/**` |
| [.agents/rules/data-fetching.md](.agents/rules/data-fetching.md) | `src/features/**/services/**`, `src/lib/**` |
| [.agents/rules/state.md](.agents/rules/state.md) | `src/**/*.{ts,tsx}` |
| [.agents/rules/forms.md](.agents/rules/forms.md) | `src/**/*.tsx` |
| [.agents/rules/ui-styling.md](.agents/rules/ui-styling.md) | `src/**/*.tsx` |
| [.agents/rules/strings-and-vocabulary.md](.agents/rules/strings-and-vocabulary.md) | `src/**/*.{ts,tsx}` |

Más el vocabulario de dominio transversal: [../.agents/rules/domain-vocabulary.md](../.agents/rules/domain-vocabulary.md).

## Estado del proyecto

Nació como el starter `rentapro-front`. Su dominio (el feature `properties/`) ya fue eliminado, junto con
el código muerto y los restos de configuración de otros productos. Lo que queda del starter es la
infraestructura: guards de auth, layout con sidebar, `RouterManager`, hooks compartidos y la capa de axios.

El plan de construcción por fases está en [../docs/frontend-panel-v1.md](../docs/frontend-panel-v1.md).
El feature `auth/` todavía modela roles de otro producto (`ADMIN`/`USER`, `roles` como array): se reescribe
contra `/auth/login` y `/auth/me` con los roles de Nuvi (`owner`, `staff`, `superadmin`) en la fase F2.

Los tokens de color del design system están conectados al Tailwind de la app
([tailwind.config.js](tailwind.config.js)): usá `bg-background`, `text-muted-foreground`,
`border-border` y no inventes colores sueltos.
