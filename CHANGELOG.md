# Changelog

Each version says what changed and what an app must do to take it.
See *Releasing* in the README for what a major, minor or patch means.

## 0.3.0 — 2026-12-04

The Vue kit takes on «Ådalen profilmanual» 1.0. Still Aura underneath; the
token names are unchanged, so no call site has to change for the look to move.

**What follows the manual**
- Colour: graphite text (#2D2C2C) on white and the manual's #F5F5F7 canvas.
  Petrol (#152B2E) is the primary button, checked controls and the dark chrome
  (sidebar, heroes, toasts); a lifted petrol (#08616A) carries links, focus
  and the active state. Red (#ED1D24) stays the logo's. The preset's unused
  gold ramp is gone ("Ingen egne farger").
- Type: Montserrat for everything (`font-sans`, `font-display` and
  `font-mono` all name it). `font-mono` turns on its tabular figures.
- Shape: buttons, toggles, chips, filter chips, tags and status badges are
  pills; cards 16px, inputs 10px.
- The white pill logo for petrol grounds, `logo/aadalen-pille-hvit.svg`: the
  original file with its two fills swapped (white pill, cut-out letters, as on
  manual p. 4). Replace it with the official file when one arrives.
- Orange is `<Button class="cta">`, for the one main customer action on a page.

**Where it departs from the manual, on purpose**
- Text on orange is near-black, not white: white on #F08A00 is 2.5:1 (WCAG AA
  needs 4.5:1). Links are petrol, not the manual's dark orange (#B85F00 is
  4.49:1, just under).
- Body text is 15px, buttons 15px (14px on a phone), one step under the
  manual's web scale: Montserrat runs about a tenth wider than most faces, and
  at the manual's sizes the 320px phone layouts lost their labels.
- Status colours and the dark-mode bridge are the app's own; the manual has
  none.

**Also**
- ws#130: the Tag severities now arrive (they were overwritten by Aura's own
  colours) and `status-ok-fg` meets AA.
- Overlays (selects, popovers, menus) open with a short fade and rise, dialogs
  settle from 96%; reduced motion keeps only the fade.
- The filled secondary button has graphite text, not Aura's muted grey.
- Fitted to Montserrat at 320px: the nav bar's back label and title (14px),
  the detail subline (13px), the status badge (12px), the dock's tab padding,
  and the default list figure column (`md`, 7.5rem: "1 234 567,00 kr").

**To take it:** serve Montserrat 400–700 (`@fontsource/montserrat`) and drop
the old faces; use `logo/aadalen-pille-hvit.svg` wherever the logo sits on
petrol; mark the page's main customer action `class="cta"`. Expect visual
tests that pinned the old colours or fonts to need their values updated.

## 0.2.0 — 2026-12-04

The kit moves from PrimeVue to **OpenVue 1.2**, the MIT-licensed fork of
PrimeVue 4.5.5. PrimeVue's next major is no longer MIT; OpenVue keeps the same
components, `p-` classes, `--p-` variables, presets and plugin options, so
nothing an app shows changes.

- Peers: `openvue` ^1.2 and `@openvue/themes` ^1.2 replace `primevue` and
  `@primeuix/themes`. `@aadalen/ui/vite` lists `openvue/*` modules.
- `@aadalen/ui/preset` builds on `@openvue/themes/aura`.

**To take it:** migrate the app too, in the same change. Run
`npx @openvue/migrate . --mode files-only` in the app; swap `primevue`,
`@primeuix/themes`, `@primevue/auto-import-resolver` and `primeicons` for
`openvue`, `@openvue/themes`, `@openvue/auto-import-resolver` and
`@openvue/openicons` (import `@openvue/openicons/primeicons.css`, which keeps
every `pi pi-*` class); rename the CSS layer `primevue` to `openvue`. Keep
`tailwindcss-primeui`: OpenVue kept the `--p-` prefix it reads. Then pin this
tag.

## 0.1.0 — 2026-12-04

The kit moves out of the customer portal. Nothing an app shows changes.

- `src/`: the portal's `packages/ui` as of `customer-portal@39174a7b`, with two
  exceptions. `createAppQueryClient` stays in the portal: it is the portal's
  query client, built on `@aadalen/domain-helpers`. `SidebarMenu`'s two
  optional props get an explicit `undefined` default (lint only; same
  behaviour).
- The Vue stack moves from `dependencies` to optional `peerDependencies`, so an
  app has one copy of each: list `vue`, `vue-router`, `primevue`,
  `@primeuix/themes` and `@tanstack/vue-table` in the app.
- New export `@aadalen/ui/notifications`: the toast store (`notifyError` …)
  without the components, for code that runs outside Vite (the portal's query
  client and its node-environment specs). The same module the root export
  re-exports, so both reach one store.
- New export `@aadalen/ui/vite`: the `optimizeDeps` a Vite app needs (exclude
  the kit, include the modules it imports). `test/vite.spec.ts` keeps the list
  equal to the kit's imports.
- New: `profil/` (the manual's colours, typefaces and logo rules, as
  `tokens.json` and generated `tokens.css`) and `logo/aadalen-pille.svg`. Not
  used by `src/` yet.

**To take it:** replace the workspace `@aadalen/ui` with
`github:Adalen-Truck/aadalen-design#v0.1.0`, point Tailwind's `@source` at
`node_modules/@aadalen/ui/src`, and merge `@aadalen/ui/vite`'s
`aadalenUiOptimizeDeps` into Vite's `optimizeDeps` (the app's and any Vitest
browser config's).
