---
version: alpha
name: Nuvi Panel
description: Owner and receptionist control panel for Bolivian beauty centers — agenda-first, design-system-eduno tokens, Poppins.
colors:
  background: "#ffffff"
  foreground: "#0a0a0a"
  card: "#ffffff"
  primary: "#171717"
  primary-foreground: "#fafafa"
  secondary: "#e0e0e0"
  secondary-foreground: "#171717"
  muted: "#e0e0e0"
  muted-foreground: "#737373"
  accent: "#e0e0e0"
  accent-foreground: "#171717"
  destructive: "#ef4444"
  destructive-foreground: "#fafafa"
  success: "#10b77f"
  success-foreground: "#fafafa"
  warning: "#f59f0a"
  warning-foreground: "#171717"
  info: "#895af6"
  info-foreground: "#fafafa"
  border: "#e5e5e5"
  ring: "#0a0a0a"
typography:
  sans:
    fontFamily: Poppins
    fontWeight: 400
  title:
    fontFamily: Poppins
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: Poppins
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Poppins
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  base: 0.5rem
  md: 0.375rem
  sm: 0.25rem
  full: 9999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.base}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.base}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.destructive-foreground}"
    rounded: "{rounded.base}"
  surface-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.base}"
  chip-muted:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.sm}"
  badge-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.success-foreground}"
    rounded: "{rounded.sm}"
  badge-warning:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.warning-foreground}"
    rounded: "{rounded.sm}"
  badge-info:
    backgroundColor: "{colors.info}"
    textColor: "{colors.info-foreground}"
    rounded: "{rounded.sm}"
  input-field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  focus-ring:
    backgroundColor: "{colors.ring}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.sm}"
  border-hairline:
    backgroundColor: "{colors.border}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
  secondary-surface:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    rounded: "{rounded.md}"
  accent-surface:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
---

# Design System: Nuvi Panel

## Overview

Nuvi’s panel is an **operate** surface: a receptionist must read today’s book, filter the team, and act without decorative noise. The visual system is owned by `design-system-eduno` (semantic HSL tokens) and consumed in the app through Tailwind utilities (`bg-background`, `text-muted-foreground`, `border-border`, status colors). Typography is Poppins across the product; the design-system runtime reset is overridden so Poppins wins on every element.

**Creative North Star: "The calm salon desk"** — dense information, quiet chrome, clear status color, no marketing-landing theatrics inside the app shell.

**Key Characteristics:**

- Semantic tokens only — no ad-hoc hex in feature UI
- Mobile-first density with drawers/sheets for multi-step filters and forms
- Status meaning carried by `success` / `warning` / `info` / `destructive`, not by inventing new hues
- Primary may be tenant-themed via `ThemeProvider`; neutrals stay structural

## Colors

Neutrals (`background`, `foreground`, `muted`, `border`, `card`) structure the shell. `primary` is the action accent (default near-black; can be replaced per tenant). Appointment and system status use the soft semantic scale: emerald success, amber warning, violet info, red destructive. Prefer `text-muted-foreground` for secondary copy and hairlines from `border`.

Dark mode values exist on `.dark` in the design system; the panel today is authored primarily against the light `:root` set. Do not invent parallel `-light`/`-dark` token names in app code — flip the theme class and keep the same semantic names.

## Typography

One family: **Poppins** (300–700 loaded). Titles in the panel use semibold ~`text-2xl`; body and controls stay at `text-sm` / `text-xs`. Do not introduce a second display face for marketing-style hero typography inside the authenticated shell.

## Layout

Mobile-first. Base layout assumes a phone-width desk view; widen with `sm:` / `md:` / `lg:`. Prefer full-width filter triggers and wide sheets (`sm:max-w-3xl` class of filter drawer) over narrow side drawers when the content is multi-column (professionals + services). Tables need an explicit small-screen plan (horizontal scroll or cards). Agenda grid chrome lives under `.agenda-calendar` in `src/index.css` so library CSS stays isolated.

## Elevation & Depth

Mostly flat tonal layering: cards and sheets use `bg-card` / borders rather than heavy shadows. Soft primary washes (`bg-primary/5`, `bg-primary/10`) mark selection.

**One surface per view.** A surface is a container that draws itself — border, own background, or shadow. `Card`, `Sheet`, `Dialog`, `Popover` and the calendar shell are surfaces; anything inside them must not draw another box. Group inner content with exactly one of: space plus a `text-sm font-medium` label (default), a single hairline divider (`border-t border-border`, `divide-y`), or a borderless tonal fill (`bg-muted/40`) for state. Repeated items are divided rows, not a stack of cards. Bordered controls (outline buttons, `rounded-full` chips, segmented controls, inputs) are controls, not surfaces, and never get wrapped in another bordered `div`. One soft shadow level per screen.

## Shapes

`--radius: 0.5rem` is the governing corner. Tailwind maps `rounded-lg` → `var(--radius)`, `rounded-md` / `rounded-sm` as slightly tighter steps. Chips and filter pills may use `rounded-full`; primary buttons and panels stay on the radius scale.

## Components

Prefer `design-system-eduno` primitives (`Button`, `Input`, `Drawer`/`Sheet`, `Dialog`, `Checkbox`, `Avatar`, `Alert`, `EmptyState`, `Skeleton`, `DataTable`, etc.). Local components compose those primitives for product flows (agenda, filters, professional forms) — they must not reimplement a primitive with loose utility classes. Loading uses `Skeleton` / `PageLoader`; empty uses `EmptyState` with Spanish guidance; errors use Sonner toasts for actions and in-view retry for load failures.

**Catalogue tables.** Every list page renders through `ResourceListPage`, which keeps one Add in the header, an `EmptyState` for the empty catalogue, and a single `DataTable`. Sortable columns come from the `sortAccessors` passed to `useResourceTable` — there is no second place to declare them, and the sort lives in the URL. Rows fade in only on first paint and when the page or the sort changes; a background refetch keeps the rows on screen and reports itself with a hairline progress bar, never by swapping the table for skeletons.

**Form drawers.** A form that asks more than one thing is grouped with `DetailSection`, the same
heading used in the fichas (`text-xs` uppercase muted, action to its right), and sections are told
apart by one hairline (`border-t border-border pt-5 first:border-t-0 first:pt-0`) — never by a box.
That heading sits one level above the `text-sm` label of a field, which is what stops a drawer from
reading as one flat run of controls. A decision already taken is shown as its value, not as the
control that took it: `text-base` semibold for the answer, `text-sm` muted underneath, and `Cambiar`
in the section action. Buttons live in the `footer` of the `Drawer`, so they stay reachable while the
form scrolls, with the summary of what is about to be saved — or the one thing still missing, which
is why the button is off — to their left.

**Hover previews.** When a card has to drop information for lack of room — an agenda entry that
only fits a name — the rest is offered on hover with the `panel` variant of `Tooltip`: read-only,
`pointer-events-none`, opened after a short delay. Three groups, in the order the question is
asked: who and in what state, when (the emphasis, `text-sm` semibold and tabular), then the
named values under one hairline (`dl` with a muted label per row). Wide enough that nothing
truncates — a preview that clips every value says less than the card it explains — and never the
only path: the same content stays in the `aria-label` of the card and behind the click, per
"nada importante detrás de un hover".

## Do's and Don'ts

**Do**

- Use semantic Tailwind tokens wired to CSS variables
- Keep user-facing Spanish strings in feature `constants/`, not inline
- Design agenda and filter UIs for one-handed phone use first

**Don't**

- Nest bordered boxes: a bordered container inside a `Card`, `Sheet` or `Dialog` is the house anti-pattern
- Reimplement Eduno components locally
- Use `ed-` prefixed utilities in the app (they are design-system internal)
- Invent purple-gradient marketing looks, Inter/Roboto stacks, or decorative hero patterns inside the panel
- Hardcode currency symbols or agent name `"Vale"` into UI behavior
