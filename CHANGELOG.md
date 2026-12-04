# Changelog

Each version says what changed and what an app must do to take it.
See *Releasing* in the README for what a major, minor or patch means.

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
