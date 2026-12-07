---
title: Colours
description: The profile manual's eight colours and the rule for each, and how the apps' own colours sit on top of them.
---

<script setup>
import tokens from "../../profil/tokens.json";
import StatusPairs from "./demos/StatusPairs.vue";
import TokenSwatches from "./demos/TokenSwatches.vue";

const LABELS = { orangeDark: "Dark orange", lightGrey: "Light grey" };
const label = key => LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);

const profile = Object.entries(tokens.color).map(([key, colour]) => ({ key, label: label(key), ...colour }));
const web = Object.entries(tokens.web.color);
const colourOpen = tokens.open.filter(item => /^(Pantone|The red|Black|Contrast|Status colours)/.test(item));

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
    { name: "graphite", use: "The manual's graphite. The selected filter chip, a touch softer and warmer than ink." },
    { name: "text", use: "Body text." },
    { name: "text-2", use: "Secondary text." },
    { name: "text-3", use: "The muted tier: labels and meta lines. Still 4.5:1 or better on paper, canvas and sunken." }
];
const borders = [
    { name: "border-strong", use: "The edge of a control: input, select, textarea.", edge: true },
    { name: "border", use: "Card outlines and section dividers.", edge: true },
    { name: "border-2", use: "Internal hairlines such as table rows, near invisible on purpose.", edge: true }
];
const red = [
    { name: "brand-red", use: "The logo only. Never buttons, links or accents." }
];
</script>

## The profile

*Ådalen profilmanual* {{ tokens.manual.version }} names eight colours. Each patch
below comes from `profil/tokens.json`, the file every product reads, with the
manual's rule for it.

<div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-3">
  <Swatch
    v-for="colour in profile"
    :key="colour.key"
    :color="colour.hex"
    :edge="colour.key === 'white'"
    :name="colour.label"
    :use="colour.use"
    :value="colour.hex"
  />
</div>

### Codes

For print, signs and vehicles. A dash is a value the manual does not give.

<table>
  <thead>
    <tr><th>Colour</th><th>Hex</th><th>RGB</th><th>CMYK</th><th>RAL</th></tr>
  </thead>
  <tbody>
    <tr v-for="colour in profile" :key="colour.key">
      <td>{{ colour.label }}</td>
      <td><code>{{ colour.hex }}</code></td>
      <td>{{ colour.rgb ? colour.rgb.join(" ") : "—" }}</td>
      <td>{{ colour.cmyk ? colour.cmyk.join(" ") : "—" }}</td>
      <td>{{ colour.ral ?? "—" }}</td>
    </tr>
  </tbody>
</table>

## The rules

- **Red is the logo.** Beyond the logo it is for small details only: page
  numbers, numbering, small eyebrows, thin rules. All the red on a surface,
  logo included, stays at about 10 % or less.
- **Text on red is white**, at least 18 px, or 14 pt semibold.
- **Orange is the web's action colour**: buttons, links and eyebrows on
  aadalen.no, where the customer is to do something. Link text is the dark
  orange. Orange replaces the older `#FF9900`.
- **Graphite and white are the main neutrals.** Petrol is the calm support
  colour, in place of an ordinary blue. Light grey is the ground where red
  does not fit, beside other brands for instance, with the graphite pill on it.
- **Black is for a one-colour logo** (a stamp, engraving, a black-and-white
  invoice) when graphite will not do.

::: tip Do
Keep red to the logo and a few small marks: a page number, a thin rule, a
small eyebrow.
:::

::: danger Don't
Make a button, a link, a large title or a background red. The only red
grounds are vehicles, signs and banners where the logo stands white on red.
:::

## aadalen.no

The website has a palette of its own, on the manual's web page (p. 14). Its
action colour is the profile's orange.

<div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3">
  <Swatch
    v-for="[name, hex] in web"
    :key="name"
    :color="hex"
    :edge="name === 'surface'"
    :name="name"
    :value="hex"
  />
</div>

## In the apps

The Vue apps do not read `profil/`. Their colours are the kit's semantic
tokens in `src/styles/theme.css`, the portal's own look, which the manual's
web page was itself drawn from. A component asks for a role (`bg-paper`,
`text-text-2`, `border-border`), never for a palette step, so every app can be
re-themed from that one file. The patches below are the live tokens; the hex
under each is read from this page.

Two differences from the profile are deliberate. The apps' action colour is
the **portal's petrol, `#12505F`**: not the web's orange, and lighter than
the manual's petrol `#152B2E`, which is near black at icon size.
And an error is a **dulled red** (`status-danger`), so that it never reads as
the logo.

### Accent

<TokenSwatches :tokens="accent" />

### Surfaces

<TokenSwatches :tokens="surfaces" />

### Ink and text

<TokenSwatches :tokens="inks" />

### Borders

<TokenSwatches :tokens="borders" />

### Brand red

The kit's red is the portal's `#E8261D`, close to but not the manual's
`#ED1D24`. It is there for the logo and nothing else.

<TokenSwatches :tokens="red" />

### Status

Each status is a pair of one hue: `-fg` is the dark text, `-bg` its pale
tint. `-mark` is the mid tone, for the small coloured thing beside neutral
text (a status dot, a badge's icon, a checklist tick); it is too light for
text.

<StatusPairs />

::: tip Do
Write `bg-status-warn-bg text-status-warn-fg` for a status, and
`text-text-3` for a muted line.
:::

::: danger Don't
Reach for a Tailwind palette class (`bg-red-100`, `text-gray-500`) or for
`brand-red` to say that something failed.
:::

## Still open

What the manual leaves open about colour, from `tokens.json` `open`:

<ul>
  <li v-for="item in colourOpen" :key="item">{{ item }}</li>
</ul>
