---
title: Ådalen design
description: The profile, the tokens and the Vue kit that every Ådalen app is built from, each part shown working.
---

<script setup>
import OverviewApps from "./demos/OverviewApps.vue";
import OverviewSections from "./demos/OverviewSections.vue";
</script>

This is `@aadalen/ui`, Ådalen's design system, shown with itself: the page
you are reading is drawn by the kit's own shell, and every example is the
real component running, with its source under it.

<OverviewSections class="not-doc" />

## One family

Every Ådalen app carries the same Å symbol on its own ground, so a tab or
a home screen tells them apart and still reads as one company.

<OverviewApps class="not-doc" />

## Three rules above the rest

1. **Red is the logo.** Not a button, a link, a heading or a background.
   Actions are petrol; an error uses the dulled status red.
2. **Tokens, never raw values.** A component says `bg-paper` and
   `rounded-control`, never `bg-gray-50` or `8px`, so every app changes from
   one file.
3. **The logo is a file.** Never redrawn, traced or retyped; an app's icon is
   the symbol recoloured, not a new mark.

## Where it lives

The source is [Adalen-Truck/aadalen-design](https://github.com/Adalen-Truck/aadalen-design).
A change is a pull request there, then a release that each app takes by
moving its pin ([Getting started](./foundations/install.html)). The profile
manual itself is not in the repository; ask IT for it.
