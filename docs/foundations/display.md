---
title: Tables, photos and progress
description: OpenVue's parts for showing things rather than asking for them — a plain table, a photo gallery, a progress bar, loading shapes and a divider — in Ådalen's look, and when to use each.
---

<script setup>
import DisplayTable from "./demos/DisplayTable.vue";
import DisplayGalleria from "./demos/DisplayGalleria.vue";
import DisplayProgress from "./demos/DisplayProgress.vue";
import DisplaySkeleton from "./demos/DisplaySkeleton.vue";
import DisplayDivider from "./demos/DisplayDivider.vue";
</script>

The parts that show something: a table of lines, the photos of a machine,
how far a checklist has come. Like the [buttons and fields](./controls.html),
they are OpenVue's own, in Ådalen's look.

::: details For developers

The kit does not wrap these either: an app imports them from OpenVue, and
the preset and the tokens give them the look. With
[Buttons and fields](./controls.html), this page lists every OpenVue part an
app uses; `primitives.js` in the kit holds the same list for the import
check.

:::

## DataTable from OpenVue

<Demo surface="paper">
  <DisplayTable />
</Demo>

A plain table: the lines of an order, a register read on a computer, a
report. Rows and columns, nothing around them.

**When to use**
- A small table inside a record or a dialog: the lines of an order.
- A dense register or report people read on a computer, like a spreadsheet.

**Rules**
- A list people search, filter and open, on a computer and a phone, is the
  kit's [DataTable](../components/data-table.html#datatable), which turns
  into cards on a phone. This one does not; it scrolls sideways.
- Numbers and amounts are right-aligned, with figures of one width.
- An order or a serial number is in the code face.

::: details For developers

```ts
import DataTable from "openvue/datatable";
import Column from "openvue/column";
```

| Prop | What it does |
| --- | --- |
| `:value`, `data-key` | The rows, and the field that tells them apart |
| `size="small"` | Denser rows, for a table inside a record |
| `body-class` | On a `Column`: `text-right tabular-nums` for a number |
| `header-class` | On a number `Column`: `[&>div]:justify-end`, so its heading is on the right too |
| `#body` | On a `Column`: the cell, when it is more than the field |

[PrimeVue: DataTable](https://v4.primevue.org/datatable/).

<<< ./demos/DisplayTable.vue

:::

## Galleria

<Demo surface="paper">
  <DisplayGalleria />
</Demo>

The photos of a machine, a booking or a listing, as small pictures that open
full screen. Press one.

**Rules**
- Every photo says in words what it shows: «Den slitte hydraulikkslangen
  ved masten», not «Bilde 3».
- The small pictures keep one shape, so the grid does not jump while they
  load.
- Full screen, the reader moves with the arrows and the arrow keys, and
  closes with Esc.

::: details For developers

```ts
import Galleria from "openvue/galleria";
```

| Prop | What it does |
| --- | --- |
| `v-model:visible`, `full-screen` | The full-screen viewer, opened from the page's own grid |
| `v-model:active-index` | The photo shown: set it to the one pressed |
| `circular`, `show-item-navigators` | Arrows, round from the last to the first; only with more than one photo |
| `#item` | The photo, with its text as the `alt` and a caption |

The grid is the page's own: buttons around images, each named for the photo.
[PrimeVue: Galleria](https://v4.primevue.org/galleria/).

<<< ./demos/DisplayGalleria.vue

:::

## ProgressBar

<Demo surface="paper">
  <DisplayProgress />
</Demo>

How far something has come, when that can be counted: the points of a
checklist, the rows of an import.

**Rules**
- Only when the end is known. While waiting for something that cannot be
  counted, say what is happening instead, with a
  [BusyNote](../components/loading.html#busynote).
- The count is written beside the bar: «14 av 20 punkter».
- The bar is petrol, on the grey of an empty bar.

::: details For developers

```ts
import ProgressBar from "openvue/progressbar";
```

| Prop | What it does |
| --- | --- |
| `:value` | From 0 to 100 |
| `:show-value="false"` | The number goes beside the bar, not in it |
| `aria-labelledby` | Its name, from the text above it |
| `class="h-2"` | The thin bar |

[PrimeVue: ProgressBar](https://v4.primevue.org/progressbar/).

<<< ./demos/DisplayProgress.vue

:::

## Skeleton

<Demo surface="paper">
  <DisplaySkeleton />
</Demo>

Grey shapes where something is about to appear, the first time a page loads.

**Rules**
- The shapes have the size of what is coming, so nothing moves when it
  arrives.
- Only for the first load. A page that is already showing something keeps
  it while it updates.
- A table, key figures, a field grid, a chart or text has its ready-made
  shape on [Loading states](../components/loading.html). This is for
  anything else.

::: details For developers

```ts
import Skeleton from "openvue/skeleton";
```

| Prop | What it does |
| --- | --- |
| `width`, `height` | The shape's size; a line by default |
| `border-radius` | `var(--radius-control)` for a picture or an icon |

Hide the shapes from screen readers (`aria-hidden`), and put `aria-busy` and
one visually hidden «Laster» on what holds them.
[PrimeVue: Skeleton](https://v4.primevue.org/skeleton/).

<<< ./demos/DisplaySkeleton.vue

:::

## Divider

<Demo surface="paper">
  <DisplayDivider />
</Demo>

A thin line between two parts, sometimes with a word in it.

**Rules**
- For two ways to do the same thing, with «eller» in the line.
- Between sections, space and a heading say more than a line.

::: details For developers

```ts
import Divider from "openvue/divider";
```

`align="center"` puts what is inside it in the middle of the line.
[PrimeVue: Divider](https://v4.primevue.org/divider/).

<<< ./demos/DisplayDivider.vue

:::
