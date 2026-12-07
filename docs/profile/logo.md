---
title: Logo
description: The Ådalen logo and the Å symbol, the backgrounds they stand on, the space they need, their smallest sizes, and what never to do with them.
---

<script setup>
import tokens from "../../profil/tokens.json";
import DownloadsLink from "./demos/DownloadsLink.vue";
import LogoClearSpace from "./demos/LogoClearSpace.vue";
import LogoDonts from "./demos/LogoDonts.vue";
import LogoGrounds from "./demos/LogoGrounds.vue";
import LogoSizes from "./demos/LogoSizes.vue";

const SIZES = {
    pill: "The logo",
    symbol: "The Å symbol",
    lockupHorizontal: "Horizontal lockup",
    lockupStacked: "Stacked lockup"
};
const sizes = Object.entries(tokens.logo.minimumWidth).map(([key, width]) => ({ key, label: SIZES[key] ?? key, ...width }));
</script>

## The logo

<Demo>
  <LogoGrounds />
</Demo>

The white name on the red pill, on white or on graphite. The profile manual
also has a white pill for petrol and a graphite pill for light grey, but
their files are not here yet: ask IT, never make one. The Å symbol alone is
for a small space: a profile picture, an app icon.

<DownloadsLink
  text="SVG for print and signs, PNG for slides, documents and e-mail, and the Å symbol."
  title="Download the logo"
/>

**Rules**
- The logo is a file. Take it from [Downloads](./downloads.html), never from
  a screenshot or an old presentation.
- Never redraw, trace or retype it.
- Red is the logo: keep the rest of the surface mostly white, graphite or
  petrol. See [Colours](./colours.html).
- A version that is missing (a white or graphite logo, the business units'
  logos) comes from the manual's owner. Ask for it; never make one.

::: details For developers

The files are in the package; take them from there, as this site's header
does:

```ts
import logo from "@aadalen/ui/logo/aadalen-pille.svg";
```

```html
<img :src="logo" alt="Ådalen" class="h-9 w-auto">
```

| File | What |
| --- | --- |
| `logo/aadalen-pille.svg` | The logo, vector. Every header, document and page that carries it |
| `logo/aadalen-symbol.png` | The Å symbol, a 1721 px raster taken from the portal's favicon. The app icons are made from it |

The SVG has a margin round the pill: measure clear space and sizes from the
pill, not from the file's edge. Three reds are in play: the manual's
`#ED1D24`, the SVG's fill `#ED2024`, and the symbol PNG's ground, which
`scripts/build-icons.mjs` measures at RGB 217 37 41.

<<< ./demos/LogoGrounds.vue

:::

## Clear space

<Demo surface="paper">
  <LogoClearSpace />
</Demo>

Nothing else enters the hatched band: no text, no picture, no edge.

**Rules**
- {{ tokens.logo.clearSpace }}
- Measure from the pill itself.

## Smallest size

<Demo surface="paper">
  <LogoSizes />
</Demo>

Shown above at the smallest size on a screen. Never smaller.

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

The lockups are in the manual; their files are still to come.

## Never

<Demo>
  <LogoDonts />
</Demo>

Each wrong version above is the real file, bent out of shape.

::: danger Don't
Type «ÅDALEN» in a typeface to stand in for the logo, not even in a hurry.
The logo is always the file.
:::

## Business units

{{ tokens.logo.businessUnits.join(", ") }}. A unit's name is set in
Montserrat, the profile's typeface. Their logos are still to come from the
manual's owner.

## Not settled yet

- The Å symbol as a vector file: today it is a large picture, sharp to about
  1700 px.
- The white and graphite versions of the logo, the lockups and the business
  units' logos.
- Which red the logo file should use exactly. See [Colours](./colours.html).
