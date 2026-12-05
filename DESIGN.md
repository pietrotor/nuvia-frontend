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

**Identity colour is the one sanctioned non-semantic hue.** People are recognised by colour on a people-page the way they are in Linear, Notion or Slack, so a professional carries a soft tint (`getAvatarTint`, a fixed six-tint salon palette — rose, peach, sage, lilac, sky, clay) in their avatar fallback and in the halo that lights it. Rules that keep it from turning into confetti: it is **identity, never status** (a tinted avatar says *who*, a `success`/`warning` chip says *what state*); the tints stay soft (90%+ fills) so a grid of six reads calm; they never reach text or controls; time and state signals stay in `primary` / the semantic scale; and someone off the book drops to plain neutral.

**And it arrives as light, not as a block.** A painted band across the top of every card turns a grid of six people into six banners, and its bottom edge cuts the surface in two — a solid `primary` stage is the loudest version of that mistake, a pale wash the quieter one. The tint is spent as a radial halo behind the portrait (`IAvatarTint.halo`): same warmth, no edge anywhere.

Dark mode values exist on `.dark` in the design system; the panel today is authored primarily against the light `:root` set. Do not invent parallel `-light`/`-dark` token names in app code — flip the theme class and keep the same semantic names.

## Typography

One family: **Poppins** (300–700 loaded). Titles in the panel use semibold ~`text-2xl`; body and controls stay at `text-sm` / `text-xs`. Do not introduce a second display face for marketing-style hero typography inside the authenticated shell.

## Layout

Mobile-first. Base layout assumes a phone-width desk view; widen with `sm:` / `md:` / `lg:`. Prefer full-width filter triggers and wide sheets (`sm:max-w-3xl` class of filter drawer) over narrow side drawers when the content is multi-column (professionals + services). Tables need an explicit small-screen plan (horizontal scroll or cards). Agenda grid chrome lives under `.agenda-calendar` in `src/index.css` so library CSS stays isolated.

A tab bar is always wrapped in `-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0`: on a phone the bar scrolls sideways instead of dragging the page with it, and the padding of the screen is restored from `md` up. When a two-column layout stacks on a phone, the column the screen is opened for goes **first in the DOM** and is moved aside with `lg:order-*` — reordering visually alone leaves focus walking the page in an order nobody sees.

## Elevation & Depth

Quiet tonal layering with **two** steps of depth, both defined in `tailwind.config.js` and tied to `--foreground` so they follow the theme: `shadow-surface` for a surface that draws itself, `shadow-surface-raised` (plus `-translate-y-0.5`) for one that answers the pointer. The 1px edge travels *inside* the shadow, so a card needs no `border`. Tailwind's own `shadow-sm/md/lg` are out — fixed greys that ignore the theme. Soft primary washes (`bg-primary/5`, `bg-primary/10`) mark selection.

The keys are `surface`, not `card`, for a reason: a `boxShadow` key that shares a name with a colour also matches `boxShadowColor`, Tailwind emits both declarations, and the colour wins — the shadow comes out white and the card silently loses its edge. Never name a shadow after a colour token.

Flat is the failure mode on this side: a screen can respect every rule below, carry no extra box, and still read as a grey form because everything is the same size and every group is told apart by a line. Inside a surface, zones are made with space or a tonal shift, not with a `border-t`; hierarchy is made with size **and** weight **and** colour, never with size alone. The line budget, the metric pattern (11px tracked label over an 18px `tabular-nums` value) and the squint checks live in [`.agents/rules/ui-depth-and-hierarchy.md`](.agents/rules/ui-depth-and-hierarchy.md).

**One surface per view.** A surface is a container that draws itself — border, own background, or shadow. `Card`, `Sheet`, `Dialog`, `Popover` and the calendar shell are surfaces; anything inside them must not draw another box. Group inner content with exactly one of: space plus a `text-sm font-medium` label (default), a single hairline divider (`border-t border-border`, `divide-y`), or a borderless tonal fill (`bg-muted/40`) for state. Repeated items are divided rows, not a stack of cards. Bordered controls (outline buttons, `rounded-full` chips, segmented controls, inputs) are controls, not surfaces, and never get wrapped in another bordered `div`. One soft shadow level per screen.

## The door: auth and public pages

Login and the public booking page live **outside** the authenticated shell. They are the
first thing someone sees and the one place the brand may speak above a whisper — so the
"calm salon desk" rules bend here, on purpose, without changing the vocabulary.

What stays: one family (Poppins), semantic tokens, the radius scale. No second font, no new
hues, no stock photography, no decorative illustration.

What relaxes:

- **One restrained brand wash for depth.** A door may sit on a low-opacity primary glow
  (`bg-primary/10` blurred behind a `bg-muted/30` base) and let `primary` *fill* one element —
  the assistant's WhatsApp bubble, a hero accent. Color is still scarce (~10% of the surface);
  this is a wash, not a gradient sheet, and it never crosses into the panel shell.
- **The poster is product truth, not theatrics.** From `lg` up the door is two columns: the
  form on one side, and on the other a specimen of the product *doing its job* — the real
  agenda tokens and status colours, the WhatsApp exchange that produced the booking. It shows
  what is behind the door; it is not a marketing hero, and the "one surface per view" budget is
  read per column, so the poster may carry its own card next to the form.
- **Read top to bottom, nothing floats.** Every column is brand → the task → a pinned footer.
  A form or a headline stranded in the vertical centre of an empty half is the tell to fix.
- **The phone gets the form alone.** Below `lg` the poster is dropped, not stacked under the
  form: logo, form, footer. Weight belongs on the task, not on a shrunk-down specimen.
- **Motion may narrate here, and only here.** Inside the panel movement is feedback and never
  decoration (`src/index.css`); the poster is the exception, because a loop showing a message
  arriving and an appointment landing explains the product faster than a paragraph. The rules
  it still obeys: `transform` and `opacity` only, every step's height reserved so nothing on
  the page shifts while it plays, and `useReducedMotion` short-circuits the whole thing to the
  finished state with no timer. It lives in the poster column — never next to the inputs.
- **The door names no trade.** The panel is run by studios, consulting rooms and workshops
  alike, so poster copy talks about hours, people and appointments, never about what happens
  during them. Generic examples (`Consulta`, `Control`, `Primera visita`) over anything that
  pins the product to one industry, and no hardcoded currency — that is per-tenant config.

Reference: `src/features/auth` (`Login`, `LoginAside`). The public booking page, when built,
follows the same contract.

## Shapes

`--radius: 0.5rem` is the governing corner. Tailwind maps `rounded-lg` → `var(--radius)`, `rounded-md` / `rounded-sm` as slightly tighter steps. Chips and filter pills may use `rounded-full`; primary buttons and panels stay on the radius scale.

## Components

Prefer `design-system-eduno` primitives (`Button`, `Input`, `Drawer`/`Sheet`, `Dialog`, `Checkbox`, `Avatar`, `Alert`, `EmptyState`, `Skeleton`, `DataTable`, etc.). Local components compose those primitives for product flows (agenda, filters, professional forms) — they must not reimplement a primitive with loose utility classes. Loading uses `Skeleton` / `PageLoader`; empty uses `EmptyState` with Spanish guidance; errors use Sonner toasts for actions and in-view retry for load failures.

**Catalogue tables.** Every list page renders through `ResourceListPage`, which keeps one Add in the header, an `EmptyState` for the empty catalogue, and a single `DataTable`. Sortable columns come from the `sortAccessors` passed to `useResourceTable` — there is no second place to declare them, and the sort lives in the URL. Rows fade in only on first paint and when the page or the sort changes; a background refetch keeps the rows on screen and reports itself with a hairline progress bar, never by swapping the table for skeletons.

**People catalogues.** A team is one roster surface, not a grid of profile cards. Each professional is a divided row anchored by the identity-tinted avatar, with the name and service expertise beside it. Operational facts align in shared columns on wide desks so the owner can compare the whole team without scanning separate boxes, and each column is named by what it answers rather than by its own shorthand: "Hoy" carries the shift and the day's booked appointments as one cell — a bare time range and a bare number each need the other to mean anything — and the seven letters are labelled "Días que atiende". A branch column exists only while the roster is showing every branch, because inside one branch the answer is the same for every row; its label carries the branch icon so the names underneath can stay plain values. Every day in the week strip opens the same tooltip: the day as heading and the shift below it, one line per branch only when there is more than one to tell apart, never a range invented out of two. On phones and compact workspaces the same row becomes a two-column reading order: identity first, today and load as a pair, then week and actions. A labelled `success` dot means "works today"; inactive people lose their tint and carry a text badge. The entire row opens the ficha, while editar, reactivar, and desactivar remain visible, 44px-tall controls above the link overlay. Reference: `features/professionals/components/ProfessionalRow`.

**Branch context.** A business with several locations has to answer "which one am I looking at?"
before anything else on the screen means something, and it answers it with one glyph — the same
`Building2` the sidebar gives to Sucursales — wherever a branch is named. `BranchSelector` puts it in
the trigger and in every option, so the control says what it switches before it is opened, and no
screen assembles its own `Selector` out of branch names. `BranchTag` is the read-only side of the
same idea: icon plus name in muted `text-xs`, extra locations collapsed into a `+N` with the rest on
hover. Belonging is metadata, not status, so it never borrows the outlined badge that means activo /
inactivo. Reference: `components/BranchSelector`, `components/BranchTag`.

**Form drawers.** A form that asks more than one thing is grouped with `DetailSection`, the same
heading used in the fichas (`text-xs` uppercase muted, action to its right), and sections are told
apart by one hairline (`border-t border-border pt-5 first:border-t-0 first:pt-0`) — never by a box.
That heading sits one level above the `text-sm` label of a field, which is what stops a drawer from
reading as one flat run of controls. A decision already taken is shown as its value, not as the
control that took it: `text-base` semibold for the answer, `text-sm` muted underneath, and `Cambiar`
in the section action. Buttons live in the `footer` of the `Drawer`, so they stay reachable while the
form scrolls, with the summary of what is about to be saved — or the one thing still missing, which
is why the button is off — to their left.

**Drawers on a phone.** Below `sm` a drawer is a bottom sheet: it rises from the bottom edge with a
grab bar on top, rounded top corners, and it is pushed back down from that top area — grab bar or
header — the way a native sheet behaves. The last row of the panel clears the home indicator with
`pb-[max(1rem,env(safe-area-inset-bottom))]`. The `Drawer` of the design system does this on its own;
a hand-rolled `Sheet` gets there with `side="bottom"`, `SheetGrabber` and `useDragToDismiss`.

**Own account.** The page about the person signed in opens with an identity, not a section
title: `DetailHeader` without a back link, the same tinted `ProfessionalAvatar` the team gets,
and role · business as meta; "Cerrar sesión" is its one `ghost` action. Below it there is **no
surface at all** — "one surface per view" is a ceiling, not a quota. Each group lies on the page
across the full width: title and one line of why in a fixed left column from `lg`, controls in
the rest, groups told apart by space. No `max-w-*` cap that strands half the screen empty. What
cannot be edited is shown as a value with a lock, never as a
disabled input — a greyed field reads as empty. A rare action (changing the password) is a
single row with `Cambiar` that expands in place, so three empty fields never lead the page.
Reference: `features/account`.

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
- On the door (auth / public), let the brand breathe: one wash, and product truth as the poster

**Don't**

- Nest bordered boxes: a bordered container inside a `Card`, `Sheet` or `Dialog` is the house anti-pattern
- Reimplement Eduno components locally
- Use `ed-` prefixed utilities in the app (they are design-system internal)
- Invent purple-gradient marketing looks, Inter/Roboto stacks, or decorative hero patterns inside the panel
- Hardcode currency symbols or agent name `"Vale"` into UI behavior
