---
title: Filters and search
description: The row above a list — its filters, its search and its actions — and how every search in the apps reads a term.
---

<script setup>
import FiltersToolbar from "./demos/FiltersToolbar.vue";
import FiltersChips from "./demos/FiltersChips.vue";
import FiltersActive from "./demos/FiltersActive.vue";
import FiltersMore from "./demos/FiltersMore.vue";
import FiltersRange from "./demos/FiltersRange.vue";
import FiltersCompactSearch from "./demos/FiltersCompactSearch.vue";
import FiltersSearch from "./demos/FiltersSearch.vue";
</script>

| The reader narrows the list by… | Use |
| --- | --- |
| Picking one of a few states: all, available, rented | [Filter chips](#filter-chips) |
| Picking from a long or open list: places, types | a dropdown in the [list toolbar](#list-toolbar) |
| A range, from and to | [Range](#range), behind [More filters](#more-filters) |
| Typing a term | the search in the [list toolbar](#list-toolbar); [Compact search](#compact-search) on a phone |
| Seeing and undoing what is in force | [Active filters](#active-filters) |

A page built on a [data table](./data-table.html) gets the row, the chips
and «Flere filtre» drawn for it. The parts below are for list pages that lay
out their own, and for what goes inside the table's.

## List toolbar

<Demo title="A rental fleet: status chips, a dropdown and the search">
  <FiltersToolbar />
</Demo>

The row above a list: the filters on the left, then how many there are, the
search and the page's buttons on the right.

**When to use**
- Above any list the reader filters or searches, on a computer.

**Rules**
- One row where it fits. When the filters run long they wrap; the search
  stays top right.
- The count («9 maskiner») sits just before the search, never among the
  filters.
- The search has a set width, never stretched across the row.
- «Nullstill filtre» clears the filters, not the search.
- On a phone the row stacks, search first; most pages put the search and
  chips in the phone's header instead.

::: details For developers

```ts
import { ListToolbar } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `search` (v-model) | The term; leave it undefined for no search box |
| `search-placeholder`, `search-label` | The placeholder, and the accessible name (the placeholder when left out) |
| `count` | How many, worded: «9 maskiner» |
| `align` | `end` lines the row up on its bottom edge, for filters with a caption above them (Range) |

The default slot holds the filters, `#actions` ends the row (a view toggle, a
create button). The search takes 15–28rem. Chips in the row are as tall as
the form fields beside them.

<<< ./demos/FiltersToolbar.vue

:::

## Filter chips

<Demo title="Requests waiting on the reader" surface="paper">
  <FiltersChips />
</Demo>

A row of chips, one lit at a time, each with an optional count. On a phone
the row scrolls sideways; on a computer it wraps.

**When to use**
- A small, fixed set of states the reader picks between: «Alle», «Ledig»,
  «Utleid». A long or open list is a dropdown.

**Rules**
- The first chip is «Alle», the way back.
- Show a count only when it covers the whole list, never one page of it.
- A count waiting on the reader («Venter på deg 3») turns yellow until it
  reaches zero.
- A chip with nothing in it hides, unless it is lit or it is «Alle».
- A category with its own colour («HMS», «Miljø») shows it as a dot before
  the label. The lit chip is graphite whatever its category's colour.
- Two rows of chips on one page (categories and statuses) each get a name,
  so a screen reader can tell them apart.

::: tip Do
Try it: with «Venter på deg» lit, approve the three waiting. Its count drops
to 0 but the chip stays, because it is in force. Pick «Godkjent» and the
empty chip goes.
:::

::: details For developers

```ts
import { FilterChips } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `model-value` (v-model) | The lit chip's value |
| `options` | `{ label, value, count?, attention?, color? }`; `attention` tints a count above zero while the chip is not lit; `color` draws a dot of the category's own colour before the label |
| `aria-label` | Names the row as a group («Filtrer på kategori») |
| `hide-empty` | Hide chips whose count is 0 (on by default). Turn it off where counts move with the search, or the row reflows as the reader types |

Which chips show is decided by `visibleChips()` in
`filter-chips-visibility.ts`, for chips and DataTable's filters alike. It
keeps the lit option, the first option (DataTable turns this off with
`keepFirst: false`) and any option without a count.

<<< ./demos/FiltersChips.vue

:::

## Active filters

<Demo title="Remove one, or reset them all">
  <FiltersActive />
</Demo>

The filters in force, as chips the reader can remove one by one, and
«Nullstill filtre» to clear them all. Nothing shows when no filter is set.

**Rules**
- Each chip says the filter and its value: «Lokasjon: Orkanger».
- On a phone the chips are one row that scrolls sideways.
- A filter already lit in the row above gets no second chip.

::: details For developers

```ts
import { ActiveFilterChips } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `chips` | `{ key, label }[]`; each chip comes back whole in `remove` |
| `reset-label` | The reset's text; the app's «Nullstill filtre» when left out |
| `wrap` | Wrap on a phone too, for a list with only a few filters |

Emits `remove(chip)` and `reset`. `DataTable` draws it under its row; in
DataTable, report a filter lit in the row with `inFilterRow: true`.

<<< ./demos/FiltersActive.vue

:::

## More filters

<Demo title="«Flere filtre» on a list">
  <FiltersMore />
</Demo>

Filters too wide for the row, like ranges, go behind «Flere filtre (n)». It
opens a panel on a computer and a sheet from the bottom on a phone. The
number says how many of them are set.

**Rules**
- The filters apply as the reader changes them. «Vis treff» only closes the
  panel.
- Every filter set here also shows as a chip under the row, so the reader
  sees it and can remove it.

::: details For developers

The control is DataTable's: fill its `#more-filters` slot. It is not
exported on its own.

| DataTable prop | What it does |
| --- | --- |
| `active-filters` | The page's filters as chips, `{ key, label, secondary?, inFilterRow? }`. `secondary` counts a filter into the (n) |
| `more-filters-count` | The (n), when the page counts it itself |
| `more-filters-label` | «Flere filtre», or «Filtre» when it is alone in the row |

Handle `remove-filter(key)` and `reset-filters`. Report every filter the page
owns through `active-filters`: it is also how DataTable knows a filter is set
when the list comes back empty.

<<< ./demos/FiltersMore.vue

:::

## Range

<Demo title="Two ranges, one with a mistake" surface="paper">
  <FiltersRange />
</Demo>

A from and a to under one caption: a year, a price, hours. The two fields
share the width they are given, so they fit a phone.

**Rules**
- The caption names what is ranged; each field names its end: «Fra», «Til».
- When the two ends contradict each other, say so under the fields.

::: details For developers

```ts
import { FilterRange } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `from`, `to` (v-model) | The two values, as typed strings |
| `label` | The caption |
| `from-label`, `to-label` | Each field's name and placeholder; «Fra» and «Til» when left out |
| `error` | The page's verdict on the pair, shown under it and tied to both fields |
| `inputmode`, `type` | `numeric` and `number` by default |

The component never judges or corrects the values: the page decides what an
empty end means, checks the pair and debounces before querying.

<<< ./demos/FiltersRange.vue

:::

## Compact search

<Demo title="Tap the magnifier" phone flush>
  <FiltersCompactSearch />
</Demo>

The search in a phone's header: a magnifier that opens into a full-width
field. While open it takes the row and the title steps aside.

**Rules**
- It closes when the reader leaves it, but only if it is empty: a search in
  force stays in sight.
- The button at its end clears the term and closes the field.

::: details For developers

```ts
import { CompactSearch, useCompactSearch } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `model-value` (v-model) | The term |
| `expanded` (v-model, optional) | Open or closed, when the page needs to know (to hide its title) |
| `placeholder`, `search-label` | The field's placeholder, and the magnifier's accessible name |

`MobileListHeader` uses it when `searchable` (see [Mobile](./mobile.html)).
`useCompactSearch(query)` is the same rules without the markup: `expanded`,
`hasQuery`, `expand()`, `collapse()`, `handleBlur()` and `clear()`.

<<< ./demos/FiltersCompactSearch.vue

:::

## How search matches

<Demo title="One term, four service orders" surface="paper">
  <FiltersSearch />
</Demo>

Every search in the apps reads a term as separate words. Each word must turn
up somewhere in the row, not all in the same field: «bygg orkanger» finds
Bygg & Anlegg's order in Orkanger.

**Rules**
- Commas and semicolons split words like spaces do.
- Capitals do not matter.
- At most six words count.

::: danger Don't
Write a search of your own that looks for the whole term in one field. The
reader would get fewer hits, and the marks would not match the filter.
:::

::: details For developers

```ts
import { searchWords, matchesSearch, searchHaystacks, highlightSegments } from "@aadalen/ui";
// or, without any component: from "@aadalen/ui/search"
```

| Helper | Does |
| --- | --- |
| `searchWords(term)` | The words, lower-cased, split on whitespace, commas and semicolons; at most `MAX_SEARCH_WORDS` (6), as on the server |
| `matchesSearch(values, term)` | A client-side filter: true when every word is in at least one value, and always for an empty term |
| `searchHaystacks(values)` | The values as lower-cased text, missing ones dropped |
| `highlightSegments(text, term)` | `text` cut into matching and non-matching runs, longest word first. `HighlightText` renders it |

Server-side lists match the same way in the API: keep their split in step
with `searchWords`, or a row will mark a match the server never made.

<<< ./demos/FiltersSearch.vue

:::
