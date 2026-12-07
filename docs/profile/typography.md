---
title: Typography
description: Which typeface to use where (Montserrat, Calibri, Avenir Next, Helvetica Neue), how they look, and the apps' type sizes.
---

<script setup>
import tokens from "../../profil/tokens.json";
import FaceSpecimens from "./demos/FaceSpecimens.vue";
import MontserratWeights from "./demos/MontserratWeights.vue";
import TypeScale from "./demos/TypeScale.vue";
import TypefaceWhere from "./demos/TypefaceWhere.vue";

const webScale = Object.entries(tokens.web.typeScale);
</script>

## Which typeface where

<Demo>
  <TypefaceWhere />
</Demo>

| You are making… | Use |
| --- | --- |
| A presentation, a poster, a sign, a vehicle, an ad, a social media post | **Montserrat** |
| Headings in print, and a business unit's name | **Montserrat** |
| A Word document, an Excel sheet, an e-mail in Outlook | **Montserrat**, or **Calibri** for body text where Montserrat is not installed |
| An e-mail signature | **Helvetica Neue** |
| aadalen.no, or one of the apps | **Avenir Next** |

**Rules**
- Montserrat is free: get it from
  [Google Fonts](https://fonts.google.com/specimen/Montserrat).
- Avenir Next is licensed: ask IT before installing it.
- Never set «ÅDALEN» in a typeface to stand in for the logo. The logo is a
  file: see [Logo](./logo.html).

## Montserrat

<Demo surface="paper">
  <MontserratWeights />
</Demo>

The profile's own typeface, from light to bold.

**Rules**
- Five weights: light 300, regular 400, medium 500, semibold 600, bold 700.
- Body text at about 1.5 line height.

## aadalen.no's sizes

The website's text sizes, from the manual's web page, in pixels. Use them for
anything made to look like the site. Headings on aadalen.no are bold (700).

<table>
  <thead>
    <tr><th>Step</th><th>Desktop</th><th>Mobile</th><th>Use</th></tr>
  </thead>
  <tbody>
    <tr v-for="[name, step] in webScale" :key="name">
      <td>{{ name }}</td>
      <td class="tabular-nums">{{ step.desktop }} px</td>
      <td class="tabular-nums">{{ step.mobile }} px</td>
      <td>{{ step.use }}</td>
    </tr>
  </tbody>
</table>

## The apps' type sizes

<Demo surface="paper">
  <TypeScale />
</Demo>

For developers. The apps use Avenir Next in seven sizes, from the page's
hero down to small print.

::: details For developers

Each step is a Tailwind class from `src/styles/theme.css` that carries its
size, line height, tracking and weight. Headings pair with `font-display`,
body and caption with `font-sans`; both are Avenir Next, so the steps differ
by size and weight only. A step goes down on a phone with the `mobile:`
variant where the call site needs it.

```html
<h1 class="font-display text-h1">Maskiner</h1>
<p class="text-caption text-text-3">Sist oppdatert 4. desember</p>
```

**The faces in the apps.** Avenir Next for everything, and JetBrains Mono for
identifiers only (serial numbers, order and booking references, internal
ids). The manual does not mention a monospace; it is the apps' own addition.

<FaceSpecimens />

Set dates, times, prices, quantities and counts in Avenir Next with
`tabular-nums`: its figures are fixed-width, so a column lines up without a
second face in the row.

**The font files.** Avenir Next's files are not in this repository, which is
public. Each app serves them itself, declared as the family
`"Aadalen Avenir"`: Regular for weights up to 500, Demi from 600. This site
gets them when it is deployed, and falls back to Montserrat without them
(`pnpm docs:fonts` copies them in locally).

```css
/* The app's stylesheet, before @aadalen/ui/theme.css */
@font-face {
  font-family: "Aadalen Avenir";
  font-weight: 100 500;
  src: url("/fonts/AvenirNextLTPro-Regular.woff2") format("woff2");
}
@font-face {
  font-family: "Aadalen Avenir";
  font-weight: 600 900;
  src: url("/fonts/AvenirNextLTPro-Demi.woff2") format("woff2");
}
```

Never put a font file in this repository.

**Still open** (`tokens.json` `open`): that the web licence for Avenir Next
covers the app domains, and the monospace, which the manual does not
mention.

<<< ./demos/TypeScale.vue

:::
