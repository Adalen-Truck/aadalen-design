---
title: Filters and search
description: The row above a list — its filters, its search and its actions — and the helpers that make every search in the apps read a term the same way.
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

## Which one

| The reader narrows the list by… | Use |
| --- | --- |
| A small, fixed set of states they pick between (all, available, rented) | `FilterChips` |
| An open-ended or long set of values (locations, types) | an OpenVue `Select` in the row, or a declarative `DataTable` filter |
| A range, or anything wider than a chip | `FilterRange` in `DataTable`'s `#more-filters` ("Flere filtre") |
| Typing a term | the search in `ListToolbar`; `CompactSearch` in a phone header |
| Seeing and undoing what is in force | `ActiveFilterChips` under the row |

On a page built on `DataTable`, it draws the row, the chips under it and the
"Flere filtre" panel for you: see [Data table](./data-table.html). The parts
below are for list pages that lay out their own, and for what goes into
DataTable's slots.

## List toolbar

`ListToolbar` is the row above a list: its filters on the left, the search
and the page's actions ending the row on the right. It is one row where it
fits. The filters take the width they need, but never more than leaves the
search and the count their 23rem; the search takes what is left, between
15rem and 28rem, at the row's end. A long chip row wraps inside its own
column while the search stays at the top right, and when the end of the row
cannot fit beside the filters at all, it wraps under them, still on the
right.

`count` ("4 maskiner") sits right before the search, muted: it says how much
the search and the filters are working over. `#actions` ends the row, after
the search: a view toggle, a create button. Chips in the row are as tall as
the form fields beside them (`--filter-chip-height`). `align="end"` lines the
row up on its bottom edge, for filters with a caption above the control
(`FilterRange`).

On a phone it stacks, search first. Most pages show this row on a desktop
only, because the phone's sticky header carries the search and the chips.

<Demo title="A rental fleet: status chips, a Select and the search">
  <FiltersToolbar />
</Demo>

::: details Source

<<< ./demos/FiltersToolbar.vue

:::

::: tip Do
Leave the search out of the reset. "Nullstill filtre" clears the filters; the
search is not one, and the empty state offers "Tøm søket" for it instead.
:::

::: danger Don't
Put the count in the filter row, where it reads as one more filter, or
stretch the search across the row: bounded both ways, the row reads as
finished.
:::

## Filter chips

`FilterChips` is the apps' one filter idiom: a row of mutually exclusive
chips, each optionally carrying a count. On a phone the row scrolls sideways,
bleeding to the screen edges; wider, it wraps, so no chip hides off the edge
of a desktop page behind a scrollbar nobody sees.

- `count` is optional because it is not always honest: a count taken from one
  page of a server-paginated list contradicts itself as soon as the reader
  pages. Pass it only where the figure covers the whole set.
- `attention` marks a count as something waiting on the reader (requests to
  approve): the count turns the warn tone while it is above zero and the chip
  is not selected.
- Chips that match nothing are hidden (`hide-empty`, on by default): "Utløpt
  0" on every page is noise. Turn it off where the counts move with the
  search box, or the row reflows under the reader's thumb as they type.

<Demo title="Requests waiting on the reader" surface="paper">
  <FiltersChips />
</Demo>

::: details Source

<<< ./demos/FiltersChips.vue

:::

Try it: with "Venter på deg" selected, approve the three waiting. Its count
drops to 0 but the chip stays, because it is the one in force. Select
"Godkjent" and the empty chip goes. Untick `hide-empty` and "Utløpt 0" comes
back.

::: tip Do
Prefer chips over a `Select` whenever the choices are a small, fixed set of
states. A `Select` is right for open-ended lists, or anything that would
overflow the row.
:::

### Which chips show

`visibleChips()` (`filter-chips-visibility.ts`) decides which options a
filter control renders, for `FilterChips` and `DataTable`'s declarative
filters alike, so a filter hides the same options wherever it is drawn. It
hides the options whose count is 0, except:

- **The active option.** Hiding the option in force would leave an empty
  list with no visible reason and nothing to click to undo it. A multi-select
  keeps every selected value.
- **The first option**, by convention the reset ("Alle"), and the way back.
  It reads 0 only when the whole collection is empty, and then the page's
  empty state should do the talking. `DataTable`'s filters have no "Alle" and
  turn this off (`keepFirst: false`): clearing the control is their way back.
- **An option with no count.** A count is an optional promise about the
  whole set; no number is not evidence of no matches.

## Active filters

`ActiveFilterChips` shows the filters in force as removable chips, each
carrying the filter and its value together ("Lokasjon: Orkanger"), and one
"Nullstill filtre" that clears them all. Nothing renders while `chips` is
empty. `DataTable` renders it under its filter row; a list page without
`DataTable` puts it there itself, as in the toolbar demo above.

On a desktop the chips wrap. On a phone they are one row that scrolls
sideways, so they cost a single line; `wrap` makes them wrap there too, for a
list with only a few filters, where a strip would leave the reset scrolled
off the edge.

<Demo title="Remove one, or reset them all">
  <FiltersActive />
</Demo>

::: details Source

<<< ./demos/FiltersActive.vue

:::

::: danger Don't
Give a filter the row already shows lit a second chip: the selected chip in
`FilterChips` says it already, and "Alle" is the way out. In `DataTable`,
report such a filter with `inFilterRow: true`.
:::

## More filters

The filter row holds what fits as chips and Selects. Ranges, and anything
else wider than a chip, go behind **"Flere filtre (n)"**: an outlined button
that opens a popover on a desktop, and a pill in the sticky header that opens
a bottom sheet on a phone, so the header never grows to hold range inputs.
`n` is how many of those filters are set, and turns the control accent.

The filters apply as they change, so the panel's primary button only closes
it ("Vis treff"); its reset clears them and the panel stays open to show it.

The control is `MoreFiltersControl`. It is not exported: `DataTable` draws it
for its `#more-filters` slot, and counts `n` from the `active-filters` the
page flags `secondary` (or `more-filters-count`). Open the panel below, set a
range, and watch the chip and the count follow.

<Demo title="«Flere filtre» on a DataTable list">
  <FiltersMore />
</Demo>

::: details Source

<<< ./demos/FiltersMore.vue

:::

::: tip Do
Report every filter the page owns through `active-filters`, with a chip label
that says the filter and its value ("Årsmodell: 2019–2022"). That chip is how
the reader sees and removes it, and how `DataTable` knows a filter is set when
the list comes back empty.
:::

### Range

`FilterRange` is a range — year from and to, a price min and max — as one
caption over two fields. It is built for the more-filters panel, and fluid:
the two fields split the width they are given instead of each claiming an
input's ~180px, which is what scrolled a 320px phone sideways when a page
hand-rolled the pair.

The values are strings, as typed: the page decides what an empty end means,
and debounces before querying. The caption names the group; each field names
its end ("Fra" / "Til", or `from-label` / `to-label`). `error` is the page's
verdict on the pair: it shows under the fields, marks both invalid and is tied
to them with `aria-describedby`. The component never judges or corrects the
values itself.

<Demo title="Two ranges, one the page has judged" surface="paper">
  <FiltersRange />
</Demo>

::: details Source

<<< ./demos/FiltersRange.vue

:::

## Compact search

`CompactSearch` is the phone header's search: an icon that opens into a
full-width field. While it is open it takes the row (the title steps aside,
still there for a screen reader); it closes on blur only when it is empty, so
a search in force stays in sight. The button at its end clears the term and
closes it. `MobileListHeader` uses it for its `searchable` header (see
[Mobile](./mobile.html)).

`useCompactSearch(query)` is the same rules without the markup, for a control
of a page's own: `expanded`, `hasQuery`, `expand()`, `collapse()`,
`handleBlur()` (collapses only when the query is empty) and `clear()`.

<Demo title="Tap the magnifier" phone flush>
  <FiltersCompactSearch />
</Demo>

::: details Source

<<< ./demos/FiltersCompactSearch.vue

:::

## Search helpers

Every search in the apps reads a term the same way: as **words**, each of
which must turn up in at least one of a row's fields — not all in the same
one, so "bygg orkanger" finds Bygg & Anlegg's job in Orkanger. Server-side
lists match this way in the API, client-side lists and `DataTable` with
`matchesSearch`, and `HighlightText` marks each word. They are exported from
`@aadalen/ui` and, without any component, from `@aadalen/ui/search`.

| Helper | Does |
| --- | --- |
| `searchWords(term)` | The words, lower-cased: split on whitespace, commas and semicolons; at most `MAX_SEARCH_WORDS` (6), as on the server |
| `matchesSearch(values, term)` | A client-side list's filter: true when every word is in at least one of the values, and always for an empty term |
| `searchHaystacks(values)` | The values as lower-cased text, missing ones dropped |
| `highlightSegments(text, term)` | `text` cut into runs that do and do not match a word, longer words first, so "ao-1" inside "ao-12" marks the whole longer match. `HighlightText` renders it |

<Demo title="One term, four service orders" surface="paper">
  <FiltersSearch />
</Demo>

::: details Source

<<< ./demos/FiltersSearch.vue

:::

::: danger Don't
Write a search of your own with `includes()` on the whole term. Keep a
server's split in step with `searchWords`, or a row will highlight a match the
server never made.
:::
