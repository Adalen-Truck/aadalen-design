---
title: Tables
description: The list shell around a table or a list of cards — search, filters, paging and the states around the rows — and the bar for acting on several rows at once.
---

<script setup>
import TableMachines from "./demos/TableMachines.vue";
import TableServiceOrders from "./demos/TableServiceOrders.vue";
import TableStates from "./demos/TableStates.vue";
import TableCards from "./demos/TableCards.vue";
import TableSelection from "./demos/TableSelection.vue";
import TablePaged from "./demos/TablePaged.vue";
</script>

| The page shows… | Use |
| --- | --- |
| A register to scan and compare down columns: invoices, the rental fleet | [DataTable](#datatable) |
| Things each read on their own: orders, agreements, on any screen | DataTable [as cards](#cards-on-a-phone), see also [Lists](./lists.html) |
| A long list the server hands over a page at a time | DataTable [with paging](#paging) |
| Several rows to act on together | [SelectionActionBar](#selectionactionbar) |
| A handful of facts about one record | not a table: see [Record pages](./detail.html) |

## DataTable

<Demo title="The rental fleet: search, two filters, a click per row">
  <TableMachines />
</Demo>

A list with its search box, its filters and the rows. Click a row to open
it.

**When to use**
- A register the reader scans and compares down columns: the rental fleet,
  invoices, users.

**Rules**
- Order numbers, serial numbers and other identifiers in the code face;
  dates, prices and quantities in even-width figures. Keep both on one line.
- A status is the [status badge](./detail.html#detailstatusbadge), in its
  small size.
- The rows arrive in the order they should be read: there is no sorting by
  column.
- Keep the search, except on a short list a glance reads faster.
- A filter shows a count beside each option only when it counts the whole
  list, never just the page shown.

::: danger Don't
Put a range or a text field in the filter row. Those go behind «Flere
filtre». [Filters and search](./filters.html) has the whole story.
:::

Rows can also sit under a caption, here a day:

<Demo title="Service orders by day">
  <TableServiceOrders />
</Demo>

::: details For developers

```ts
import { DataTable, createDataTableColumnHelper, type DataTableColumnDef } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `rows` (or `use-live-query`) | The rows, in reading order |
| `columns` | TanStack column definitions, built with `createDataTableColumnHelper<Row>()` |
| `on-row-click` | Opens a row: a click anywhere on it, or its open button (the last cell) from the keyboard. The row stays a table row, so a screen reader reads its cells under their headings |
| `row-to` | Where a row leads, for a row that opens a page: the open control is then a real link (ctrl-, cmd- and middle-click open a new tab) and a click elsewhere on the row navigates there. A click on the row's own links, buttons, checkboxes or fields is theirs, never the row's, and a click that ends a text selection opens nothing. To give a control the whole cell (a selection checkbox, so a click beside it doesn't open the row), wrap it in an element with `data-row-control` that fills the cell |
| `row-label` | What a row is called, for its open button's name («Åpne Ola Nordmann»); the first column's text when omitted |
| `search-keys`, `search-placeholder`, `hide-search` | The search: word by word over those fields (all fields when omitted) |
| `count-label` | «7 maskiner», before the search box |
| `filters`, `v-model:filter-values` | Declarative filters: a Select on a computer, a pill and a picker sheet on a phone |
| `active-filters`, `@remove-filter`, `@reset-filters` | Chips for the filters the page draws itself |
| `row-group-label` | A caption row wherever the label changes (desktop table only) |
| `status-accessor` | A coloured status mark as the first column. Return `{ tone, label }` so the mark has words for a screen reader and a tooltip; a bare tone is for the eye only, and the row must then say its status elsewhere |
| `title` | The title in the phone's sticky header; on a computer it stays in `PageLayout` |

Slots: `#filters` (one row of chip-like controls), `#more-filters` (behind
«Flere filtre»), `#card`, `#empty-action`, `#card-skeleton`.

- `accessor("field", …)` reads a field, `display({ id, … })` only renders. A
  `cell` is a render function: `h(DetailStatusBadge, …)`. Without one the
  value prints, a boolean as «Ja»/«Nei».
- Cast the array `as DataTableColumnDef<Row>[]`: an accessor column is typed
  by its field.
- DataTable draws the filters and reports their values; the page applies
  them to `rows`. `""`, `null` and `undefined` all mean "not set".
- No column sorting or hiding: `dataTableFeatures` registers none of
  TanStack's optional features.
- `row-group-label` needs the rows already sorted so equal labels sit
  together. In a dense table the badge takes `mark="dot"` and `size="sm"`.

<<< ./demos/TableMachines.vue

<<< ./demos/TableServiceOrders.vue

:::

## States

<Demo title="Every state of one list">
  <TableStates />
</Demo>

Loading, failed, empty and "nothing matches" belong to the table, not the
page. Pick one above to see it.

**Rules**
- Loading shows grey placeholder rows in the list's own shape, only until
  the first rows arrive (see [Loading states](./loading.html)).
- Failed says so in a sentence, with «Prøv igjen». A missing permission gets
  its own sentence. Never show an error code.
- Empty names the state in its title («Ingen leieavtaler ennå»), then one
  sentence of help and at most one button.
- "Nothing matches" is a quiet line with the way out: clear the filters or
  the search.
- A list that has never had anything in it hides its search and filters;
  its create button moves into the empty state.

::: danger Don't
Write the instructions into the title. The title names the state; the
sentence under it helps.
:::

::: details For developers

| Prop | What it does |
| --- | --- |
| `is-loading` | Skeleton rows while there are no rows yet |
| `is-error`, `error`, `error-message` | The failed state. Pass the thrown error as `error`: a 403 shows `forbidden-message` |
| `retry-label`, `@retry` | The retry button, shown only when the page listens to `@retry` |
| `empty-message`, `empty-description`, `empty-icon` | The empty state's title, sentence and icon; `#empty-action` its one button |
| `no-results-message` | The quiet line while a search or filter matches nothing |

DataTable knows the list is narrowed only from its own filters,
`active-filters` and `more-filters-count`. Report every filter the page owns
through `active-filters`, or "nothing matches" shows as a full empty state.

<<< ./demos/TableStates.vue

:::

## Cards on a phone

<Demo title="The same fleet as cards">
  <TableCards />
</Demo>

The same rows as a list of cards, one per row. On a computer a toggle beside
the search switches between the table and the cards.

**When to use**
- Things each read on their own: orders, agreements, trade-ins.
- Any table that must also work on a phone.

**Rules**
- On a phone a table that has cards shows the cards by itself.
- One column of full-width cards, 8px apart: never a grid of tiles.
- Each card is a list row card, see [Lists](./lists.html).

::: details For developers

| Prop | What it does |
| --- | --- |
| `#card="{ row }"` | The card for one row, a `ListRowCard` |
| `default-view` | `table` or `card`, the view shown first |
| `card-only` | No table and no toggle |
| `table-on-mobile` | Keep the table on a phone |

`card-columns` above 1 is a tile grid, which the flat layout is retiring.

<<< ./demos/TableCards.vue

:::

## Paging

<Demo title="Invoices, paged and searched by the server">
  <TablePaged />
</Demo>

A long list the server hands over a page at a time. The pager appears under
the rows once there is more than one page.

**Rules**
- Say where the reader is: «Side 2 av 5».
- The search runs over the whole list on the server, then the result is
  paged. Searching only the page on screen would hide matches.

::: details For developers

| Prop | What it does |
| --- | --- |
| `v-model:page`, `total-pages`, `total` | The page shown, and how many there are |
| `page-label` | «Side 2 av 5», in the app's language |
| `server-search`, `v-model:search` | The box searches through the page's query |

A paged table shows the search box only with `server-search` or a bound
`search`; otherwise the box is not rendered at all.

<<< ./demos/TablePaged.vue

:::

## SelectionActionBar

<Demo title="Order service for several machines">
  <TableSelection />
</Demo>

A bar that slides up from the bottom while the reader picks rows to act on
together: how many are chosen, then the one action.

**When to use**
- One action on many: service for several machines, a batch charge, a bid on
  several machines.

**Rules**
- The card is the control: while selecting, a tap selects instead of
  opening, and a check replaces the arrow.
- The count comes first, with «Fjern valg».
- Then one primary button, with the count in its label.
- On a phone the bar sits above the tab bar or the page's own action bar,
  and steps aside while the keyboard is open.

::: danger Don't
Put a checkbox inside a card to select it.
:::

::: details For developers

```ts
import { SelectionActionBar } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `visible` | Shows the bar |
| `max-width-class` | Match the page's content width (`max-w-6xl` by default) |

`#info` is the left side; the default slot the action. Selecting is
`ListRowCard`'s `selecting` and `selected`, with `@toggle`. The count is a
live region. While the bar is up, give the scrolling content
`pb-24 mobile:pb-32` so the last rows scroll clear of it.

<<< ./demos/TableSelection.vue

:::
