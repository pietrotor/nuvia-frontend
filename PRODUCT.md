# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Owner / receptionist (primary panel user):** runs a Bolivian beauty / esthetics center with 1–6 professionals. Uses the panel on mobile at the desk and on the phone to manage today’s agenda, verify deposits (señas), and keep the catalogue and team in sync.
- **Client (adjacent):** books and pays señas over WhatsApp (agent Vale) or via the public booking page linked from Instagram. The panel is not their primary surface.

## Product Purpose

Nuvi’s owner control panel lets the business operate the real calendar that Vale and the booking page share: see and manage appointments, confirm señas manually, configure services/professionals/branches, and keep package balances honest. Success means the receptionist trusts the agenda on a busy day without leaving WhatsApp chaos or spreadsheet workarounds.

## Positioning

Software only — money never passes through Nuvi. The QR belongs to the business; seña verification is manual. WhatsApp connection is replaceable behind ports. The agent never pretends to be human and never offers an unavailable slot.

## Operating Context

- Language of the product UI and agent: Spanish (Bolivia). Code, comments, and tests: English.
- Currency is per-tenant (`BusinessConfig.currency`, default BOB shown as `Bs`); never hardcode a currency symbol.
- Agenda is the main screen: day / week / month, multi-professional day columns, live updates from the event stream.
- Same availability and booking rules as WhatsApp and the public booking page — no client-side slot invention.

## Capabilities and Constraints

- Stack: React 19 + TypeScript + Vite + React Router v7 + TanStack Query + Tailwind v3 + `design-system-eduno`. Stays on Vite (no Next.js rewrite).
- UI primitives come from `design-system-eduno`; do not reimplement Button/Input/Drawer/etc. locally.
- Mobile-first: base styles for phone, then `sm:` / `md:` / `lg:`.
- Multi-tenant isolation is a backend rule; the panel always acts in the authenticated tenant context.
- Agent name is configurable (`agentName`, default `"Vale"`) — never hardcode behavior to that string.
- Out of V1 for this surface unless already built: medical advice flows, custody of funds, inventing unavailable slots.

## Brand Commitments

- Product name: **Nuvi**. Default agent name: **Vale** (configurable).
- Voice in user-facing copy: clear Bolivian Spanish, operational and direct — not marketing fluff inside the panel.
- Visual system lives in `design-system-eduno` tokens + Poppins; brand color can be tenant-themed via `ThemeProvider` primary.

## Evidence on Hand

- Product: `../docs/prd-nuvi-v1.md`, `../docs/architecture.md`, `../docs/frontend-panel-v1.md`
- Frontend rules: `AGENTS.md`, `.agents/rules/ui-styling.md`, `CLAUDE.md`
- Tokens: `design-system-eduno` `:root` / `.dark` CSS variables; app mirror in `src/index.css` and `tailwind.config.js`
- Do not fabricate testimonials, pricing claims, or customer names.

## Product Principles

1. **Operate first** — scanability and trust beat decorative expression on every panel screen.
2. **One calendar truth** — what the receptionist sees is what Vale can book.
3. **Design-system discipline** — reuse Eduno primitives and semantic tokens; no one-off color systems.
4. **Mobile desk reality** — every dense surface (agenda, filters, tables) must work on a phone.
5. **Spanish for people, English for code** — user-facing strings stay centralized in feature constants.

## Accessibility & Inclusion

Minimum bar from frontend rules: real buttons (not clickable divs), `aria-label` on icon-only controls, associated form labels. Prefer WCAG-minded contrast via semantic tokens (`destructive`, `muted-foreground`, focus rings). No separate legal a11y certification claimed yet.
