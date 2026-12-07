---
title: Tokens
description: The named values every screen is drawn with — shape, surfaces, shadows, type and motion — and the one rule about them.
---

<script setup>
import TokensShape from "./demos/TokensShape.vue";
import TokensSurfaces from "./demos/TokensSurfaces.vue";
import TokensShadows from "./demos/TokensShadows.vue";
import TokensMotion from "./demos/TokensMotion.vue";
</script>

## The rule

A component never names a raw value. It names a **token** from
`src/styles/theme.css`: `bg-paper`, `text-text-2`, `border-border`,
`rounded-control`, `shadow-card`, `ease-out`. The tokens are declared in
Tailwind's `@theme`, so each one is a utility class too. Change the token and
every app changes with it; that is how 0.6.0 made every control 40px tall in
one line.

::: danger Don't
Use Tailwind's palette scales (`bg-gray-100`, `text-slate-500`,
`border-red-300`), arbitrary pixel radii or a one-off shadow. Lint rejects
palette classes in script literals, and review catches them in templates.
:::

The colours, the semantic ones included, are on [Colours](../profile/colours.html);
the type scale is on [Typography](../profile/typography.html).

## Shape

Three radii carry the whole app's roundness.

<Demo surface="paper">
  <TokensShape />
</Demo>

::: details Source

<<< ./demos/TokensShape.vue

:::

## Surfaces

Three neutrals make the elevation, lightest on top: content is lifted toward
the light. `canvas` is the page, `paper` is what sits on it, `sunken` is a
well inside content. Two classes put a card together from them:
`surface-quiet` (a list's card) and `surface-raised` (a step above).

<Demo>
  <TokensSurfaces />
</Demo>

::: details Source

<<< ./demos/TokensSurfaces.vue

:::

::: tip Do
Make a hover on a paper surface `sunken`, and a selected row `accent-soft`.
:::

## Shadows

<Demo>
  <TokensShadows />
</Demo>

::: details Source

<<< ./demos/TokensShadows.vue

:::

## Motion

Three curves, which replace Tailwind's own `ease-out` and `ease-in-out`
(too soft to read as deliberate). A hover or a colour change keeps the
browser's plain `ease`. `ease-in` is never right for an interface: it delays
the start, the one moment the reader is watching.

<Demo>
  <TokensMotion />
</Demo>

::: details Source

<<< ./demos/TokensMotion.vue

:::

## Layout values

These are plain CSS variables, not utilities: components read them.

| Variable | What it is |
| --- | --- |
| `--card-padding` | A card's inner padding, 26px |
| `--control-padding-y`, `--button-padding-y` | What makes a field and a button 40px tall ([OpenVue controls](./controls.html)) |
| `--app-rail`, `--app-topbar` | The sidebar's width and the topbar's height, published by `AppShellLayout` for anything fixed to the viewport |
| `--tab-bar-clearance`, `--action-bar-clearance` | How far content must stay above the phone's bottom chrome |
| `--bottom-bar-fill`, `--bottom-bar-shadow` | The one surface of the three bars fixed to a phone's bottom edge |
| `--detail-surface` | A record page's background (the canvas) |

## Breakpoints

One breakpoint changes the layout: **`mobile:`**, at 760px and below,
where the app becomes the phone app (a tab dock, sheets instead of popovers,
an action bar). It is additive: above 760px a `mobile:` class does nothing, so
the desktop stays exactly as it was. Tailwind's `md:` and `lg:` still size
things inside a layout. See [Mobile](../components/mobile.html).
