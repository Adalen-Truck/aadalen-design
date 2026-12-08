---
title: Getting started
description: Adding @aadalen/ui to a Vue app, step by step — the package, the stylesheet, OpenVue, the head and the tab title — and how a new version reaches the app.
---

`@aadalen/ui` gives a Vue app Ådalen's look and parts in one package:

- **The components**: the app shell, lists, record pages, filters, forms,
  feedback, the phone parts.
- **The theme**: the colours, type, shapes, shadows and motion as Tailwind
  classes, and the OpenVue preset that dresses OpenVue's own controls.
- **The app's identity**: its title, icons and manifest in the page head, and
  «Page — App» tab titles.

It ships as source: the app keeps its own Vue, Tailwind and TypeScript
build. It has no i18n, store or API of its own. Not a Vue app? See
[Only the brand](#only-the-brand).

## 1. Add the package

Pin it to a release tag. The repository is public, so no token is needed,
in a build or on a laptop.

```jsonc
// package.json, "dependencies"
"@aadalen/ui": "github:Adalen-Truck/aadalen-design#v0.9.2"
```

Then add what the kit builds on, if the app does not have it yet:

```sh
pnpm add vue vue-router openvue @openvue/themes @openvue/openicons @tanstack/vue-table @fontsource/jetbrains-mono
pnpm add -D tailwindcss @tailwindcss/vite tailwindcss-primeui
```

OpenVue is the MIT-licensed fork of PrimeVue 4.5.5: its components,
`p-` classes and presets are PrimeVue's, so PrimeVue 4's documentation
applies.

## 2. Set up the stylesheet

In the app's main stylesheet:

```css
/* The cascade order first: OpenVue's theme above Tailwind's base, below its utilities. */
@layer theme, base, openvue, components, utilities;

@import "@fontsource/jetbrains-mono/400.css";
@import "tailwindcss";
@import "tailwindcss-primeui";
@import "@aadalen/ui/theme.css";

/* Tailwind does not scan node_modules: point it at the kit's classes. */
@source "../node_modules/@aadalen/ui/src/**/*.{vue,ts}";

html { text-rendering: geometricPrecision; }
```

Keep `geometricPrecision`: without it, Linux (the CI browser, the handbook's
video renderer) snaps Avenir to whole pixels and opens gaps inside words.

## 3. Add the fonts

Avenir Next is licensed, so its two files are not in this public package.
The app serves them itself: copy them from the customer portal
(`apps/web/src/assets/fonts/`) and declare them, in the same stylesheet, as
the family «Aadalen Avenir»: Regular up to weight 500, Demi from 600.

```css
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
```

## 4. Install OpenVue with the preset

```ts
// main.ts
import OpenVue from "openvue/config";
import ToastService from "openvue/toastservice";
import "@openvue/openicons/primeicons.css";
import LisaPreset, { lisaThemeOptions } from "@aadalen/ui/preset";
import { UI_LABELS } from "@aadalen/ui";

app.use(OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } });
app.use(ToastService);
app.provide(UI_LABELS, labels);
```

```vue
<!-- App.vue, once: where notify() and confirmAction() show -->
<NotificationsHost />
<ConfirmHost :describe-error="errorMessage" />
```

- **Pass the options.** Without `lisaThemeOptions`, OpenVue follows the
  system's dark mode and the kit's fields turn black on a light page.
- **`UI_LABELS`** are the words the kit says itself («Lukk», «Neste side»,
  «Ingen treff»), in the app's language. A label a page passes as a prop
  still wins.
- **One place for messages and questions.** A notification goes through
  [`notify()`](../components/feedback.html#notifications) and a "are you
  sure?" through [`confirmAction()`](../components/forms.html#asking-from-code),
  never OpenVue's `useToast()` or `useConfirm()`: the two hosts draw them in
  Ådalen's look, in one place.

## 5. Configure Vite

```ts
// vite.config.ts
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { aadalenHead, aadalenUiOptimizeDeps } from "@aadalen/ui/vite";

export default defineConfig({
    plugins: [vue(), tailwindcss(), aadalenHead("utleie")],
    optimizeDeps: aadalenUiOptimizeDeps
});
```

- **`aadalenHead("<id>")`** writes the page head from the app's entry in
  `profil/apps.json`: title, description, icons, manifest, theme colour. A
  new app adds its entry there first. See [App icons](../profile/apps.html).
- **Empty the head of `index.html`** down to its charset and viewport: the
  build fails if it still has its own title, icon, manifest, theme colour or
  description.
- **`aadalenUiOptimizeDeps`** keeps Vite from reloading a page mid-session:
  the kit is `.vue` source, which Vite's pre-bundler cannot read. Use it in a
  Vitest browser config too.

## 6. Name the tabs

```ts
// router.ts
import { installDocumentTitle } from "@aadalen/ui/title";

installDocumentTitle(router, { appName: "Utleiepark" });

// { path: "/maskiner", meta: { title: "Maskinpark" } }  →  «Maskinpark — Utleiepark»
```

Give every route a `meta.title`. On a `dev.` host or localhost each title
starts with `[dev] `.

## 7. Check it

Start the app. The tab shows the app's icon and «[dev] Maskinpark —
Utleiepark», and a button is petrol with rounded corners:

```vue
<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <Button label="Lagre" />
</template>
```

From here, start a page from a whole screen: a
[list page](../patterns/list-page.html) or a
[record page](../patterns/record-page.html).

## 8. Turn on the import check

The app's lint then checks every OpenVue import against the kit's list, so
a part nobody has decided on, or one the kit replaces, cannot slip in:

```js
// eslint.config.js
import config from "@drwade/eslint-config";
import primitives from "@drwade/eslint-config/primitives";
import { OPENVUE_IMPORT_RULE } from "@aadalen/ui/primitives";

export default [
    ...config,
    ...primitives(OPENVUE_IMPORT_RULE)
];
```

`import Galleria from "openvue/galleria"` passes; `import { useToast } from
"openvue/usetoast"` fails with «use notify() from @aadalen/ui»; an OpenVue
part that is on no list fails with «ask the kit first». The check uses
`no-restricted-imports` and `vue/no-restricted-html-elements`: an app that
sets either rule itself merges its own entries into the same rule, because a
later config replaces an earlier one's options.

An app that auto-imports OpenVue components (`unplugin-vue-components` with
the OpenVue resolver) or registers them globally has no import statement to
check: the template check still catches the replaced ones (`<Toast>`,
`<Card>`), but not a part on no list; OpenVue's `<ConfirmDialog>` shares its
tag with the kit's, so only its import is caught. Import the parts in each
file, or limit the resolver to the kit's list (`OPENVUE_PRIMITIVES` names
them), as the portal does.

## What to import from where

The kit has three layers. Before building something, find its layer:

| | What it is | Where it comes from |
| --- | --- | --- |
| **The look** | Colours, type, corners, heights: the [tokens](./tokens.html), `theme.css` and the preset | `@aadalen/ui/theme.css`, `@aadalen/ui/preset`, once in `main.ts` |
| **The parts** | OpenVue's own buttons, fields, pickers, menus, dialogs: [Buttons and fields](./controls.html), [Tables, photos and progress](./display.html) | `openvue/<part>`, imported in the page |
| **The patterns** | What OpenVue does not have, or the rules around it: the app frame, lists, filters, the DataTable, record pages, forms, feedback | `@aadalen/ui` |

- **Use a part as it is.** The preset gives it the look; never give one its
  own height, corners or colours at the call site.
- **The kit wraps a part only to add something:** a behaviour or a rule
  (FormField ties a field to its label and error; ConfirmDialog words the
  question). Never only to restyle or rename it.
- **Something new starts in the app** that needs it. It moves into the kit
  when a second app needs it, or when nothing in it is that app's own.
- **A part on no list is asked for first.** The kit then adds it to
  `primitives.js` with a section on this site, or builds a pattern.
- **A kit component is changed through what it offers:** its props, its
  slots, the CSS variables it reads. Never by reaching into its classes or
  OpenVue's (`.p-*`, `--p-*`, `:deep`, `!important`). When none is enough,
  the kit gets a new prop or variable: a change in one place, for every app.

## Only the brand

A product that is not a Vue app (a mail template, D365, a React app) takes
the brand alone:

```css
@import "@aadalen/ui/profil/tokens.css"; /* --profil-red, --profil-petrol, --profil-font-profile … */
```

`@aadalen/ui/profil/tokens.json` has the same values with the profile
manual's rule for each, and `@aadalen/ui/logo/<file>` the logo files.

## New versions

A change to the kit is a release: a version in the changelog that says what
each app must do, and a tag. **Nothing reaches an app until it moves its
pin** to the new tag, in a pull request of its own. This site always shows
the newest version; the version in the top bar says which.

| App | Takes |
| --- | --- |
| Customer portal | the kit, the theme, the preset |
| Utleiepark | the kit, with its own denser preset on top |
| TryggJobb | the kit, the theme, the preset |
| Filmstudio | the tab titles and the head (its kit is its own copy) |
| Håndbok | the head; its VitePress theme copies the tokens |
