---
title: Lists
description: The list-row card and its parts — one card per thing, in a list of like things — with the pager, the safe image and the search highlight that go with it.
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

## Which one

| The list… | Use |
| --- | --- |
| Shows things of one kind the reader opens one at a time: machines, orders, bids, agreements | `ListRowGroup` of `ListRowItem` + `ListRowCard` |
| Has a picture, a date or a kind of thing to show first | `ListRowThumb`, `ListRowDate` or `ListRowIcon` in `#lead` |
| Has figures the reader compares down the list: a price, a date, hours | `ListRowFigure` in `#figures` |
| Has rows the reader may look at but not open | `ListRowCard` with `plain` |
| Needs one action of the row's own, an edit pencil | `ListRowItem`'s `#control` |
| Lets the reader pick several rows for one action | `ListRowCard` with `selecting` |
| Is loading | `ListRowGroup busy` + `ListRowSkeleton` |
| Is too long for one screen and held client-side | `ListPager` under it |
| Is compared column by column, sorted, or many columns wide | a [data table](./data-table.html), not cards |

## List row card

**The** list item, one per thing, everywhere in the apps. Left to right: the
`#lead` (one 48px well), the text, the `#figures` columns, the `#status`
column, and the chevron. The text is up to three lines: the eyebrow
(`reference`, the mono accent reference, and `chip`, a small caps category),
the `title` (semibold, wraps to two lines) and the `meta` (13px, one line).
The default slot adds further one-line notes under the meta.

The status is the badge in `#status`, and only that. Until 0.7.0 a coloured
rail on the card's left edge repeated it; it said nothing the badge did not.

The card is the control. Given `to`, it is a RouterLink; without one, a
button that emits `click`.

<Demo title="A rental fleet">
  <ListsAnatomy />
</Demo>

::: details Source

<<< ./demos/ListsAnatomy.vue

:::

::: tip Do
Give every card in one list the same figures and the same `#status`. A
figure with no value keeps its column (a quiet dash), so the columns line up
and the cards fold at the same width.
:::

::: danger Don't
Put a button or a link in any slot: the card is already the control. Don't
wrap it in another card, or give it padding, a border or a shadow of its own.
:::

### Figures

A `ListRowFigure` is one labelled figure: wide, a fixed-width column with the
label small over the value; folded, one "Label value" under the text.

- `width` comes from a small set so the columns line up: `xs` 4.5rem (a year,
  a count), `sm` 6rem, `md` 7rem (a price, the default), `lg` 9rem (the
  headline price), `xl` 10rem (a place).
- `emphasis`: `lead` sets the figure large on a wide card, at most one per
  card, and only for the figure the list is for (the asking price when
  shopping); `strong` for a settled figure (an offer, your bid); `normal`;
  `quiet` for one that is only indicative (an expected price).
- `mono` is for identifiers only. Figures are already tabular, so years,
  hours and quantities need no flag.
- No value: a quiet dash in the column, nothing when folded. `empty` says it
  in words instead ("Pris ikke oppgitt"), folded too.
- `repeats-meta` marks a column the meta line already carries ("2019 · 6 850
  timer · Trondheim"). It shows only when every column fits, and then the meta
  line steps aside; it never folds.

### Text props

- `meta-beside-title`: when the meta is short facts that read as part of the
  name (a machine's location and contact), on a wide card it follows the
  title on its line, and drops under it only when it does not fit.
- `#eyebrow` replaces the reference text (the chip stays), for a highlighted
  serial; `#chip` puts a component of its own in the chip's place, for a badge
  that is more than words.

## How a card folds

Wide, the figures and the status are fixed-width columns beside the text, so
they line up down the list. Narrow — a phone, a side column, a dialog — they
fold under the text: the status first, then each figure as "Label value".

One container-query rule decides, the same for every card: the columns sit
beside the text when **21rem** is left for the lead, the text and the
chevron. The card measures nothing. Each figure registers its width, the
status column is 9rem, each column has a 1rem gap, and the card rounds the
total up to a 4rem step and asks its own container about that step
(`list-row.ts`, and the `list-row-wide`, `list-row-folded` and
`list-row-full` variants in `theme.css`). So one figure and a status fold
below 40rem, two figures and a status below 48rem — on a phone, in a narrow
desktop column and at 1280px alike. There is no media breakpoint.

Below, the same card in containers of different widths. Drag the slider past
48rem to watch the columns move beside the text.

<Demo title="One card, three containers">
  <ListsFold />
</Demo>

::: details Source

<<< ./demos/ListsFold.vue

:::

::: tip Do
Keep the figures few. Each one widens the card's fold width by its column and
a gap; three figures and a status need 56rem before they sit beside the text.
:::

## Leads

`#lead` takes one 48px well, the same kind on every row of a list.

- `ListRowThumb` is the record's small thumbnail, never the full image, lazy
  and decoded off the main thread. With none, or one that fails, a quiet
  placeholder keeps the column aligned; `placeholder-icon` picks its icon.
  It is decorative (`alt=""`): the title names the thing. `shape="landscape"`
  (4:3) is for lists where the picture is how the thing is chosen, the
  marketplace.
- `ListRowDate` is the day large and the month under it, for lists read by
  when: service visits, partner orders. The page formats both; the kit has no
  locale.
- `ListRowIcon` is an icon in a tinted well, for things without a picture: a
  location, a document, a person without a photo.

<Demo title="A picture, a date, an icon">
  <ListsLeads />
</Demo>

::: details Source

<<< ./demos/ListsLeads.vue

:::

::: danger Don't
Give `ListRowIcon` a status tone to repeat the badge. Its default `accent`
says a kind of thing; a status tone is only for an icon that itself says the
state (a failed sync). Two signals for one state is noise.
:::

## Groups

`ListRowGroup` is the list itself: a `ul` whose one column has a zero
minimum, so a long title ellipsizes instead of widening the page. With
`heading` it gets a small caps label, its `count` and a hairline to the edge;
`#action` sits at the end of the hairline ("Vis alle"). Without a heading,
give it a `label`: it names the list for a screen reader. Stack groups with
`gap-6`, or the page's own section spacing.

<Demo title="Service orders grouped by status">
  <ListsGroups />
</Demo>

::: details Source

<<< ./demos/ListsGroups.vue

:::

::: tip Do
Set `hide-status-when-folded` on the cards of a list grouped by status: the
heading already names it, and folded, the badge would repeat it right under
the title. Wide, the status column stays, so the columns still line up.
:::

### A control beside the card

`ListRowItem` is the group's `li`. A plain `<li class="min-w-0">` does the
same; this one exists for `#control`: one control of the row's own at its
right edge, an edit pencil on a contact or a checkbox on a checklist row. It
sits **beside** the card, never inside it — a button in a link is invalid and
unreachable by keyboard — and the card makes room for it in place of its
chevron.

`uniform` on the group keeps every row the same height: a row reserves the
reference and meta lines it lacks. It is for registers where most rows have
both and a few do not, which otherwise read as a ragged list.

<Demo title="Contacts, one without a role or a phone">
  <ListsControl />
</Demo>

::: details Source

<<< ./demos/ListsControl.vue

:::

::: tip Do
Give the control an `aria-label` that names the row: "Rediger Ola Haugen",
not "Rediger".
:::

## Selecting several

With `selecting`, the card is always a button: a click emits `toggle`
instead of opening it, `aria-pressed` says whether it is `selected`, and a
check replaces the chevron. It has no `aria-label` on purpose: its visible
text is its name, so a screen reader hears the figures and the status too.

<Demo title="Press «Velg», then pick the machines to have collected">
  <ListsSelecting />
</Demo>

::: details Source

<<< ./demos/ListsSelecting.vue

:::

::: danger Don't
Build selection with a checkbox in `#control`. Selecting several rows is not a
row's own control: it is `selecting` on every card.
:::

## Rows that do not open

`plain` makes a row the reader may look at but not act on — a register they
cannot edit — a plain element: no chevron, no hover and no tab stop. An
affordance that does nothing is worse than none.

<Demo title="An operator's certificates">
  <ListsPlain />
</Demo>

::: details Source

<<< ./demos/ListsPlain.vue

:::

## Loading

`busy` on the group marks the list as loading (`aria-busy`, and named
"Laster" unless `label` says otherwise). Fill it with `ListRowSkeleton`,
shaped like the cards it stands in for: the same surface, frame and line
boxes, so the list does not jump when the cards arrive, and given the same
columns it folds at the same width. Match the card: `lead` (`square` — also
for an icon or a date —, `landscape` or `none`), `lines` (3 with an eyebrow,
2 without), `figures` (how many figure columns) and `status`.

<Demo title="Loading rows, then the cards">
  <ListsLoading />
</Demo>

::: details Source

<<< ./demos/ListsLoading.vue

:::

## Pager

`ListPager` is the app's one pagination strip: the page context on the left,
previous, the numbered pages and next on the right. `DataTable` uses it for
server-paginated tables, and list pages that hold every row client-side use
it directly, because their filter chips carry whole-set counts.

`label` is the page context the page words ("Side 2 av 5 (18 totalt)");
without it, and for the previous and next buttons' accessible names, the
strip uses the app's `UI_LABELS`. On a touch screen every button is a full
44px, and a phone shows one page either side of the current one instead of
two, so the row still fits at 320px.

<Demo title="Finished service orders, four a page">
  <ListsPager />
</Demo>

::: details Source

<<< ./demos/ListsPager.vue

:::

## Safe image

`SafeImage` is the drop-in for a data-bound `<img>`. Remote links (S3
presigned, Dataverse) expire, and a bare `<img>` then shows the browser's
broken-image glyph; this shows a quiet placeholder instead. Its attributes
(class, style) apply to whichever renders, so the sizing carries over. A new
`src` gets a new attempt. `error` fires when the image fails, for a page that
shows a placeholder of its own.

<Demo title="A working link and an expired one" surface="paper">
  <ListsSafeImage />
</Demo>

::: details Source

<<< ./demos/ListsSafeImage.vue

:::

::: tip Do
Use it for every image whose address comes from data. `ListRowThumb` already
does.
:::

## Highlighting the search

`HighlightText` marks each word of the search `query` in `text`, as the
search matched it: the words are the same ones `matchesSearch` reads (see
[Filters and search](./filters.html#search-helpers)), so a row never
highlights a match the filter did not make. Put it in the card's `#title`,
`#meta` or `#eyebrow` slots.

<Demo title="Search «genie gs30»: two words, matched in different fields">
  <ListsHighlight />
</Demo>

::: details Source

<<< ./demos/ListsHighlight.vue

:::

::: tip Do
Show a field the row does not normally show — a serial number — once the
search matched it, highlighted: it tells the reader why the row is there.
:::
