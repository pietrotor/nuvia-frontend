# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Type-check and build for production
pnpm lint         # Run ESLint
pnpm start        # Preview production build
```

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Query (TanStack Query) for server state
- React Router DOM v7 for routing
- React Hook Form for forms
- Axios for HTTP requests
- Sonner for toast notifications
- design-system-eduno (internal component library)

## Architecture

**Screaming Architecture**: Business logic organized by features/modules.

```
src/
├── features/           # Feature modules (properties/, users/, etc.)
│   └── [module]/
│       ├── routes/     # Pages exported to router.tsx
│       ├── components/ # Module-specific components
│       ├── services/   # Backend API calls
│       ├── hooks/      # Module hooks
│       ├── context/    # Module context
│       └── types/      # Module types
├── components/         # Shared components
├── hooks/              # Shared hooks
├── lib/                # Axios client, React Query config
├── routes/             # Router configuration (router.tsx)
├── providers/          # App providers
└── utils/              # Shared utilities and constants
```

## Code Conventions

**Naming:**
- Interfaces: `I` prefix → `IButtonProps`
- Types: `T` prefix → `TButtonVariant`
- Prefer `interface` over `type`

**Component structure:**
```
Button/
├── Button.tsx      # Component
├── index.ts        # Re-export
├── types/index.ts  # Types
└── hooks/useName/index.ts  # Hooks
```

**Imports:** Use `@/` alias → `import { Button } from '@/components/Button'`

**Exports:** Named exports, barrel files (`index.ts`) for re-exports.

**Services:** Verb naming → `getProperties()`, `createProperty()`, `updateProperty()`

## Key Files

- `src/routes/router.tsx` - Route definitions with lazy loading
- `src/lib/axios.ts` - Axios client with auth interceptor (uses js-cookie)
- `src/lib/react-query.ts` - Query client configuration
- `src/main.tsx` - App entry with providers (QueryClient, Theme, Router)
