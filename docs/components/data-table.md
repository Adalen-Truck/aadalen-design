---
title: Data table
description: DataTable, the list shell around a table or a card list, with its columns, filters, paging and the states around the rows; and SelectionActionBar for acting on several at once.
---

<script setup>
import TableMachines from "./demos/TableMachines.vue";
import TableServiceOrders from "./demos/TableServiceOrders.vue";
import TableStates from "./demos/TableStates.vue";
import TableCards from "./demos/TableCards.vue";
import TableSelection from "./demos/TableSelection.vue";
import TablePaged from "./demos/TablePaged.vue";
</script>

## Which one

| The page shows… | Use |
| --- | --- |
| A register to scan and compare down columns: invoices, the rental fleet, users | `DataTable` with `columns` |
| A list of things each read on their own (orders, trade-ins, agreements), on any screen | `DataTable` with a `#card` slot of `ListRowCard`s, see [Lists](./lists.html) |
| Several rows to act on together: a batch charge, a service order for many machines | `ListRowCard`'s `selecting` plus `SelectionActionBar` |
| A handful of facts about one record | not a table: `DetailFacts`, see [Detail pages](./detail.html) |

## DataTable

`DataTable` is the list shell: the search, the filters, the table or the card
list, the pager, and the loading, error and empty states around them. The
rows come from `rows` (or a live query, `use-live-query`); the columns are
TanStack Table column definitions. The page keeps its title in `PageLayout`;
on a phone, `title` puts it in the table's sticky header instead.

<Demo title="The rental fleet: search, two filters, a click per row">
  <TableMachines />
</Demo>

::: details Source

<<< ./demos/TableMachines.vue

:::

### Columns

Build the columns with `createDataTableColumnHelper<Row>()`, the TanStack
helper bound to the kit's feature set (`dataTableFeatures`). Its
`accessor("field", …)` reads a field; `display({ id, … })` is a column that
only renders. A `cell` is a render function, so a cell can be any component:
`h(DetailStatusBadge, …)` for a status. A column without a `cell` prints its
value, with a boolean as the app's "Ja"/"Nei", never `true`/`false`. An
`accessor` column is typed by its field, so the array needs
`as DataTableColumnDef<Row>[]` to pass as `columns`, as the apps do.

Set identifiers (order, invoice and serial numbers) in the mono face, and
dates, times, prices and quantities in `tabular-nums`, never mono. Keep both
on one line (`whitespace-nowrap`): they are read down a column.

`dataTableFeatures` registers none of TanStack's optional features. Search,
filters and paging are DataTable's own, done outside the table; there is no
column sorting and no column hiding. Hand the rows over in the order they
should read.

### Search

Search is on unless `hide-search`: word by word, over `search-keys` (or every
field), the same matching as every search in the app. Hide it for a short
list that a glance reads faster. `count-label` ("7 maskiner") goes before the
search box. A server-paginated table only holds one page, so a local search
would hide matches on the other pages: there the box shows only with
`server-search` or a bound `search` that the page sends to its query, and
otherwise it is not rendered at all.

### Filters

Three tiers, so the filter row never has to hold more than fits:

1. **Declarative**, `filters` + `v-model:filter-values`: a Select per filter
   on the desktop, a pill that opens a picker sheet on a phone. Closed, the
   control names its filter ("Status: Ledig"). `""`, `null` and `undefined`
   all mean "not set".
2. **Page-drawn**, `#filters`: chip-like controls (`FilterChips`, a segmented
   control) in the desktop row, and pinned in the phone's header.
3. **Secondary**, `#more-filters`: ranges and anything wider than a chip,
   behind "Flere filtre (n)".

Every filter in force shows as a removable chip under the row, followed by
"Nullstill filtre". DataTable draws the filters and reports their values: the
page applies them to the rows, as the demo does. The search is not a filter,
and the reset leaves it alone. [Filters and search](./filters.html) has the
whole story.

::: tip Do
Give an option a `count` only when it is counted over the whole set. A count
of the loaded page is a wrong answer, and a wrong number beside a filter is
worse than none.
:::

::: danger Don't
Put inputs in `#filters`: it is one row of chips. A range goes in
`#more-filters`, which gets a pill and a sheet on a phone.
:::

### Grouped rows

`row-group-label` returns a label per row, and a caption row is drawn wherever
the label changes: a day, a week, a status. The rows must already be sorted so
that equal labels sit together. Only the desktop table groups; a card list is
unaffected.

<Demo title="Service orders by day">
  <TableServiceOrders />
</Demo>

::: details Source

<<< ./demos/TableServiceOrders.vue

:::

In a dense table like this one, the status badge takes `mark="dot"` and
`size="sm"`. `status-accessor` is the other way to lead a row with its state:
it returns a tone per row and draws a coloured marker as the first column
(`#status-cell` for a richer one).

## States

Loading, failed, empty and "nothing matches" are DataTable's, not the page's.
Pick one to see it.

<Demo title="Every state of one list">
  <TableStates />
</Demo>

::: details Source

<<< ./demos/TableStates.vue

:::

- **Loading** (`is-loading` with no rows yet): skeleton rows in the table's
  own shape, or rows shaped like the cards in card mode (`#card-skeleton` for
  the page's own card).
- **Failed** (`is-error`): a framed error state with `error-message`. Pass the
  thrown error as `error`: a 403 gets `forbidden-message` instead, and no
  status code is ever printed. The retry button (`retry-label`) shows only
  when the page listens to `@retry`.
- **Empty**, with nothing narrowing the list: the full empty state in the
  list's place. `empty-message` is its title, a phrase ("Ingen leieavtaler
  ennå"), `empty-description` the one sentence of help, `empty-icon` the
  icon, `#empty-action` the one action.
- **Nothing matches** a search or a filter: the quiet line
  (`no-results-message`) and the way out, "Nullstill filtre" while a filter
  is set, otherwise the app's "clear search".

A list that has never had anything in it (loaded, empty, never searched or
filtered) drops its own controls, the search, the filters and the view toggle,
because they have nothing to act on; its create action becomes the empty
state's one action.

::: tip Do
Report every filter the page owns through `active-filters`. DataTable knows a
list is narrowed only from what it is told; a filter it does not know about
cannot make the empty state the quiet one.
:::

::: danger Don't
Write the instructions into `empty-message`. It is the title; the help is
`empty-description`.
:::

## Cards

Give DataTable a `#card` slot and it can show each row as a `ListRowCard`: a
view toggle appears beside the search, `default-view` picks the first, and
`card-only` drops the table. On a phone a table with a `#card` slot shows
the cards on its own (`table-on-mobile` keeps the table). One column of
full-width cards 8px apart is the app's list; `card-columns` above 1 is a
tile grid, which the flat layout is retiring.

<Demo title="The same fleet as cards">
  <TableCards />
</Demo>

::: details Source

<<< ./demos/TableCards.vue

:::

## Paging

A table the server pages takes `page`, `total-pages` and `total`, and shows
the pager under the rows once there is more than one page. Say where the
reader is in `page-label` ("Side 2 av 5"), in the app's language.

<Demo title="Invoices, paged and searched by the server">
  <TablePaged />
</Demo>

::: details Source

<<< ./demos/TablePaged.vue

:::

## SelectionActionBar

The bar for select-then-act flows: a batch charge, confirming a delivery, a
bid on several machines. It slides up from the bottom edge while `visible`:
`#info` on the left (the count, a way to clear), the default slot on the
right (the primary action). The count is a live region, so a screen reader
hears it change. On a phone it parks above the page's footer, the tab dock or
the page's own action bar, and steps aside while the keyboard is open.

Selecting is the card's job: `ListRowCard` with `selecting` toggles instead of
opening, and shows a check where its chevron was.

<Demo title="Order service for several machines">
  <TableSelection />
</Demo>

::: details Source

<<< ./demos/TableSelection.vue

:::

::: tip Do
Give the scrolling content `pb-24 mobile:pb-32` while the bar is up, so the
last rows scroll clear of it. Match `max-width-class` to the page's content
width.
:::

::: danger Don't
Put a checkbox inside a card to select it. The card is the control; selecting
is its `selecting` mode, not a control of its own.
:::
