---
title: Lists
description: One card per thing, in a list of like things — machines, orders, bids — with the pager, the safe image and the search highlight that go with it.
---

<script setup>
import ListsAnatomy from "./demos/ListsAnatomy.vue";
import ListsFold from "./demos/ListsFold.vue";
import ListsLeads from "./demos/ListsLeads.vue";
import ListsGroups from "./demos/ListsGroups.vue";
import ListsControl from "./demos/ListsControl.vue";
import ListsSelecting from "./demos/ListsSelecting.vue";
import ListsPlain from "./demos/ListsPlain.vue";
import ListsLoading from "./demos/ListsLoading.vue";
import ListsPager from "./demos/ListsPager.vue";
import ListsSafeImage from "./demos/ListsSafeImage.vue";
import ListsHighlight from "./demos/ListsHighlight.vue";
</script>

| The list… | Use |
| --- | --- |
| Shows things of one kind the reader opens one at a time | [List row card](#list-row-card) |
| Has a picture, a date or a kind of thing to show first | [Leads](#leads) |
| Is split by status, or has a «Vis alle» | [Groups](#groups) |
| Needs one button of the row's own, an edit pencil | [A button on the row](#a-button-on-the-row) |
| Lets the reader pick several rows, or only look | [Rows that do not open](#rows-that-do-not-open) |
| Is still loading | [Loading](#loading) |
| Is too long for one screen | [Pager](#pager) |
| Is compared column by column, or sorted | a [data table](./data-table.html), not cards |

## List row card

<Demo title="A rental fleet">
  <ListsAnatomy />
</Demo>

The one list item in every app. Left to right: a picture, the text, a few
figures, the status, and an arrow. The whole card opens the thing.

**When to use**
- A list of things the reader opens one by one: machines, service orders,
  bids, agreements.

**Rules**
- Up to three lines of text: a small reference and category, the name, one
  line of facts.
- Every card in a list has the same figures and the same status, so the
  columns line up. A missing figure shows a quiet dash.
- Keep the figures few: each one makes the card fold sooner.
- The status badge is the only place the status shows.

::: danger Don't
Put a button or a link inside the card: the card is already the button. Never
wrap it in another card, or give it a border or shadow of its own.
:::

::: details For developers

```ts
import { ListRowGroup, ListRowItem, ListRowCard, ListRowFigure } from "@aadalen/ui";
```

`ListRowGroup` is the list, `ListRowItem` each row, `ListRowCard` the card.

| ListRowCard prop | What it does |
| --- | --- |
| `to` | A RouterLink to the thing; without it, a button that emits `click` |
| `reference`, `chip`, `chip-tone` | The eyebrow: the mono reference and a small caps category |
| `title`, `meta` | The name (wraps to two lines) and the line of facts (one line) |
| `meta-beside-title` | On a wide card, short facts follow the title on its line |

Slots: `#lead` (one 48px well, see [Leads](#leads)), `#figures`
(`ListRowFigure`s in column order), `#status` (one `DetailStatusBadge`),
`#eyebrow`, `#chip`, `#title`, `#meta` (replace the text), the default slot
(more one-line notes under the meta) and `#trailing` (replaces the arrow).

| ListRowFigure prop | What it does |
| --- | --- |
| `label`, `value` | The label small over the value; no value shows a dash |
| `width` | `xs` 4.5rem (a year), `sm` 6rem, `md` 7rem (a price, default), `lg` 9rem, `xl` 10rem (a place) |
| `emphasis` | `lead` (large, at most one per card), `strong` (settled), `normal`, `quiet` (only indicative) |
| `empty` | Says the missing value in words: «Pris ikke oppgitt» |
| `mono` | For identifiers only: figures are already tabular |
| `repeats-meta` | A column the meta line already carries: shown only when every column fits, and then the meta steps aside |

<<< ./demos/ListsAnatomy.vue

:::

## How a card folds

<Demo title="One card, three containers">
  <ListsFold />
</Demo>

On a wide screen the figures and the status are columns beside the text. In
a narrow space — a phone, a side column, a dialog — they fold under it. Drag
the slider past 48rem to see the columns move.

**Rules**
- The card folds by the space it has, not the screen, so it behaves the same
  on a phone and in a narrow desktop column.
- Each figure makes the card fold sooner: one figure and a status fold
  below 40rem, two below 48rem, three below 56rem.

::: details For developers

The columns sit beside the text when 21rem is left for the lead, the text and
the arrow. Each figure registers its width, the status column is 9rem, each
column has a 1rem gap, and the card rounds the total up to a 4rem step and
asks its own container about it (container queries, no media breakpoint).
The rule lives in `list-row.ts` and the `list-row-wide`, `list-row-folded`
and `list-row-full` variants in `theme.css`.

<<< ./demos/ListsFold.vue

:::

## Leads

<Demo title="A picture, a date, an icon">
  <ListsLeads />
</Demo>

The square at the start of the card says what the row is at a glance. A
list uses the same kind on every row.

**When to use**
- A picture of the machine, when there is one. A wide picture where the
  photo is how the reader chooses: the used-machine marketplace.
- A date, for lists read by when: service visits, deliveries.
- An icon, for things without a picture: a location, a document, a person.

**Rules**
- A row without a picture gets a quiet placeholder, so the column stays.
- The icon well is petrol. Never colour it to repeat the status.

::: details For developers

```ts
import { ListRowThumb, ListRowDate, ListRowIcon } from "@aadalen/ui";
```

All three go in the card's `#lead` slot.

| Part | Props |
| --- | --- |
| `ListRowThumb` | `src` (the small thumbnail, never the full image), `shape` (`square` or `landscape` 4:3), `placeholder-icon`. Lazy, decorative (`alt=""`), and falls back through SafeImage |
| `ListRowDate` | `day`, `month` («des»). The page formats both: the kit has no locale |
| `ListRowIcon` | `icon` (a PrimeIcons class), `tone`: `accent` by default; a status tone only for an icon that itself says the state |

<<< ./demos/ListsLeads.vue

:::

## Groups

<Demo title="Service orders grouped by status">
  <ListsGroups />
</Demo>

A list with a small heading, its count and a line to the edge. Stack
groups to split one list by status or by place.

**Rules**
- Name every list: a heading, or a hidden name for screen readers.
- «Vis alle» goes at the end of the heading's line.
- In a list grouped by status, the heading names the status, so a folded
  card drops its badge.

::: details For developers

| ListRowGroup prop | What it does |
| --- | --- |
| `heading`, `count`, `heading-level` | The small caps heading (h2 by default) and its count |
| `label` | The list's accessible name when there is no heading |
| `uniform` | Every row the same height, see [A button on the row](#a-button-on-the-row) |
| `busy` | Loading, see [Loading](#loading) |

`#action` sits at the end of the hairline. Stack groups with `gap-6`. On the
cards of a list grouped by status, set `hide-status-when-folded`.

<<< ./demos/ListsGroups.vue

:::

## A button on the row

<Demo title="Contacts, one without a role or a phone">
  <ListsControl />
</Demo>

One button of the row's own, an edit pencil, sits beside the card at its
right edge, in place of the arrow.

**Rules**
- One button at most, never inside the card.
- Its spoken name says the row: «Rediger Ola Haugen», not «Rediger».
- In a register where a few rows lack a line, keep every row the same
  height.

::: details For developers

Put the button in `ListRowItem`'s `#control` slot; the card makes room for
it. A plain `<li class="min-w-0">` does the job of `ListRowItem` when there
is no control. `uniform` on the group makes each row reserve the reference
and meta lines it lacks.

<<< ./demos/ListsControl.vue

:::

## Rows that do not open

<Demo title="Press «Velg», then pick the machines to have collected">
  <ListsSelecting />
</Demo>

<Demo title="An operator's certificates: look, but not open">
  <ListsPlain />
</Demo>

Two cases where a click does not open the row: the reader is picking several
rows for one action, or may only look.

**Rules**
- To pick several, every card switches together: a click ticks it, and a
  check replaces the arrow.
- A row the reader cannot open has no arrow, no hover and no tab stop. A
  card that looks clickable and does nothing is worse than none.

::: danger Don't
Build picking with a checkbox beside each row. Picking is a mode of the whole
list, not a button of one row.
:::

::: details For developers

| ListRowCard prop | What it does |
| --- | --- |
| `selecting`, `selected` | Picking mode: always a button, a click emits `toggle`, `aria-pressed` says `selected` |
| `plain` | Not a control: a plain element, no arrow, no hover, no tab stop |

A picking card has no `aria-label` on purpose: its visible text, figures and
status included, is its name.

<<< ./demos/ListsSelecting.vue

<<< ./demos/ListsPlain.vue

:::

## Loading

<Demo title="Loading rows, then the cards">
  <ListsLoading />
</Demo>

Grey rows shaped like the cards they stand in for, so the list does not jump
when the cards arrive.

**Rules**
- Shape the loading rows like the cards: the same picture, lines, figures
  and status.
- Only for the first load: a list that is fetched again keeps its cards.
  More in [Loading states](./loading.html).

::: details For developers

```ts
import { ListRowSkeleton } from "@aadalen/ui";
```

Put it in a `ListRowGroup` with `busy` (sets `aria-busy`, and names the list
«Laster» unless `label` says otherwise).

| ListRowSkeleton prop | What it does |
| --- | --- |
| `count` | How many rows |
| `lead` | `square` (also for an icon or a date), `landscape` or `none` |
| `lines` | 3 with an eyebrow, 2 without |
| `figures`, `status` | How many figure columns, and whether there is a status: so it folds where the cards do |

<<< ./demos/ListsLoading.vue

:::

## Pager

<Demo title="Finished service orders, four a page">
  <ListsPager />
</Demo>

The one strip for paging through a list: where the reader is on the left,
the pages on the right.

**Rules**
- Say where the reader is: «Side 2 av 5 (18 totalt)».
- On a phone the strip shows one page either side of the current one, so it
  fits the narrowest screen.

::: details For developers

```ts
import { ListPager } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `page` (v-model), `total-pages` | Where the reader is, and how far it goes |
| `label` | The page context; «Side 2 av 5» from the app's labels when left out |
| `aria-label`, `previous-label`, `next-label` | The strip's and the arrows' accessible names |

`DataTable` draws it for server-paged tables; use it directly under a list
that holds every row in the page. On a touch screen every button is a full
44px.

<<< ./demos/ListsPager.vue

:::

## Safe image

<Demo title="A working link and an expired one" surface="paper">
  <ListsSafeImage />
</Demo>

A picture whose link has run out shows a quiet placeholder of the same size,
not the browser's broken-image icon.

**Rules**
- Use it for every picture whose address comes from data: machine photos,
  product pictures, anything stored elsewhere. The list's thumbnails already do.

::: details For developers

```ts
import { SafeImage } from "@aadalen/ui";
```

A drop-in for a data-bound `<img>`: `src`, `alt`, and class and style apply
to whichever renders, so the sizing carries over. A new `src` gets a new
try. `error` fires when it fails, for a page with a placeholder of its own.

<<< ./demos/ListsSafeImage.vue

:::

## Highlighting the search

<Demo title="Search «genie gs30»: two words, matched in different fields">
  <ListsHighlight />
</Demo>

Each word of the search is marked where it matched, so the reader sees why
each row is there.

**Rules**
- Mark the name, the reference and the line of facts.
- When the search matched something the row does not usually show, a serial
  number, show it, marked.

::: details For developers

```ts
import { HighlightText } from "@aadalen/ui";
```

`text` and `query`; `highlight-class` overrides the yellow mark. Put it in
the card's `#title`, `#meta` or `#eyebrow`. It splits the words the way
`matchesSearch` does (see [Filters and search](./filters.html#how-search-matches)),
so a row never marks a match the filter did not make.

<<< ./demos/ListsHighlight.vue

:::
