# Changelog

Each version says what changed and what an app must do to take it.
See *Releasing* in the README for what a major, minor or patch means.

## 0.5.0 — 2026-12-04

- `SidebarMenu`: a menu item takes a `badge` (a number or short text), shown
  as a count at the end of the link, as the open items behind it. A zero or an
  empty value shows nothing. For Utleiepark's menu, which counts machines,
  open On/Off tasks and insurance cases.
- `NotificationsHost`: two type errors that only `vue-tsc` sees (the watched
  list's previous value, and OpenVue's `ToastEvent` on close). No change in
  behaviour.
- `pnpm typecheck` runs `vue-tsc`, so the `.vue` files are checked as well as
  the `.ts`. An app that runs `vue-tsc` (Utleiepark) checks the kit's source
  too, and found the two errors above.

**To take it:** nothing required. Pass `badge` on a `SidebarMenuItem` to show
a count.

## 0.4.0 — 2026-12-04

The look is 0.2.0's again, in Avenir Next. This replaces 0.3.0, which no app
shipped.

- Typeface: `font-sans` and `font-display` are Avenir Next, as on aadalen.no
  (profile manual p. 14) and in the logo, under the family name
  "Aadalen Avenir". It is a licensed face, so **the files are not in this
  public package**: the app serves them itself, declared as the website does
  (Regular for weights up to 500, Demi from 600). `font-mono` stays JetBrains
  Mono.
- ws#130: the Tag severities now arrive (they were overwritten by Aura's own
  colours) and `status-ok-fg` meets AA.
- Fitted to Avenir Next at 320px: the nav bar's back label gets 4px more room
  beside the title, and buttons in `MobileActionBar` get 12px side padding.

**To take it:** serve the two Avenir Next files as "Aadalen Avenir" (see the
portal's `apps/web/src/styles.css`), keep `@fontsource/jetbrains-mono`, drop
Archivo and Hanken Grotesk, and set `text-rendering: geometricPrecision` on
`html` so Linux renderers space the glyphs by their true advances.

## 0.3.0 — 2026-12-04 (withdrawn)

Re-themed the kit around the profile manual: petrol sidebar with a white pill
logo, pill-shaped buttons, Montserrat, new neutrals and an orange `cta`
button. It over-read the manual. Page 14, the manual's page for the web, shows
the rounded-rectangle buttons the apps already had (the pills on p. 10 are
tags and labels); the dark sidebar with the red pill was already one of the
manual's own variants (p. 4); and the manual's web section was drawn from the
existing portal, so the typeface was the change it asked for. 0.4.0 undoes all
of it. The tag stays, so the history is honest; do not pin it.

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
