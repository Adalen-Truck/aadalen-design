---
title: App identity
description: One symbol, one ground per app, and the head and tab title every Ådalen app gets from profil/apps.json.
---

<script setup>
import AppCards from "./demos/AppCards.vue";
</script>

## The apps

Every Ådalen app carries the **Å symbol on its own ground**, with its own
name, so a tab, a bookmark or a home screen tells the apps apart while they
stay one family. Each card below is an entry in `profil/apps.json` with the
icons `pnpm icons` made from it: the round icon a tab or a bookmark shows,
the home-screen icon cropped as a phone crops it, and the favicon in a tab.

<Demo title="profil/apps.json">
  <AppCards />
</Demo>

## The rules

- **One symbol.** Every icon is the Å symbol from `logo/`, never a new mark.
- **One ground per app.** A new app is a new entry in `apps.json` and a ground
  no other app has; the test refuses a repeat. A ground is a colour name from
  `tokens.json`, or a hex where the apps' own colour differs from the manual's,
  with a `groundNote` that says why.
- **Recoloured, never redrawn.** `pnpm icons` maps the symbol's red and white
  onto the app's ground and glyph pixel by pixel, and writes `icons/<id>/`:
  favicons, home-screen icons and a 1200 × 630 card for link previews.
- **The plugin owns the head.** An app never writes its title, icons,
  manifest, theme colour or description by hand.
- **«Page — App» in the tab.** The page first, then the app, because a narrow
  tab cuts from the right. Outside production the title starts with `[dev] `.

::: danger Don't
Give two apps the same ground, draw an app its own mark, or hand-edit a file
in `icons/`: change `apps.json` and run `pnpm icons`.
:::

## The head

The app's `index.html` keeps only its charset, its viewport and its own
extras. `aadalenHead()` writes the rest, and fails the build if `index.html`
still has its own `<title>`, icon, manifest, theme colour or description.

```ts
// vite.config.ts
import { aadalenHead } from "@aadalen/ui/vite";

plugins: [vue(), aadalenHead("utleie")]
```

It sets `<html lang>` and `<title>`, the description, theme colour, icons,
manifest link and home-screen name, `noindex` for an internal app and the
Open Graph tags. It serves and emits `icons/*`, `manifest.webmanifest`, and
for an internal app without its own, `robots.txt`.

A VitePress site has no `index.html`: it takes the tags for its `head` and
the plugin with `{ html: false }` for the files. This site does the same.

```ts
// .vitepress/config.ts
import { aadalenHead, headTags } from "@aadalen/ui/vite";

head: headTags("handbok", { openGraph: false }),
vite: { plugins: [aadalenHead("handbok", { html: false })] }
```

## The tab title

`@aadalen/ui/title` sets the title after every navigation, from the route's
`meta.title` unless told otherwise. It has no component imports, so an app
that takes only this (Filmstudio) can.

```ts
// router
import { installDocumentTitle, routeMetaTitle } from "@aadalen/ui/title";

installDocumentTitle(router, { appName: "Utleiepark" });           // meta.title
installDocumentTitle(router, { appName: "TryggJobb",               // or another key, translated
    title: routeMetaTitle("tittel", key => t(`nav.${key}`)) });
```

A record's page names itself once it has loaded; until then the route's title
stands.

```ts
import { useDocumentTitle } from "@aadalen/ui/title";

useDocumentTitle(() => order.value && `Ordre ${order.value.number}`);
```

| Where | The tab says |
| --- | --- |
| A record | «Ordre 40213 — Ådalen» |
| A page | «Ordre — Ådalen» |
| No title | «Ådalen» |
| A `dev.*` host or the local dev server | «[dev] Ordre — Ådalen» |

The app's router test makes sure every page has a title:

```ts
import { untitledRoutes } from "@aadalen/ui/title";

expect(untitledRoutes(routes)).toEqual([]);
```

## Still open

The grounds are colour variants of the symbol, chosen on 2026-12-07; they
are still to be confirmed with the manual's owner. The symbol is a raster
(`logo/aadalen-symbol.png`) until the manual's owner supplies the vector;
then it replaces the PNG and the apps gain an SVG favicon.
