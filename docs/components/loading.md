---
title: Loading states
description: What a screen shows while its data is on the way — grey placeholders shaped like what is coming, or a small spinner with a line of text — and when to use which.
---

<script setup>
import LoadingTable from "./demos/LoadingTable.vue";
import LoadingOpenVueTable from "./demos/LoadingOpenVueTable.vue";
import LoadingFigures from "./demos/LoadingFigures.vue";
import LoadingFieldGrid from "./demos/LoadingFieldGrid.vue";
import LoadingChart from "./demos/LoadingChart.vue";
import LoadingFeed from "./demos/LoadingFeed.vue";
import LoadingBusyNote from "./demos/LoadingBusyNote.vue";
</script>

| While… | Show |
| --- | --- |
| A page, a table or a dialog loads for the first time | grey placeholders in its shape: [a table](#tableskeleton), [key figures](#key-figures), [a field grid](#fieldgridskeleton), [a chart](#chartskeleton), [lines of text](#textskeleton), [list rows](./lists.html#loading) |
| Something runs in the background and the page stays usable: a check, an upload | a [busy note](#busynote) |
| A button's own action runs: «Lagre», «Send» | the button spins, see [Forms](./forms.html) |
| The app itself starts | the [app loader](./feedback.html#app-loader) |

**Rules for every loading state**
- Placeholders only for the first load. When the data is already on the
  screen and is fetched again (a filter changed, a save came back), keep it
  there: never swap it back to grey bars.
- Shape the placeholders like what is coming: the same rows, columns,
  heights and figures, so nothing moves when the data arrives.
- Loading is not empty, and not failed. An empty list gets its
  [empty state](./feedback.html#empty-state); a failed load says so, with
  «Prøv igjen», in the empty state or a [callout](./feedback.html#callout).
- A screen reader hears «Laster» once for each loading area, never once per
  grey bar.
- For a reader who asked for less motion, the grey bars stand still and the
  spinner does not turn.

::: danger Don't
Put a spinner over a table that already shows its rows. Leave the rows, and
show a busy note beside the table if the wait is worth saying.
:::

## TableSkeleton

<Demo title="An agreements table loading, at the kit's density and at a compact one">
  <LoadingTable />
</Demo>

Grey bars in a table's rows and columns, in the table's place, until the
rows arrive. The kit's own table shows it by itself.

**When to use**
- A table of the app's own, drawn by the page, before its first rows.

**Rules**
- As many columns as the table, and as wide.
- Enough rows to fill what the table will show on the screen.
- The compact kind for a dense register, the normal kind otherwise.

::: details For developers

```ts
import { TableSkeleton } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `columns` | A count, or each column's width (`["9rem", "22%", …]`); default 4 |
| `rows` | How many body rows; default 5 |
| `header` | The header row; default on |
| `density` | `comfortable` (DataTable's cells, default) or `compact` (OpenVue's `size="small"` DataTable, read from its own padding tokens, so an app preset that tightens them applies here too) |
| `status` | DataTable's narrow status mark before the first column |
| `framed` | The card frame; default on, off inside a frame of the page's own |
| `label` | The status label instead of `UI_LABELS.loading` |

It is announced once: `aria-busy` on its root, one visually hidden label;
the table itself is `aria-hidden`.

`DataTable` (the kit's) draws it for its table view while `is-loading` and
it has no rows yet; nothing to do there.

<<< ./demos/LoadingTable.vue

:::

## Skeleton rows in an OpenVue table

<Demo title="The rental fleet in an OpenVue DataTable: the header stays, the cells wait">
  <LoadingOpenVueTable />
</Demo>

For a table drawn with OpenVue's DataTable (a spreadsheet with its own
header and filter row), the table stays on the screen during the first load
and each cell shows a grey line. The header, the filters, the column widths
and the row height are the table's own, so nothing moves when the rows
arrive.

**When to use**
- Any OpenVue DataTable's first load: a register, a board, a report.

**Rules**
- A line in every cell, at the end of the cell in a number column.
- No spinner over the table as well.

::: details For developers

```ts
import { SkeletonRegion, SkeletonLine, skeletonRows, isSkeletonRow } from "@aadalen/ui";
```

Why this and not a TableSkeleton in the table's place: a table drawn beside
OpenVue's cannot know its filter row, its column widths or an app preset's
cell padding, so the page would shift when the rows arrive. Inside the table
it costs three changes:

1. **The rows**: `:value="isLoading ? skeletonRows(12) : rows"`. Each
   placeholder row has a unique `id` (pass the key as the second argument
   when `data-key` is another field).
2. **The cells**: first in the body slot,
   `<SkeletonLine v-if="isSkeletonRow(data)" />`. It is exactly one line of
   the cell's text tall, at whatever size the table's text is.
   `align="end"` for a right-aligned column.
3. **The announcement**: wrap the table in `<SkeletonRegion :busy="isLoading">`
   (`aria-busy` and one visually hidden «Laster»).

Then drop the table's `:loading` (OpenVue's spinner mask), and guard what
reads a row: `@row-click="e => isSkeletonRow(e.data) || open(e.data.id)"`,
and a `row-class` function. The `#empty` slot needs no change: with
placeholder rows the table is not empty.

The header, the filter row and the row height never move. Column widths
hold where the table sets them (a column's `style="width: …"`, or a
scrollable table with fixed widths); a column sized to its content is
spread again when the real text arrives.

| Part | What it does |
| --- | --- |
| `skeletonRows(count, key = "id")` | `count` placeholder rows, each with a unique string under `key` |
| `isSkeletonRow(row)` | Whether a row is one of them |
| `SkeletonLine` `width` | The bar's width, a CSS length or percentage; default `70%` |
| `SkeletonLine` `align` | `start` (default) or `end` |
| `SkeletonRegion` `busy` | `aria-busy` and the status label while true; default true. The `div` stays when it turns false |
| `SkeletonRegion` `label` | The status label instead of `UI_LABELS.loading` |

<<< ./demos/LoadingOpenVueTable.vue

:::

## Key figures

<Demo title="The kit's key figures, and an app's own tiles">
  <LoadingFigures />
</Demo>

The labels and icons of the key figures stay; a grey bar stands in for each
figure until it arrives.

**When to use**
- A row of key figures at the top of a page or a dashboard.

**Rules**
- Keep the labels: they are known before the numbers are.
- Once the figures are there, a new fetch updates them in place.

::: details For developers

The kit's key figures take one prop:

```vue
<DetailGlance :loading="isLoading" variant="cards"> … </DetailGlance>
```

Each `DetailGlanceItem` keeps its label, icon and tone, and draws a bar for
its value (and for its `#sub` line, when it has one). The figures are
announced once; `loading-label` replaces «Laster».

An app's own tile puts a `SkeletonLine` where its figure goes, inside the
element that sets the figure's text size, so the bar is the figure's height.
Wrap the row of tiles in one `SkeletonRegion`, so it is announced once and not
once per tile.

<<< ./demos/LoadingFigures.vue

:::

## FieldGridSkeleton

<Demo
  surface="paper"
  title="A machine's facts, then a form's fields"
>
  <LoadingFieldGrid />
</Demo>

Labels over values, in columns, while a dialog's or a panel's record loads.

**When to use**
- A dialog that opens at once and fetches its record.
- A form whose values are fetched before it can be filled.

**Rules**
- The same number of fields and columns as the real body.
- Facts for values to read, fields for a form.

::: details For developers

```ts
import { FieldGridSkeleton } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `fields` | How many label and value pairs; default 6 |
| `columns` | 1–4 side by side; one on a phone (≤760px); default 2 |
| `variant` | `facts` (DetailFact's sizes, default) or `inputs` (FormField's label over a field of `--control-height`) |
| `label` | The status label instead of `UI_LABELS.loading` |

<<< ./demos/LoadingFieldGrid.vue

:::

## ChartSkeleton

<Demo
  surface="paper"
  title="A chart with its title and legend"
>
  <LoadingChart />
</Demo>

A grey block of the chart's height, with its title line and legend keys.

**Rules**
- The chart's own height, so the page does not move when it draws.
- A title line and a legend only if the chart has them.

::: details For developers

```ts
import { ChartSkeleton } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `height` | The plot's height, as the chart is given it; default `16rem` |
| `title` | A title line above |
| `legend`, `legend-items` | A row of legend keys under it, and how many (default 3) |
| `label` | The status label instead of `UI_LABELS.loading` |

<<< ./demos/LoadingChart.vue

:::

## TextSkeleton

<Demo
  surface="paper"
  title="An activity feed, then a note"
>
  <LoadingFeed />
</Demo>

Lines of varying width, the last one short, as text is: a note, a
description, or a feed of entries with a picture before each.

**When to use**
- An activity log, comments, a history.
- A block of text fetched on its own.

**Rules**
- As many lines as the text usually has.
- A round picture for a person, a square for a kind of event.

::: details For developers

```ts
import { TextSkeleton } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `lines` | Lines per item; default 3 |
| `items` | Entries in a feed; default 1 |
| `lead` | `none` (default), `avatar` (a circle) or `icon` (a rounded square) |
| `label` | The status label instead of `UI_LABELS.loading` |

The lines are one line of the surrounding text tall: put the text size the
real text will have on it, or on its parent.

<<< ./demos/LoadingFeed.vue

:::

## BusyNote

<Demo title="An upload, read out as it goes">
  <LoadingBusyNote />
</Demo>

A small spinner and a short line of text for work that runs while the
reader carries on: «Sjekker …», «Oppdaterer …», «Laster opp 2 av 5 …».

**When to use**
- A check that runs as the reader types or picks.
- An upload or a refresh of data that is already on the screen.

**Rules**
- Say what is happening, in a few words ending in «…».
- Count when the work has steps: «2 av 5».
- Next to what it is about, never over it.
- Not for a button's own action: the button spins.

::: details For developers

```ts
import { BusyNote } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `busy` | Shows the spinner and the text; default true |
| `label` | The text; the default slot replaces it. Falls back to `UI_LABELS.loading` |

It is a polite live region (`role="status"`, `aria-live="polite"`): a screen
reader reads the text when it appears and when it changes. Keep it mounted
and switch `busy`, rather than `v-if`: a live region that exists before its
text is read reliably. The spinner turns only under
`prefers-reduced-motion: no-preference`.

<<< ./demos/LoadingBusyNote.vue

:::

## SkeletonRegion

One «Laster» for placeholders the page puts together itself: the OpenVue
table above, or a row of an app's own tiles. Inside it, the kit's
placeholders stay quiet.

::: details For developers

```vue
<SkeletonRegion :busy="isLoading">
  … SkeletonLine, TableSkeleton, TextSkeleton …
</SkeletonRegion>
```

Every placeholder part of the kit is its own region (`aria-busy`, one
visually hidden label) unless it sits inside a busy `SkeletonRegion`, or
inside another of them. `SkeletonLine` never announces itself: it belongs
inside one of those.

:::
