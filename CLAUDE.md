# aadalen-design — agent notes

`@aadalen/ui`: Ådalen's brand profile (`profil/`, `logo/`) and the shared Vue
component kit (`src/`). See the README for what each part is, how apps
install it, and how a release is made.

It started from `Dr-Wade/starter` and kept the tooling (lint config, Node and
pnpm versions, the PR check, `atlas.json`), but it is a single source package:
no API, database, worker, images or deploy. Stack and CI conventions are
otherwise the handbook's (`~/repos/handbook`).

## Who uses it

| Consumer | Takes | Since |
| --- | --- | --- |
| `customer-portal` (`apps/web`) | the kit, `theme.css`, the preset | 0.1.0 |
| `utleie` | still a hand-kept mirror in `packages/ui`; moves to this package when it adopts the profile | — |
| `handbok` | copies the portal's tokens into its VitePress theme by hand; to take `theme.css` or `profil/` | — |
| `trygg-jobb`, `aadalen-d365`, `mail-templates` | to take `profil/` and `logo/` only | — |

A change here reaches an app only when the app moves its pinned tag. Say in
`CHANGELOG.md` what each app must do, and open the follow-up in each consumer
that the change affects.

## Rules

- **Nothing app-specific.** No i18n, store, router routes, API client or
  domain types. Words the kit says itself go through `UI_LABELS`
  (`src/labels.ts`); everything else comes in as props or slots. What only
  one app needs stays in that app.
- **Design tokens, never palette scales.** Components use the semantic tokens
  from `src/styles/theme.css` (`text-text-3`, `bg-accent-soft`,
  `bg-status-ok-bg` …). Lint rejects raw Tailwind palette classes in script
  literals; review catches them in templates.
- **Red is the logo.** `--color-brand-red` / `--profil-red` is for the logo
  and the small details the manual allows, never buttons, links or large
  surfaces. Errors use the dulled `status-danger` red.
- **`profil/tokens.json` is the source** of the brand. `profil/tokens.css` is
  generated (`pnpm tokens`); `test/tokens.spec.ts` fails when it is stale.
- **The logo is a file.** Use what is in `logo/`; never draw, trace or type
  it. `aadalen-pille-hvit.svg` is the original with its two fills swapped
  (the manual's white pill for petrol), until the official file arrives.
  Missing variants (symbol, colour variants, business-unit logos) come from
  the manual's owner, not from a redraw.
- **Orange is one button per page.** `<Button class="cta">` is the manual's
  action colour, for the one main thing a customer does there. Everything
  else is the petrol primary or quieter. Text on it is near-black (AA).
- **Montserrat runs wide.** Check new chrome at 320px: the app sets it one
  step under the manual's web sizes for that reason (see CHANGELOG 0.3.0).
- **The manual PDF stays out of the repo** (`.gitignore` refuses `*.pdf`).
- **Type-checking is `tsc` with `src/shims-vue.d.ts`**, as in the apps that
  import this source: `.vue` files are not checked by vue-tsc yet.

## Commands

```sh
pnpm install
pnpm check        # lint + typecheck + tests, before every commit
pnpm tokens       # regenerate profil/tokens.css after editing tokens.json
```

## Tests

`test/` holds the pure logic's specs (filters, table state, list-row fold,
search, composables) and the profile's. The components themselves are
exercised by the portal's DOM and browser suites (`customer-portal/test/dom`,
`test/browser`), which run against the version the portal pins.
