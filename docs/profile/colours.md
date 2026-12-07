---
title: Colours
description: Ådalen's eight colours, with their codes for screen, print and paint, how much of each to use, and what never to do with the red.
---

<script setup>
import tokens from "../../profil/tokens.json";
import AppColours from "./demos/AppColours.vue";
import ColourBalance from "./demos/ColourBalance.vue";
import RedRules from "./demos/RedRules.vue";
import StatusPairs from "./demos/StatusPairs.vue";
import TokenSwatches from "./demos/TokenSwatches.vue";

/** Each colour's name and one plain line, drawn from its `use` in tokens.json. */
const COLOURS = {
    red: { name: "Red", use: "The logo. Otherwise only small details." },
    graphite: { name: "Graphite", use: "Text, and the main neutral with white." },
    petrol: { name: "Petrol", use: "The calm support colour, instead of a blue." },
    white: { name: "White", use: "The main surface." },
    lightGrey: { name: "Light grey", use: "A calm ground where red does not fit, beside other brands." },
    orange: { name: "Orange", use: "Buttons and links on aadalen.no." },
    orangeDark: { name: "Dark orange", use: "Link text on aadalen.no." },
    black: { name: "Black", use: "A one-colour logo (a stamp, an engraving), when graphite will not do." }
};

const codes = colour => [
    { label: "HEX", value: colour.hex },
    colour.rgb && { label: "RGB", value: colour.rgb.join(", ") },
    colour.cmyk && { label: "CMYK", value: colour.cmyk.join(", ") },
    colour.ral && { label: "RAL", value: colour.ral }
].filter(Boolean);

const swatch = key => ({ key, ...COLOURS[key], hex: tokens.color[key].hex, values: codes(tokens.color[key]) });
const main = ["white", "graphite", "petrol", "red"].map(swatch);
const support = ["lightGrey", "orange", "orangeDark", "black"].map(swatch);

const WEB = {
    text: "Text",
    muted: "Muted text",
    surface: "Light background",
    action: "Buttons (orange)",
    link: "Links (dark orange)"
};
const web = Object.entries(tokens.web.color).map(([key, hex]) => ({ key, name: WEB[key] ?? key, hex }));

const accent = [
    { name: "accent", use: "Primary actions, focus and hover: the portal's petrol." },
    { name: "accent-strong", use: "The same hue one step darker, for hover on accent text." },
    { name: "accent-soft", use: "The accent's pale tint: an active chip's fill, an info box." },
    { name: "accent-ink", use: "Text on accent-soft; the dark end of the hero gradient." }
];
const surfaces = [
    { name: "paper", use: "Raised content: cards, sheets, popovers, chips, inputs. The whitest.", edge: true },
    { name: "canvas", use: "The page backdrop, under the cards.", edge: true },
    { name: "sunken", use: "Recessed wells inside content: inset rows, quiet fills, hovers.", edge: true }
];
const inks = [
    { name: "ink", use: "The dark sidebar, and the toasts." },
    { name: "graphite", use: "The manual's graphite. The selected filter chip." },
    { name: "text", use: "Body text." },
    { name: "text-2", use: "Secondary text." },
    { name: "text-3", use: "Labels and meta lines. Still 4.5:1 or better on paper, canvas and sunken." }
];
const borders = [
    { name: "border-strong", use: "The edge of a control: input, select, textarea.", edge: true },
    { name: "border", use: "Card outlines and section dividers.", edge: true },
    { name: "border-2", use: "Internal hairlines such as table rows.", edge: true }
];
const red = [
    { name: "brand-red", use: "The logo only. Never buttons, links or accents." }
];
</script>

## The colours

<div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-3">
  <Swatch
    v-for="colour in main"
    :key="colour.key"
    :color="colour.hex"
    :edge="colour.key === 'white'"
    :name="colour.name"
    :use="colour.use"
    :values="colour.values"
  />
</div>

White, graphite, petrol and the logo's red are Ådalen. Click a code to copy
it: HEX for screens, RGB for Office, CMYK for print, RAL for paint and signs.

### Support colours

<div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-3">
  <Swatch
    v-for="colour in support"
    :key="colour.key"
    :color="colour.hex"
    :name="colour.name"
    :use="colour.use"
    :values="colour.values"
  />
</div>

The same codes are on [Downloads](./downloads.html) as files.

## How much of each

<Demo surface="paper">
  <ColourBalance />
</Demo>

White and graphite carry almost everything. Red is the logo, and little else.

**Rules**
- All the red on a surface, the logo included, stays at about 10 % or less.
- Beyond the logo, red is for small details only: page numbers, numbering,
  small eyebrows, thin rules.
- Petrol is the calm support colour, in place of an ordinary blue.
- Orange is for aadalen.no's buttons and links, where the customer is to do
  something. It replaces the older orange, #FF9900.

## Red: do and don't

<Demo>
  <RedRules />
</Demo>

**Rules**
- Never a red background, button, link or large title.
- The one exception: vehicles, signs and banners, where the logo stands white
  on red.
- Text on red is white, at least 18 px, or 14 pt semibold.

::: danger Don't
Use the red to say that something is wrong or urgent. Red means Ådalen.
:::

## aadalen.no

<div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3">
  <Swatch
    v-for="colour in web"
    :key="colour.key"
    :color="colour.hex"
    :edge="colour.key === 'surface'"
    :name="colour.name"
    :value="colour.hex"
  />
</div>

The website's own colours, from the manual's web page. Use them for anything
made to look like the site. Its action colour is the profile's orange.

## Not settled yet

- **Pantone** codes for red, graphite, petrol and light grey: the manual does
  not give them yet.
- **Black** has only its RAL code (9005); its HEX is a stand-in.
- **Orange and reading:** white text on orange, and the dark orange links on
  white, are harder to read than accessibility guidelines allow. This is with
  the manual's owner.
- **Colours for errors, warnings and a dark mode** are not in the manual. The
  apps have their own, below.

## Colours in the apps

<Demo>
  <AppColours />
</Demo>

For developers. The apps have their own set of colours, built on the
profile: the portal's petrol for actions, a dulled red for errors, and the
logo's red left to the logo.

::: details For developers

The Vue apps do not read the profile's colours. They use the kit's semantic
tokens in `src/styles/theme.css`, the portal's look, which the manual's web
page was drawn from. A component asks for a role (`bg-paper`, `text-text-2`,
`border-border`), never for a palette step, so every app can be re-themed
from that one file. The patches below are the live tokens; the hex under each
is read from this page.

The apps' action colour is the portal's petrol, `#12505F`: not the web's
orange, and lighter than the manual's `#152B2E`. The kit's red is the
portal's `#E8261D`, close to but not the manual's `#ED1D24`. The logo SVG in
`logo/` fills a third, `#ED2024`; which one is right is still open.

**Accent**

<TokenSwatches :tokens="accent" />

**Surfaces**

<TokenSwatches :tokens="surfaces" />

**Ink and text**

<TokenSwatches :tokens="inks" />

**Borders**

<TokenSwatches :tokens="borders" />

**Brand red**

<TokenSwatches :tokens="red" />

**Status.** Each status is a pair of one hue: `-fg` is the dark text, `-bg`
its pale tint. `-mark` is the mid tone, for the small coloured thing beside
neutral text (a status dot, a badge's icon, a checklist tick); it is too
light for text.

<StatusPairs />

Write `bg-status-warn-bg text-status-warn-fg` for a status and `text-text-3`
for a muted line. Never a Tailwind palette class (`bg-red-100`,
`text-gray-500`), and never `bg-brand-red` or `text-brand-red` to say that something failed.

The profile's own colours are CSS variables too (`--profil-red` …), in
`@aadalen/ui/profil/tokens.css`, for products that are not Vue apps.

<<< ./demos/AppColours.vue

:::
