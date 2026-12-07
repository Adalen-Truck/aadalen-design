---
title: Getting started
description: Putting @aadalen/ui in an app — the package, the stylesheet, OpenVue, the head and the tab title — and how a change to it reaches the apps.
---

## The package

`@aadalen/ui` is installed from GitHub, pinned to a tag. The repository is
public: no token is needed, in a build or on a laptop.

```jsonc
// package.json
"@aadalen/ui": "github:Adalen-Truck/aadalen-design#v0.9.0"
```

It ships **source**: the app owns its Vue, Tailwind and TypeScript pipeline.
It has no i18n, store or API of its own. A Vue app also lists the peers it
uses: `vue`, `vue-router`, `openvue`, `@openvue/themes`,
`@tanstack/vue-table`, `tailwindcss` 4.

## The stylesheet

```css
/* The app's stylesheet. The cascade order first, so OpenVue's theme sits
   above Tailwind's base and below its utilities. */
@layer theme, base, openvue, components, utilities;

@import "@fontsource/jetbrains-mono/400.css";
@import "tailwindcss";
@import "tailwindcss-primeui";
@import "@aadalen/ui/theme.css";

/* Tailwind does not scan node_modules: point it at the kit's classes. */
@source "../node_modules/@aadalen/ui/src/**/*.{vue,ts}";

/* Avenir Next is licensed: the app serves the two files itself, never this
   public package. Regular up to 500, Demi from 600. */
@font-face {
  font-family: "Aadalen Avenir";
  font-weight: 100 500;
  font-display: swap;
  src: url("./assets/fonts/AvenirNextLTPro-Regular.woff2") format("woff2");
  ascent-override: 84%;
  descent-override: 16%;
}
@font-face {
  font-family: "Aadalen Avenir";
  font-weight: 600 900;
  font-display: swap;
  src: url("./assets/fonts/AvenirNextLTPro-Demi.woff2") format("woff2");
  ascent-override: 84%;
  descent-override: 16%;
}

html { text-rendering: geometricPrecision; }
```

`geometricPrecision` is not decoration: without it, Linux (the CI browser,
the handbook's video renderer) snaps Avenir's glyphs to whole pixels and
opens gaps inside words.

## OpenVue and the labels

```ts
// main.ts
import OpenVue from "openvue/config";
import "@openvue/openicons/primeicons.css";
import LisaPreset, { lisaThemeOptions } from "@aadalen/ui/preset";
import { UI_LABELS } from "@aadalen/ui";

// The options are not optional: without them OpenVue follows the system's
// dark mode and the kit's fields turn black on a light page.
app.use(OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } });

// The words the kit says itself ("Lukk", "Neste side", "Ingen treff"),
// in the app's language. A prop a page passes still wins.
app.provide(UI_LABELS, labels);
```

## Vite

```ts
// vite.config.ts
import { aadalenHead, aadalenUiOptimizeDeps } from "@aadalen/ui/vite";

export default defineConfig({
    plugins: [vue(), aadalenHead("utleie")],
    // The kit is .vue source, which Vite's pre-bundler cannot read: this
    // excludes it and lists its imports, so a page never reloads mid-session.
    optimizeDeps: aadalenUiOptimizeDeps
});
```

`aadalenHead()` writes the `<head>`: the title, description, icons, manifest
and theme colour, from the app's entry in `profil/apps.json`. `index.html`
must not carry any of them itself; the build fails if it does. See
[App identity](../profile/apps.html).

## The tab title

```ts
// router.ts
import { installDocumentTitle } from "@aadalen/ui/title";

installDocumentTitle(router, { appName: "Utleiepark" });
// routes: { path: "/maskiner", meta: { title: "Maskinpark" } } → «Maskinpark — Utleiepark»
```

On a `dev.` host or localhost every title starts with `[dev] `.

## The profile without the kit

A product that is not a Vue app (a mail template, D365, a React app) takes
only the brand:

```css
@import "@aadalen/ui/profil/tokens.css"; /* --profil-red, --profil-petrol, --profil-font-profile … */
```

`@aadalen/ui/profil/tokens.json` has the same values with the manual's rule
for each, and `@aadalen/ui/logo/<file>` the logo files.

## How a change reaches the apps

A change here is a release: a version in `CHANGELOG.md` that says what each
app must do, a tag, and then one pull request per app that moves its pin to
the new tag. Nothing reaches an app until it moves its pin. This site always
shows `main`, the newest version; the version in the top bar says which.

| App | Takes |
| --- | --- |
| Customer portal | the kit, the theme, the preset |
| Utleiepark | the kit, on its own denser preset on top |
| TryggJobb | the kit, the theme, the preset |
| Filmstudio | the title and the head (its kit is its own copy) |
| Håndbok | the head; its VitePress theme copies the tokens |
