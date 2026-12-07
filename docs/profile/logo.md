---
title: Logo
description: The logo files, the grounds they stand on, their clear space and smallest sizes, and what is still to come.
---

<script setup>
import tokens from "../../profil/tokens.json";
import pill from "../../logo/aadalen-pille.svg";
import symbol from "../../logo/aadalen-symbol.png";

const grounds = [
    { name: "White", hex: tokens.color.white.hex, edge: true },
    { name: "Graphite", hex: tokens.color.graphite.hex },
    { name: "Petrol", hex: tokens.color.petrol.hex }
];

const SIZES = {
    pill: "The pill",
    symbol: "The symbol",
    lockupHorizontal: "Horizontal lockup",
    lockupStacked: "Stacked lockup"
};
const sizes = Object.entries(tokens.logo.minimumWidth).map(([key, width]) => ({ key, label: SIZES[key] ?? key, ...width }));
const logoOpen = tokens.open.filter(item => /^(The red|Official vector)/.test(item));
</script>

## The files

Two files in `logo/`, and only these. They are the logo; **never redraw,
trace or retype it**, and never set "ÅDALEN" in a typeface to stand in for
it.

| File | What | For |
| --- | --- | --- |
| `aadalen-pille.svg` | The pill: the white wordmark on the red pill, vector | Every header, document and page that carries the logo |
| `aadalen-symbol.png` | The Å symbol, a red disc with a white Å, 1721 px raster taken from the portal's favicon | The app icons, until the vector arrives |

<div class="not-doc grid gap-3 md:grid-cols-2 xl:grid-cols-4">
  <figure
    v-for="ground in grounds"
    :key="ground.name"
    class="flex flex-col overflow-hidden rounded-card border border-border bg-paper"
  >
    <div
      class="flex h-36 items-center justify-center px-8"
      :class="ground.edge ? 'border-b border-border' : ''"
      :style="{ background: ground.hex }"
    >
      <img alt="Ådalen" class="h-12 w-auto" :src="pill">
    </div>
    <figcaption class="flex items-baseline justify-between gap-2 p-3 text-sm">
      <span class="font-semibold">On {{ ground.name.toLowerCase() }}</span>
      <code class="font-mono text-xs text-text-2">{{ ground.hex }}</code>
    </figcaption>
  </figure>
  <figure class="flex flex-col overflow-hidden rounded-card border border-border bg-paper">
    <div class="flex h-36 items-center justify-center border-b border-border">
      <img alt="The Ådalen symbol" class="size-20" :src="symbol">
    </div>
    <figcaption class="p-3 text-sm">
      <span class="font-semibold">The symbol</span>
      <span class="block text-xs text-text-3">The app icons recolour it pixel by pixel; see <a href="./apps.html">App identity</a>.</span>
    </figcaption>
  </figure>
</div>

In code, take the file from the package, as this site's own header does:

```ts
import logo from "@aadalen/ui/logo/aadalen-pille.svg";
```

```html
<img :src="logo" alt="Ådalen" class="h-9 w-auto">
```

## The rules

- **Red is the logo.** The pill is the brand's red, and all the red on a
  surface, the logo included, stays at about 10 % or less. Text on red is
  white. See [Colours](./colours.html).
- **Clear space.** {{ tokens.logo.clearSpace }}
- **The logo is a file.** A variant that is missing (the symbol as a vector,
  the colour variants, a business unit's logo) comes from the manual's owner,
  not from a redraw.

### Smallest sizes

<table>
  <thead>
    <tr><th>Mark</th><th>Print</th><th>Screen</th></tr>
  </thead>
  <tbody>
    <tr v-for="size in sizes" :key="size.key">
      <td>{{ size.label }}</td>
      <td class="tabular-nums">{{ size.print }}</td>
      <td class="tabular-nums">{{ size.screen }}</td>
    </tr>
  </tbody>
</table>

The lockups are in the manual; their files are not in `logo/` yet.

::: tip Do
Use `aadalen-pille.svg` as it is, at least 100 px wide on a screen, with half
its height free on every side.
:::

::: danger Don't
Draw, trace or type the logo, or make a colour variant of your own: the
variants come from the manual's owner.
:::

## Business units

{{ tokens.logo.businessUnits.join(", ") }}. A unit's name is set in
Montserrat, the profile face. Their logos are among the files still to come.

## Still open

From `tokens.json` `open`:

<ul>
  <li v-for="item in logoOpen" :key="item">{{ item }}</li>
</ul>

The symbol PNG is a third red: `scripts/build-icons.mjs` measures its
ground at RGB 217 37 41 and maps that onto each app's ground.
