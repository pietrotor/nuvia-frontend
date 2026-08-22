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

## Skills (obligatorio en UI)

Los skills no se disparan solos: leé el `SKILL.md` que corresponda **antes** de tocar UI.
No cargues todos a la vez — elegí según la tabla. `design-system-eduno` y las reglas
`ui-styling` / `ui-patterns` mandan sobre tokens y componentes; ningún skill puede inventar
paletas ni primitivas que contradigan el DS.

| Superficie / pedido | Skill (leé el SKILL.md) |
|---|---|
| Cualquier UI (criterios UX, a11y, stack React) | [ui-ux-pro-max](.agents/skills/ui-ux-pro-max/SKILL.md) — siempre, más el `search.py` |
| Panel, agenda, settings, tablas, UI de producto | [interface-design](.agents/skills/interface-design/SKILL.md) |
| Pasada anti-slop (spacing, jerarquía, tipo) | [baseline-ui](.agents/skills/baseline-ui/SKILL.md) |
| Booking público, landing, marketing | [design-taste-frontend](.agents/skills/design-taste-frontend/SKILL.md) (Taste) + [frontend-design](.agents/skills/frontend-design/SKILL.md) |
| Review contra guidelines web | [web-design-guidelines](.agents/skills/web-design-guidelines/SKILL.md) |
| Redesign / polish de craft grande | [impeccable](.agents/skills/impeccable/SKILL.md) |

`design-taste-frontend` es **Taste**: landings y páginas públicas, no dashboards. Para el
panel usá `interface-design` + `baseline-ui`.

```bash
# cwd: nuvia-frontend — obligatorio en cualquier trabajo de UI
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<product industry keywords>" --design-system -p "Nuvi"
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --domain ux
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --stack react
```

## Reglas

| Regla | Aplica a |
|---|---|
| [.agents/rules/architecture.md](.agents/rules/architecture.md) | `src/**/*.{ts,tsx}` |
| [.agents/rules/routing.md](.agents/rules/routing.md) | `src/routes/**`, `src/features/**/routes/**` |
| [.agents/rules/data-fetching.md](.agents/rules/data-fetching.md) | `src/features/**/services/**`, `src/lib/**` |
| [.agents/rules/state.md](.agents/rules/state.md) | `src/**/*.{ts,tsx}` |
| [.agents/rules/forms.md](.agents/rules/forms.md) | `src/**/*.tsx` |
| [.agents/rules/ui-skills.md](.agents/rules/ui-skills.md) | `src/**/*.{tsx,css}` — ruteo de skills de UI |
| [.agents/rules/ui-styling.md](.agents/rules/ui-styling.md) | `src/**/*.tsx` |
| [.agents/rules/ui-depth-and-hierarchy.md](.agents/rules/ui-depth-and-hierarchy.md) | `src/**/*.tsx` |
| [.agents/rules/ui-patterns.md](.agents/rules/ui-patterns.md) | `src/features/**/*.tsx`, `src/components/**/*.tsx` |
| [.agents/rules/strings-and-vocabulary.md](.agents/rules/strings-and-vocabulary.md) | `src/**/*.{ts,tsx}` |

Más el vocabulario de dominio transversal: [../.agents/rules/domain-vocabulary.md](../.agents/rules/domain-vocabulary.md).

## Estado del proyecto

Nació como el starter `rentapro-front`. Su dominio (el feature `properties/`) ya fue eliminado, junto con
el código muerto y los restos de configuración de otros productos. Lo que queda del starter es la
infraestructura: guards de auth, layout con sidebar, `RouterManager`, hooks compartidos y la capa de axios.

El plan de construcción por fases está en [../docs/frontend-panel-v1.md](../docs/frontend-panel-v1.md).
`auth/` ya habla el contrato de Nuvi: `role` singular con `owner` / `staff` / `superadmin`, y el login
responde `{ token, user }`.

Los tokens de color del design system están conectados al Tailwind de la app
([tailwind.config.js](tailwind.config.js)): usá `bg-background`, `text-muted-foreground`,
`border-border` y no inventes colores sueltos. Tailwind corre con `important: true` porque el
`ThemeProvider` del design system inyecta estilos globales que si no ganan por especificidad.

### Agenda

`features/appointments/` es la pantalla principal del panel. Sobre lo que ya está construido:

- La librería de calendario es **react-big-calendar**, y solo se importa dentro de
  `components/AgendaCalendar/`. El resto de la app habla con ese wrapper en términos de dominio
  (citas, bloqueos, profesionales), nunca de `Event` ni de `resourceId`.
- **Todas las horas se pintan en la zona del negocio**, no en la del navegador: `useBusinessTimezone`
  la resuelve desde el tenant y `toBusinessWallClock` mueve cada instante al reloj de pared. Las
  `Date` que salen de ahí son solo para pintar — nunca las mandes de vuelta a la API.
- Los estilos de la grilla viven en `src/index.css` bajo `.agenda-calendar` porque son overrides del
  CSS de la librería; la escala semántica de estados está en `constants/` hasta que el design system
  tenga variantes de `Badge` más allá de neutral y destructive.
- Día, vista y profesional viven en la URL (`useAgendaFilters`), así una recepcionista puede compartir
  o recargar exactamente la pantalla que está mirando.
- `GET /appointments` filtra por día (`from` / `to` como `yyyy-MM-dd`), pero `GET /schedule-blocks`
  filtra por instante y exige `to > from`: por eso el hook expone `range` e `instantRange` por separado.
- Para llenar la agenda en desarrollo: `scripts/dev/seed-demo-agenda.sql` en el backend.

#### La agenda se actualiza sola

`useAgendaLiveUpdates` mantiene abierto el stream de eventos del panel (`GET /events`) e invalida las
queries de agenda cuando llega un aviso. Detalles que importan si tocás esto:

- El cliente vive en `lib/event-stream.ts` y usa **`fetch` + `ReadableStream`, no `EventSource`**: la API
  nativa no puede mandar el header `Authorization` y la alternativa sería el token en la query string,
  donde queda en logs y en el historial. Ver [`docs/plans/realtime-agenda-sse.md`](../docs/plans/realtime-agenda-sse.md).
- El servidor solo avisa **que** algo cambió; nunca manda entidades. El refetch va por el REST de
  siempre, así que la disponibilidad se sigue calculando en un solo lugar y recibir el mismo aviso dos
  veces es inofensivo.
- Se invalida también **en cada reconexión**, porque el bus entrega a lo sumo una vez: un evento
  publicado mientras el cliente estaba caído no se reenvía nunca.
- Hay un `refetchInterval` de 5 minutos como piso, para el caso de un stream vivo pero sordo. El
  `staleTime: Infinity` global del starter **no** se toca: la agenda pisa el suyo por query.
- Un solo stream para toda la app, no uno por feature: bajo HTTP/1.1 el navegador solo permite 6
  conexiones por origen contando pestañas.
- Ojo con los tests de navegador: `waitUntil: 'networkidle'` **nunca** se cumple con el stream abierto.
  Usá `domcontentloaded` y esperas explícitas.
