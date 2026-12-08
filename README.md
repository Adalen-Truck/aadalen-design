# aadalen-design — `@aadalen/ui`

Ådalen's design system, in one package:

| Path | What | For |
| --- | --- | --- |
| `profil/` | The brand profile from *Ådalen profilmanual*: colours, typefaces, logo rules. `tokens.json` is the source; `tokens.css` is generated from it. | Every product: the Vue apps, TryggJobb, D365, the mail templates, anything else |
| `logo/` | The original logo files. Never redraw or retype the logo. | Every product |
| `profil/apps.json`, `icons/` | Each app's identity (names, description, audience, its icon's ground) and the icon set generated from it. | Every Ådalen web app |
| `src/` | The Vue 3 component kit, the Tailwind 4 theme (`theme.css`) and the OpenVue preset. | The Vue apps: the customer portal, Utleiepark, the handbook |

The package ships **source**: the consuming app owns its Vue, Tailwind and
TypeScript pipeline, as with any workspace package. It has no i18n, store or
API dependency: the words it says itself come from the app through
`UI_LABELS`.

## Status

`src/` is the customer portal's kit and look, which the profile manual's web
page (p. 14) was itself drawn from, set in the manual's web typeface, Avenir
Next (since 0.4.0). `profil/` carries the manual's values as data for the
products that are not Vue apps; `src/` does not read them. `profil/tokens.json`
lists what the manual still leaves open (`open`). CHANGELOG.md has the
history, including the withdrawn 0.3.0.

The manual itself (PDF) is kept out of this public repository. Ask IT for it.

## Install

From GitHub, pinned to a tag. The repository is public: no token is needed,
in a build or on a laptop.

```jsonc
// package.json
"@aadalen/ui": "github:Adalen-Truck/aadalen-design#v0.9.2"
```

The kit is built on [OpenVue](https://www.npmjs.com/package/openvue), the
MIT-licensed fork of PrimeVue 4.5.5 (PrimeVue's next major is not MIT). Its
components, `p-` classes, `--p-` variables and presets are PrimeVue's, so
PrimeVue 4 documentation applies. Icons are `pi pi-*` classes: load
`@openvue/openicons/primeicons.css` in the app.

A Vue app also lists the peers it uses: `vue`, `vue-router`, `openvue`,
`@openvue/themes`, `@tanstack/vue-table`, `tailwindcss` 4. They are optional
peers so that an app that only takes the profile (React, a mail template)
installs nothing it does not use.

### A Vue app

```css
/* The app's stylesheet. Fonts first: the app serves them itself. The face is
   Avenir Next, a licensed font whose files are NOT in this public package;
   declare them as the family "Aadalen Avenir" (Regular up to weight 500, Demi
   from 600), plus @fontsource/jetbrains-mono. Then: */
@import "tailwindcss";
@import "tailwindcss-primeui";
@import "@aadalen/ui/theme.css";

/* Tailwind does not scan node_modules: point it at the kit's classes. */
@source "../node_modules/@aadalen/ui/src/**/*.{vue,ts}";
```

```ts
// main.ts
import LisaPreset, { lisaThemeOptions } from "@aadalen/ui/preset";
import { UI_LABELS } from "@aadalen/ui";

// The options are not optional: without them OpenVue follows the system's
// dark mode and the kit's fields turn black on a light page (src/preset.ts).
app.use(OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } });
app.provide(UI_LABELS, labels); // the kit's accessible names, in the app's language
```

```ts
// vite.config.ts (and a Vitest browser config). The package is .vue and .ts
// source, which Vite's pre-bundler cannot read, and Vite does not scan an
// excluded package for the modules it imports. This excludes the kit and
// lists its imports, so a page never re-bundles and reloads mid-session.
import { aadalenUiOptimizeDeps } from "@aadalen/ui/vite";

optimizeDeps: aadalenUiOptimizeDeps
// or merge: { include: [...yours, ...aadalenUiOptimizeDeps.include], exclude: [...] }
```

```js
// eslint.config.js: every `openvue/*` import checked against the kit's list
// (primitives.js): a part nobody has decided on, or one the kit replaces, fails.
import primitives from "@drwade/eslint-config/primitives";
import { OPENVUE_IMPORT_RULE } from "@aadalen/ui/primitives";

export default [...config, ...primitives(OPENVUE_IMPORT_RULE)];
```

### Anything else

```css
@import "@aadalen/ui/profil/tokens.css"; /* --profil-red, --profil-petrol, --profil-font-profile … */
```

`@aadalen/ui/profil/tokens.json` has the same values with the manual's rules
for each, and `@aadalen/ui/logo/<file>` the logo files.

## App identity: head, icons and tab titles

Every Ådalen app carries the **Å symbol on its own ground**, with its own
name, so a tab, a bookmark or a home screen tells the apps apart while they
stay one family. `profil/apps.json` holds each app's entry:

| App | `id` | Ground | In the tab |
| --- | --- | --- | --- |
| Customer portal | `portal` | red (the logo as it is) | «Ordre 40213 — Ådalen» |
| Utleiepark | `utleie` | petrol, the portal's (#12505F) | «Maskiner — Utleiepark» |
| TryggJobb | `trygg-jobb` | orange | «Avvik — TryggJobb» |
| The handbook | `handbok` | graphite | «Selge langtidsleie — Håndbok» |
| Filmstudio | `film-studio` | light grey, graphite Å | «Filmer — Filmstudio» |
| Ådalen design (this repo's site) | `design` | white, red Å | «Colours — Ådalen design» |

`pnpm icons` writes `icons/<id>/` from it: the symbol recoloured pixel by
pixel (never redrawn), as favicons, home-screen icons and a 1200 × 630 card
for link previews. A new app is a new entry and a ground no other app has
(the test refuses a repeat).

**The head.** The app's `index.html` carries only its charset, viewport and
the app's own extras; the plugin writes the rest and fails the build if
`index.html` still has its own `<title>`, icon, manifest, theme colour or
description.

```ts
// vite.config.ts
import { aadalenHead } from "@aadalen/ui/vite";

plugins: [vue(), aadalenHead("utleie")]
```

It sets `<html lang>` and `<title>`, the description, theme colour, icons,
manifest link and home-screen name, `noindex` for an internal app and the Open
Graph tags; and it serves and emits `icons/*`, `manifest.webmanifest` and, for
an internal app without its own, `robots.txt`. VitePress (the handbook) has no
`index.html`: it takes `headTags("handbok", { openGraph: false })` for its
`head` and the plugin with `{ html: false }` for the files.

**The tab title** is the page, then the app, the most specific part first
because a narrow tab cuts from the right; outside production it starts with
`[dev] `.

```ts
// router
import { installDocumentTitle, routeMetaTitle } from "@aadalen/ui/title";

installDocumentTitle(router, { appName: "Utleiepark" });           // meta.title
installDocumentTitle(router, { appName: "TryggJobb",               // or another key, translated
    title: routeMetaTitle("tittel", key => t(`nav.${key}`)) });

// a record's page, once it has loaded
useDocumentTitle(() => order.value && `Ordre ${order.value.number}`);

// the app's router test: every page has a title
expect(untitledRoutes(routes)).toEqual([]);
```

`@aadalen/ui/title` has no component imports, for an app that takes only
this (Filmstudio, which keeps its own copy of the kit).

## The design site

`docs/` is the design system shown with itself, at
[design.aadalen.cloud](https://design.aadalen.cloud) (Ådalen sign-in): the
profile, the tokens, every kit component running live with its source, and
whole screens put together from them. `pnpm docs:dev` runs it locally;
`pnpm docs:fonts` first gives it Avenir from a portal clone. It shows `main`.

## What goes where

The kit has three layers, and `primitives.js` draws the line between the
last two:

| Layer | What | Where |
| --- | --- | --- |
| The look | tokens, `theme.css`, the OpenVue preset | `@aadalen/ui/theme.css`, `@aadalen/ui/preset` |
| The parts | OpenVue's own components, used as they are | `openvue/<part>`, imported by the app |
| The patterns | what OpenVue does not have, or the rules around it | `@aadalen/ui` |

- The kit wraps an OpenVue part only to add a behaviour or a rule (FormField,
  ConfirmDialog, DataTable), never only to restyle or rename it: the preset
  restyles, and a pass-through wrapper would have to forward every prop, slot
  and `pt` option.
- `primitives.js` lists the OpenVue parts an app may import (each with its
  section on the design site and where its look comes from), the plumbing
  (the plugin, a service, a type), and the parts the kit replaces, with what
  to use instead. `test/primitives.spec.ts` keeps the list, the site and the
  preset in step.
- An app wanting a part on no list asks here first: the part joins
  `primitives.js` with its section on the site, or the kit builds a pattern.
- A pattern starts in the app that needs it, and moves here when a second app
  needs it or nothing in it is that app's own.
- An app changes a kit component only through its props, slots and the CSS
  variables it reads; never through `.p-*` or kit classes, `--p-*`, `:deep` or
  `!important`. When none is enough, the kit gets the prop or the variable.

## Changing it

`pnpm check` runs lint, typecheck and the tests. After editing
`profil/tokens.json`, run `pnpm tokens` to regenerate `profil/tokens.css`;
after editing `profil/apps.json` or the symbol, `pnpm icons`.

To try a change in an app before releasing it, link it from the app's
package (`pnpm link ../../../aadalen-design` from `customer-portal/apps/web`, for
instance) and never commit the link.

## Releasing

1. Bump `version` in `package.json`: **major** when a consumer must change
   (a token, export or prop renamed or removed), **minor** for anything a user
   can see, **patch** for a fix that changes nothing visible.
2. Add the version to `CHANGELOG.md`: what changed and what an app must do.
   A visible change gets a before/after screenshot.
3. Merge, then tag the merge commit `v<version>` and push the tag.
   The apps move to it with a PR each.

## Rights

The Ådalen name, logos and symbol are trademarks of Ådalen Truck AS. This
repository is public so that builds need no token, not as a licence to use
them.
