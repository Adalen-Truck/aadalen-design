---
title: A list page
description: One whole screen, put together from the kit the way the portal puts it together — the page shell, the toolbar, the rows, the pager and the empty state, on a desktop and on a phone.
---

<script setup>
import PatternServiceList from "./demos/PatternServiceList.vue";
import PatternServiceListPhone from "./demos/PatternServiceListPhone.vue";
</script>

A list page is where a reader finds one thing among many like things: their
service jobs, their machines, their orders. Every list page in the apps is
built from the same parts in the same order, so a reader who has learned one
has learned them all. This is the portal's **Service** page as a customer
sees it.

<Demo title="Service, as a customer sees it" flush>
  <ClientOnly>
    <PatternServiceList />
  </ClientOnly>
</Demo>

Search for «H25», pick a status, remove the place filter, or search for
«Toyota» to see the list come up empty. Every row opens the
[record page](./record-page.html). Narrow your window below 760px and the
same screen turns into the phone's.

::: details Source

The page:

<<< ./demos/PatternServiceList.vue

Its rows and state, shared with the phone version below:

<<< ./demos/PatternServiceData.ts

The stand-in for the app shell, which an app gets from `AppShellLayout`:

<<< ./demos/PatternFrame.vue

:::

## Anatomy

| Region | Drawn by | Says |
| --- | --- | --- |
| Header | `PageLayout` | What the page is, and its one action |
| Toolbar | `ListToolbar` with `FilterChips` and a `Select` | How the list is narrowed, and how much is left |
| Active filters | `ActiveFilterChips` | Which filters are in force, each removable |
| Rows | `ListRowGroup` › `ListRowCard` | The things themselves |
| Pager | `ListPager` | Where in the list you are |
| Nothing matches | `EmptyState variant="quiet"` | That the filters found nothing, and the way out |

### Header

`PageLayout` draws the title, the subtitle and the `#actions` as plain text
on the canvas, never in a card. The title is the page's name as the menu
gives it. The subtitle explains the page to someone meeting it for the first
time, so it is desktop only (`mobile:hidden`): on a phone it would cost a
line on every visit. The page has at most one primary action, labelled on a
desktop and a round icon beside the search on a phone. The shell itself is on
[App shell](../components/shell.html).

### Toolbar

`ListToolbar` puts the filters on the left and the count and the search at
the end of the row. This page draws its own toolbar because it has a count
and a select, and so passes `:desktop-search="false"` to `PageLayout`; a page
with only chips and a search lets `PageLayout` draw the row from `search` and
`#filters`.

- **Filter chips** for a small, fixed set of states, one at a time. Their
  counts are taken over everything but the status, so each chip says what it
  would show. «Venter på deg» is marked `attention`, because it waits on the
  reader. A chip that would show nothing hides («Pågår» at Lillestrøm).
- **A select** for an open-ended choice, such as the place.
- **The count** («8 oppdrag») says how much the search and the filters are
  working over. It is muted, and a phone leaves it out.

[Filters and search](../components/filters.html) has every control and its rules.

### Active filters

`ActiveFilterChips` lists the filters in force as chips, each removing its
own filter, with «Nullstill filtre» after them. It leaves out what the chip
row already shows lit (the status here), and renders nothing while no filter
is set.

### Rows

A `ListRowGroup` per group («Kommende», «Historikk»), each with its heading
and count, and a `ListRowCard` per service job:

- the **lead** is a `ListRowDate`, because the list is read by when;
- the **eyebrow** is the order number in the mono accent face, with the
  job's type as a chip;
- the **title** is the machine, the **meta** its serial number and place;
- one **figure** column («Kostnad») and the **status** column, a
  `DetailStatusBadge`.

Every card has the same figure and the same status, even when the cost is
not known yet (a quiet dash), so the columns line up down the list and every
card folds at the same width. The card is the link: nothing inside it is a
button. `HighlightText` marks the words that matched the search. While the
list loads, `ListRowGroup busy` holds `ListRowSkeleton` rows shaped like the
cards. [Lists](../components/lists.html) has the card's slots, its fold and
its states.

### Pager

`ListPager` closes the list with the page context on the left («Side 1 av 2
(8 totalt)») and the pages on the right. A search or a filter that narrows
the list sends the reader back to page one.

### Nothing matches

When the search and the filters leave nothing, the list's slot holds one
quiet line and the way out: «Nullstill filtre» while a filter is set, «Tøm
søket» when only the search narrows. It happens all the time while typing, so
it must not look like the end of the road. The full empty state, with an icon
and a first step, is for a list that is really empty or failed to load; both
are on [Feedback](../components/feedback.html).

### Cards or a table

Cards are for a list read one thing at a time, on any screen: what the
customer portal shows. A `DataTable` is for a list read across: many columns,
sorting, filters per column, selecting several rows, the staff's work at a
desk. It draws the same toolbar, active filters, pager and empty states
itself, and on a phone it turns into cards under its own sticky bar. See
[Data table](../components/data-table.html).

## On a phone

<Demo title="The same page on a phone" phone flush>
  <ClientOnly>
    <PatternServiceListPhone />
  </ClientOnly>
</Demo>

::: details Source

<<< ./demos/PatternServiceListPhone.vue

:::

- **One sticky bar.** `MobileListHeader` carries the title, the page's
  action as a round button, the search folded to an icon, and the status
  chips under them, pinned: a filter that has scrolled away makes a filtered
  list look like a short one. `PageLayout` draws it from the same props with
  `sticky-mobile-title`.
- **Less to read.** The subtitle, the count and the select step aside. The
  active filters stay, as one strip.
- **The same cards.** Narrower than their columns need, they fold by
  themselves: the status under the text, then «Kostnad 4 120 kr». The card's
  own width decides, not the screen's.
- **One footer.** A top-level page ends in the app's tab dock
  (`BottomTabBar`), drawn by the shell; its action lives in the bar at the
  top, not in a bar of its own.

The frame is a phone's width but your window is not, and `PageLayout` and the
shell decide by the window, so this demo puts the phone's parts together by
hand. In an app the first demo's code is all there is. More on
[Mobile](../components/mobile.html).

## Do and don't

::: tip Do
Give every card in a list the same figures and status, value or not. Send the
reader back to page one when the list narrows. Put a page's only filters in
`#filters` too, so the phone pins them.
:::

::: danger Don't
Box the header or the toolbar in a card, or put a button inside a row card
(a control of the row's own goes in `ListRowItem`'s `#control`). Don't show
counts taken from one page of a server-paginated list: a wrong number beside
a filter is worse than none.
:::

## Density

Utleiepark is a desk tool, with spreadsheets of up to 19 columns, so it is
denser than the portal: a customer page made for a thumb. It does not
restyle a single component. It changes the sizes the kit is measured in, in
two places:

- **Its own preset on top of `LisaPreset`**, with less padding in form
  fields, buttons and dialogs, and table cells that make rows of about 28px
  in OpenVue's `DataTable` with `size="small"`, which its tables use.
- **A smaller root**: `html { font-size: 14px }`. The kit and OpenVue measure
  in rem, so spacing, controls and headings shrink together while colours and
  shapes stay. Its body text is 13px with tabular figures throughout, and
  `--filter-chip-height: 28px` sizes the chips for a mouse.

```ts
// utleie: apps/web/src/app/preset.ts
export const UtleiePreset = definePreset(LisaPreset, {
    semantic: { formField: { paddingX: "0.625rem", paddingY: "0.375rem" } },
    components: {
        button: { root: { paddingX: "0.75rem", paddingY: "0.375rem" } },
        datatable: { bodyCell: { padding: "0.3rem 0.5rem", sm: { padding: "0.15rem 0.5rem" } } }
    }
});
```

An app that needs to be denser does the same: one preset and one root size,
never a component's classes.
