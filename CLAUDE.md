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
- Tailwind CSS v3
- React Query (TanStack Query) for server state
- React Router DOM v7 for routing
- React Hook Form for forms
- Axios for HTTP requests
- Sonner for toast notifications
- design-system-eduno (internal component library)

## Architecture

**Screaming Architecture** (where code lives) + **index.ts folder convention** (how each unit is
built). Full rules: [.agents/rules/architecture.md](.agents/rules/architecture.md).

```
src/
├── features/                 # by business domain
│   └── [feature]/
│       ├── routes/           # pages for the router
│       ├── components/       # feature UI (each in its own folder)
│       ├── services/         # API + React Query hooks
│       ├── hooks/            # feature UI hooks
│       ├── store/            # Zustand if needed (no context/)
│       ├── constants/
│       ├── types/
│       └── index.ts          # public API of the feature
├── components/               # shared UI / layouts
├── hooks/                    # shared hooks (≥2 features)
├── utils/                    # shared pure functions (no parallel helpers/)
├── lib/                      # axios, react-query, etc.
├── routes/
├── providers/
├── config/
└── types/
```

## Code Conventions

**Unit folder (component / hook / util / service):** everything is `index.ts(x)` — the folder name
is the concept name. Colocate `types/`, `constants/`, `hooks/`, `utils/`, and parent-only
`components/` inside that folder.

```
AppointmentsDayView/
├── index.tsx
├── types/index.ts
├── constants/index.ts
├── hooks/useAppointmentsColumns/index.ts
├── utils/getDaySlots/index.ts
└── components/DaySlot/index.tsx
```

**Naming:** interfaces `I…`, type aliases `T…`, constants `CAPITAL_SNAKE_CASE`, prefer `interface`
for objects. **Exports:** named only, never `default`. **Imports:** `@/` + folder path (never
`.../index`). **Services:** verb naming → `getAppointments()`, `createAppointment()`.

## Key Files

- `src/routes/router.tsx` - Route definitions with lazy loading
- `src/lib/axios.ts` - Axios client with auth interceptor (uses js-cookie)
- `src/lib/react-query.ts` - Query client configuration
- `src/main.tsx` - App entry with providers (QueryClient, Theme, Router)
