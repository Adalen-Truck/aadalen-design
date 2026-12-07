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
| `utleie` (`apps/web`) | the kit, `theme.css`, the preset, on OpenVue; denser than the portal through its own preset on top | 0.5.0 |
| `handbok` | copies the portal's tokens into its VitePress theme by hand; to take `theme.css` or `profil/` | — |
| `trygg-jobb` | the kit, `theme.css`, the preset | 0.5.0 |
| `aadalen-d365`, `mail-templates` | to take `profil/` and `logo/` only | — |
| `film-studio` | `@aadalen/ui/title` and the head (its kit is its own copy) | 0.8.0 |
| every app in `profil/apps.json` | the head plugin (`aadalenHead`), the icons, the tab title | 0.8.0 |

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
  it. Missing variants (symbol, colour variants, business-unit logos) come
  from the manual's owner, not from a redraw.
- **One ground per app.** An app's icon is the Å symbol recoloured onto its
  own ground (`profil/apps.json`, `pnpm icons`), never a new mark. The head,
  icons, manifest and tab title come from that entry through `aadalenHead()`
  and `installDocumentTitle()`; an app never writes them by hand. The symbol
  is a raster (`logo/aadalen-symbol.png`) until the manual's owner supplies
  the vector; then it replaces the PNG and the apps gain an SVG favicon.
- **The manual PDF stays out of the repo** (`.gitignore` refuses `*.pdf`).
- **No font files here either.** Avenir Next is licensed; this repo is public.
  The tokens name the family ("Aadalen Avenir"); each app serves the files.
- **The manual describes the apps more than it changes them.** Its web page
  (p. 14) was drawn from the existing portal: rounded-rectangle buttons, the
  dark sidebar with the red pill (p. 4), petrol primaries. Before changing a
  shape or a colour "to match the manual", check that page and ask: 0.3.0
  re-themed everything from the tag/label rules on p. 10 and had to be
  withdrawn.
- **Type-checking is `vue-tsc`** (since 0.5.0), so the `.vue` files are
  checked too: Utleiepark runs vue-tsc over its imports and sees every error
  in them. `src/shims-vue.d.ts` stays for apps that check with plain `tsc`.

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
