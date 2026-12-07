---
title: Typography
description: Which typeface goes where, the apps' type scale, and aadalen.no's.
---

<script setup>
import tokens from "../../profil/tokens.json";
import FaceSpecimens from "./demos/FaceSpecimens.vue";
import TypeScale from "./demos/TypeScale.vue";

const webScale = Object.entries(tokens.web.typeScale);
</script>

## The faces

| Face | Where | Notes |
| --- | --- | --- |
| **Avenir Next** | The apps, the whole of aadalen.no, and the logo's wordmark | Licensed. Each app serves the files itself as the family `"Aadalen Avenir"`: Regular for weights up to 500, Demi from 600. |
| **Montserrat** | The profile face: headings, business-unit names, signs, vehicles, ads, social media, presentations | Free from Google Fonts, weights 300 to 700. Body text at about 1.5 line height. |
| **Calibri** | Body text in Word, Excel and Outlook | Where Montserrat is not installed. |
| **Helvetica Neue** | The e-mail signature | — |
| **JetBrains Mono** | Identifiers in the apps: serial numbers, order and booking references, internal ids | The apps' own addition; the manual does not mention a monospace. |

<Demo title="The faces this site can show" surface="paper">
  <FaceSpecimens />
</Demo>

Avenir Next's files are **not in this repository**, which is public. An app
copies them into its own build; this site gets them the same way when it is
deployed, and falls back to Montserrat when it has none, as a local copy
without `pnpm docs:fonts` does.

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

::: tip Do
Set dates, times, prices, quantities and counts in Avenir Next with
`tabular-nums`: its figures are fixed-width, so a column lines up without a
second face in the row.
:::

::: danger Don't
Use the monospace for anything but an identifier, nor put a font file in this
repository.
:::

## The apps' scale

Seven steps in `src/styles/theme.css`, each a Tailwind class that carries its
size, line height, tracking and weight. Headings pair with `font-display`,
body and caption with `font-sans`; both are Avenir Next, so the steps differ
by size and weight only. A step goes down on a phone with the `mobile:`
variant where the call site needs it.

<Demo title="text-display to text-caption" surface="paper">
  <TypeScale />
</Demo>

```html
<h1 class="font-display text-h1">Maskiner</h1>
<p class="text-caption text-text-3">Sist oppdatert 4. desember</p>
```

## aadalen.no's scale

The website's own steps, from the manual's web page (p. 14), in pixels. The
apps do not use it; it is here for the site and for anything made to look
like it.

<table>
  <thead>
    <tr><th>Step</th><th>Desktop</th><th>Mobile</th><th>Use</th></tr>
  </thead>
  <tbody>
    <tr v-for="[name, step] in webScale" :key="name">
      <td><code>{{ name }}</code></td>
      <td class="tabular-nums">{{ step.desktop }}</td>
      <td class="tabular-nums">{{ step.mobile }}</td>
      <td>{{ step.use }}</td>
    </tr>
  </tbody>
</table>

Headings on aadalen.no are bold (700).

## Still open

The apps took Avenir Next on 2026-12-04, as aadalen.no uses it. That the web
licence covers the app domains is still to be confirmed, and so is the
monospace, which the manual does not mention (`tokens.json` `open`).
