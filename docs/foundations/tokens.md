---
title: Tokens
description: The named values every screen is drawn with — shape, surfaces, shadows, motion and the phone width — and the one rule about them.
---

<script setup>
import TokensShape from "./demos/TokensShape.vue";
import TokensSurfaces from "./demos/TokensSurfaces.vue";
import TokensShadows from "./demos/TokensShadows.vue";
import TokensMotion from "./demos/TokensMotion.vue";
import TokensBreakpoint from "./demos/TokensBreakpoint.vue";
</script>

Every corner, grey, shadow and movement in an Ådalen app comes from a short
list of named values. Change one and every app follows. The colours are on
[Colours](../profile/colours.html), the type on
[Typography](../profile/typography.html).

::: danger Don't
Pick a grey or a red from Tailwind's own palette, round a corner by a number
of your own, or make up a shadow. Use the named value.
:::

::: details For developers

The tokens live in `src/styles/theme.css`, declared in Tailwind's `@theme`,
so each one is a utility class too: `bg-paper`, `text-text-2`,
`border-border`, `rounded-control`, `shadow-card`, `ease-out`. From CSS, use
the variable: `var(--radius-card)`, `var(--ease-out)`.

Never use Tailwind's palette scales (`bg-gray-100`, `text-slate-500`,
`border-red-300`), arbitrary radii or a one-off shadow. Lint rejects palette
classes in script literals; review catches them in templates.

:::

## Shape

<Demo surface="paper">
  <TokensShape />
</Demo>

Three roundnesses carry the whole app.

**Rules**
- A card rounds more than the controls inside it.
- A bottom sheet on a phone rounds the most, at its top corners only.
- Nothing else gets a roundness of its own.

::: details For developers

| Class | Value | For |
| --- | --- | --- |
| `rounded-card` | 14px | Cards, tiles, list rows |
| `rounded-control` | 10px | Buttons, fields, chips, small controls |
| `rounded-sheet` | 26px | A bottom sheet's top corners |

The height of a field and a button (35px on a computer, 40px on a tablet) comes from
`--control-padding-y` and `--button-padding-y`; see
[Buttons and fields](./controls.html).

<<< ./demos/TokensShape.vue

:::

## Surfaces

<Demo>
  <TokensSurfaces />
</Demo>

Three neutrals make the depth, lightest on top: the grey page, white paper on
it, and a slightly darker well inside the paper.

**Rules**
- Pages are the grey; cards, sheets and popovers are white.
- A hover on white goes a step darker, to the well.
- A selected row is the soft petrol.
- A list's cards are plain cards; a raised card is for the one thing that
  stands above the list.

::: details For developers

| Class | What it is |
| --- | --- |
| `bg-canvas` | The page background |
| `bg-paper` | Raised content: cards, inputs, sheets, popovers |
| `bg-sunken` | A well inside content, a quiet fill, a hover on paper |
| `bg-accent-soft` | A selected row |
| `surface-quiet` | A card: paper, the hairline border, `shadow-card`, `rounded-card` |
| `surface-raised` | A featured card: a petrol sheen and `shadow-hero` |

Two variables, not classes: `--card-padding` (26px) is a card's inner
padding, and `--detail-surface` is a record page's background (the canvas).
Anything on a record page that must match the page behind it paints
`bg-(--detail-surface)`.

<<< ./demos/TokensSurfaces.vue

:::

## Shadows

<Demo>
  <TokensShadows />
</Demo>

Three shadows, one per height.

**Rules**
- Quiet content takes the card shadow: barely a line.
- The raised shadow is for a featured surface, not for every card.
- Chrome floating over content, like the phone's bottom bars, casts upward.

::: details For developers

| Class | For |
| --- | --- |
| `shadow-card` | Quiet content surfaces |
| `shadow-hero` | Raised or featured surfaces, a record page's hero |
| `shadow-glass` | Floating chrome over content; casts upward |
| `shadow-float` | A button floating over the page, the phone's «add one» |
| `shadow-sheet` | A bottom sheet over the page; casts upward |

The three bars fixed to a phone's bottom edge share one surface:
`--bottom-bar-fill`, `--bottom-bar-blur`, `--bottom-bar-border` and
`--bottom-bar-shadow`, applied with the `bottom-bar-surface` class.

<<< ./demos/TokensShadows.vue

:::

## Motion

<Demo>
  <TokensMotion />
</Demo>

Press «Kjør» to see the three curves side by side.

**Rules**
- Something entering, leaving or pressed starts fast: the eye is on the
  start.
- Something already on screen that moves or resizes eases in and out.
- A bottom sheet or a drawer slides on its own curve.
- A hover or a colour change keeps the browser's plain ease.

::: danger Don't
Ease in. It delays the start, the one moment the reader is watching.
:::

::: details For developers

| Class | Curve | For |
| --- | --- | --- |
| `ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entering, leaving, every press |
| `ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Moving or resizing on screen |
| `ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | The sheet and the drawer |

The first two replace Tailwind's own `ease-out` and `ease-in-out`, which are
too soft to read as deliberate. Tailwind's `ease-in` is left alone: never
use it.

<<< ./demos/TokensMotion.vue

:::

## The phone width

<Demo>
  <ClientOnly>
    <TokensBreakpoint />
  </ClientOnly>
</Demo>

One width changes the layout: at 760px and narrower the app becomes the
phone app. Everything wider, tablets included, gets the computer's.

**Rules**
- One page for every width: the phone's parts are added to it, never a
  separate phone page.
- The computer's layout stays exactly as it is; the phone changes only what
  it must.

More on [Mobile](../components/mobile.html#the-phone-width).

::: details For developers

`mobile:` is the variant, at `max-width: 760px`. It is additive: above 760px
a `mobile:` class does nothing. In script, `useIsMobile()` gives the same
answer.

Every other width is a named breakpoint in `theme.css`; a component never
writes one of its own (`max-[1080px]:`), and `test/breakpoints.spec.ts` holds
the copies in script to the tokens.

| Breakpoint | Width | What changes there |
| --- | --- | --- |
| `mobile:` | ≤ 760px | The phone app |
| `md:` | ≥ 761px | Not a phone: where `mobile:` stops, so the two never leave a gap (Tailwind's own is 768px) |
| `sm:` | ≥ 640px | Tailwind's; a strip of figures becomes rows below it |
| `lg:` | ≥ 1024px | The computer: the sidebar shows. With a mouse or trackpad, the denser sizes too |
| `max-detail:` | < 1080px | A record page loses its side column |
| `max-crumbs:` | < 1100px | The top bar's trail folds to «‹ Parent» |
| `max-glance:` | < 1180px | A strip of four key figures folds into two rows |

| Variable | What it is |
| --- | --- |
| `--control-padding-y`, `--button-padding-y` | 46px fields and 42px buttons on a phone, 40px both on a tablet, 35px on a computer |
| `--toolbar-control-height` | A list toolbar's chips, search, selects and buttons: 32px on a computer, the form height elsewhere |
| `--app-rail`, `--app-topbar` | The sidebar's width and the top bar's height, set by `AppShellLayout`, for anything fixed to the window |
| `--tab-bar-clearance` | How far fixed content must stay above the tab dock |
| `--action-bar-clearance` | The height of a page's action bar; the bar reserves it itself |

<<< ./demos/TokensBreakpoint.vue

:::
