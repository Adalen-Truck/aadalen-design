---
title: Downloads
description: The logo, the symbol, the app icons and the colours, as files. Always take them from here, never from a screenshot or an old presentation.
---

<script setup>
import DownloadList from "./demos/DownloadList.vue";
import apps from "../../profil/apps.json";

const logo = [
  { name: "Logo, vector", format: "SVG", href: "/downloads/aadalen-logo.svg", preview: "/downloads/aadalen-logo.svg", what: "For print, signs and anything that is scaled: sharp at every size." },
  { name: "Logo, large", format: "PNG", href: "/downloads/aadalen-logo-2400.png", preview: "/downloads/aadalen-logo-1200.png", what: "2400 px wide, transparent around the pill. Posters, presentations, video." },
  { name: "Logo, medium", format: "PNG", href: "/downloads/aadalen-logo-1200.png", preview: "/downloads/aadalen-logo-1200.png", what: "1200 px wide. Documents, social media, a slide." },
  { name: "Logo, small", format: "PNG", href: "/downloads/aadalen-logo-400.png", preview: "/downloads/aadalen-logo-400.png", what: "400 px wide. E-mail and web pages." },
  { name: "The Å symbol", format: "PNG", href: "/downloads/aadalen-symbol.png", preview: "/downloads/aadalen-symbol-512.png", what: "The round symbol alone, 1721 px: a profile picture, an app icon, a small space." }
];

const icons = Object.entries(apps.apps).map(([id, app]) => ({
  name: app.name,
  format: "PNG",
  href: `/downloads/app-icons/${id}/icon-512.png`,
  preview: `/downloads/app-icons/${id}/icon-512.png`,
  what: `The ${app.shortName} app's icon, 512 px.`
}));

const colours = [
  { name: "The colours for developers", format: "CSS", href: "/downloads/aadalen-colours.css", what: "The profile's colours and fonts as CSS variables (--profil-red …)." },
  { name: "The whole profile as data", format: "JSON", href: "/downloads/aadalen-profile.json", what: "Every colour with its HEX, RGB, CMYK and RAL, the fonts and the logo rules." }
];
</script>

## Logo

<DownloadList :files="logo" />

Before using it, read the [logo rules](./logo.html): the space around it,
the smallest size, and the backgrounds it may sit on.

## App icons

<DownloadList :files="icons" />

Each app's icon is the Å on that app's own colour. More sizes are in the
repository's `icons/` folder; see [App icons](./apps.html).

## Colours

Every colour's codes (HEX, RGB, CMYK, RAL) are on [Colours](./colours.html):
click a code to copy it.

<DownloadList :files="colours" />

## Fonts

**Montserrat** is free: download it from
[Google Fonts](https://fonts.google.com/specimen/Montserrat). **Avenir
Next** is licensed: ask IT before installing it. See
[Typography](./typography.html) for which to use where.
