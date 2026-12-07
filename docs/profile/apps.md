---
title: App icons
description: Every Ådalen app's icon, the same Å on the app's own colour, as it looks in a browser tab and on a phone, and the rules for a new one.
---

<script setup>
import AppCards from "./demos/AppCards.vue";
import AppIconGrid from "./demos/AppIconGrid.vue";
import AppIconsInUse from "./demos/AppIconsInUse.vue";
import DownloadsLink from "./demos/DownloadsLink.vue";
</script>

## The apps

<Demo surface="paper">
  <AppIconGrid />
</Demo>

Every Ådalen app has the same Å symbol, each on its own colour. One family,
and still easy to tell apart.

<DownloadsLink
  text="Each app's icon as a 512 px PNG."
  title="Download the app icons"
/>

**Rules**
- The same Å on every app, from the logo's symbol. Never a new mark, and
  never a redrawn Å.
- Each app has its own colour. No two apps share one.
- An icon is always the file. Never recolour or edit it yourself: a new app,
  or a new colour, is made by the developers from the list of apps.

## In a tab and on a phone

<Demo>
  <AppIconsInUse />
</Demo>

**Rules**
- The tab says the page first, then the app: «Ordre 40213 — Ådalen». A
  narrow tab cuts from the right, so the page stays readable.
- Outside the live apps, the tab starts with «[dev]».

::: details For developers

**Each app's entry.** `profil/apps.json` lists every app: its names, what it
is for, its audience, and the ground and glyph colours of its icon. A ground
is a colour name from `tokens.json`, or a hex where the apps' own colour
differs from the manual's, with a `groundNote` that says why. A new app is a
new entry with a ground no other app has; the test refuses a repeat.

**The icons.** `pnpm icons` maps the symbol's red and white onto the app's
ground and glyph pixel by pixel (never redrawn) and writes `icons/<id>/`:
favicons, home-screen icons and a 1200 × 630 card for link previews. Never
hand-edit a file there: change `apps.json` and run `pnpm icons`.

<Demo title="profil/apps.json">
  <AppCards />
</Demo>

**The head.** The plugin owns it: the app's `index.html` keeps only its
charset, its viewport and its own extras, and `aadalenHead()` fails the build
if it still has its own `<title>`, icon, manifest, theme colour or
description.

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

**The tab title.** `@aadalen/ui/title` sets it after every navigation, from
the route's `meta.title` unless told otherwise. It has no component imports,
so an app that takes only this (Filmstudio) can.

```ts
// router
import { installDocumentTitle, routeMetaTitle } from "@aadalen/ui/title";

installDocumentTitle(router, { appName: "Utleiepark" });           // meta.title
installDocumentTitle(router, { appName: "TryggJobb",               // or another key, translated
    title: routeMetaTitle("tittel", key => t(`nav.${key}`)) });
```

A record's page names itself once it has loaded; until then the route's
title stands.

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

<<< ./demos/AppIconGrid.vue

:::

## Not settled yet

- The app colours are still to be confirmed with the manual's owner.
- The Å symbol is a large picture until the manual's owner supplies it as a
  vector file; then the apps also get a sharper icon for the browser tab.
