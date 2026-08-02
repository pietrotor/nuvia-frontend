# AGENTS.md — nuvia-frontend

App web de Nuvi (panel de la dueña + superficies web del producto): React 19 + TypeScript + Vite,
React Router v7, TanStack Query, Zustand, Tailwind v3 y el design system `design-system-eduno`.
Package manager: **pnpm**.

Antes de escribir código leé el spec del producto en [../docs/prd-nuvi-v1.md](../docs/prd-nuvi-v1.md) y el overview de este proyecto en [CLAUDE.md](CLAUDE.md).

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

Nació como el starter `rentapro-front`. El feature `properties/` es del starter y va a ser reemplazado
por el dominio Nuvi (agenda, citas, conversaciones, señas, paquetes, reportes, onboarding); **no lo
tomes como referencia de estilo sin contrastar con las reglas**. El feature `auth/` sí es buena referencia.
