---
title: A list page
description: One whole screen where the reader finds one thing among many — the portal's Service page, part by part, on a computer and on a phone.
---

<script setup>
import PatternMarks from "./demos/PatternMarks.vue";
import PatternServiceList from "./demos/PatternServiceList.vue";
import PatternServiceListPhone from "./demos/PatternServiceListPhone.vue";

const marks = [
    { n: 1, find: "h1" },
    { n: 2, find: root => root.querySelector("[aria-label='Sted']")?.closest(".\\@container") },
    { n: 3, find: "[aria-label='Aktive filtre']" },
    { n: 4, find: "h2" },
    { n: 5, find: "ul > li" },
    { n: 6, find: "nav[aria-label='Paginering']" }
];

const phoneMarks = [
    { n: 1, find: "header" },
    { n: 2, find: "[aria-label='Aktive filtre']" },
    { n: 3, find: "ul > li" },
    { n: 4, find: "nav.bottom-bar-surface" }
];
</script>

The page where a reader finds one thing among many: their service jobs, their
machines, their orders. Every list page is the same parts in the same order.

<Demo title="Service, as a customer sees it" flush>
  <ClientOnly>
    <PatternMarks
      computer
      :marks="marks"
    >
      <PatternServiceList />
    </PatternMarks>
  </ClientOnly>
</Demo>

Try it: search «H25», pick a status, remove the place filter, or search
«Toyota» to empty the list. A row opens the [record page](./record-page.html).

## The parts

1. **Header.** The page's name, one line explaining it, and the page's one
   action. → [Page layout](../components/shell.html#page-header)
2. **Toolbar.** The status chips, a place picker, how many jobs are left, and
   the search. → [List toolbar](../components/filters.html#list-toolbar),
   [Filter chips](../components/filters.html#filter-chips)
3. **Active filters.** What is narrowing the list, each one removable, and
   «Nullstill filtre». → [Active filters](../components/filters.html#active-filters)
4. **Group.** «Kommende», «Historikk», each with its count.
   → [Groups](../components/lists.html#groups)
5. **Row card.** One service job: date, order number, machine, cost and
   status. The whole card opens it. → [List row card](../components/lists.html#list-row-card)
6. **Pager.** Which page you are on, and the way to the others.
   → [Pager](../components/lists.html#pager)

Not on screen until the list is empty: **Nothing matches**, one quiet line
with the way out. → [Empty state](../components/feedback.html#empty-state)

**Rules**
- The header and the toolbar sit on the page background, never in a card.
- One main action per page.
- Every card shows the same figures and the same status, even before there
  is a value (a dash), so the columns line up.
- Nothing inside a card is a button: the card is the link.
- A search or a filter that narrows the list goes back to page one.
- When nothing matches, one quiet line and the way out: «Nullstill filtre»,
  or «Tøm søket» when only the search narrows. Never a dead end.

::: danger Don't
Show counts taken from one page of a list the server pages. A wrong number
beside a filter is worse than none.
:::

**Cards or a table.** Cards are for a list read one thing at a time, on any
screen: what customers see. A [data table](../components/data-table.html) is
for a list read across, with many columns, sorting and selecting several
rows: staff at a desk. It draws the same toolbar, filters, pager and empty
states itself.

::: details For developers

| # | Part | Drawn by |
| --- | --- | --- |
| 1 | Header | `PageLayout`: `title`, `#subtitle`, `#actions` |
| 2 | Toolbar | `ListToolbar` with `FilterChips` and a `Select`, `count`, `search` |
| 3 | Active filters | `ActiveFilterChips` |
| 4 | Group | `ListRowGroup` (`heading`, `count`) |
| 5 | Row card | `ListRowCard` with `ListRowDate`, `ListRowFigure`, `DetailStatusBadge`, `HighlightText` |
| 6 | Pager | `ListPager` |
| — | Nothing matches | `EmptyState variant="quiet"` |

- **The toolbar.** This page draws its own, because it has a count and a
  select, so it passes `:desktop-search="false"` to `PageLayout`. A page with
  only chips and a search lets `PageLayout` draw the row from `search` and
  `#filters`.
- **The filters slot.** Put the status chips in `#filters` too, even when the
  toolbar has them: that is what the phone pins in its sticky bar.
- **The subtitle** is desktop only (`mobile:hidden`).
- **Chip counts** are taken over everything but the status, so each chip says
  what it would show. Mark the chip that waits on the reader `attention`; a
  chip that would show nothing hides.
- **`ActiveFilterChips`** leaves out what the chips already show lit, and
  renders nothing while no filter is set.
- **Loading.** `ListRowGroup busy` holds `ListRowSkeleton` rows shaped like
  the cards.
- **A control on a row** goes in `ListRowItem`'s `#control`, never inside
  `ListRowCard`.

The page:

<<< ./demos/PatternServiceList.vue

Its rows and state, shared with the phone version:

<<< ./demos/PatternServiceData.ts

The stand-in for the app shell, which an app gets from `AppShellLayout`:

<<< ./demos/PatternFrame.vue

:::

## On a phone

<Demo title="The same page on a phone" phone flush>
  <ClientOnly>
    <PatternMarks :marks="phoneMarks">
      <PatternServiceListPhone />
    </PatternMarks>
  </ClientOnly>
</Demo>

The same page below 760px wide. Narrow your window to see the first demo
turn into this.

1. **One sticky bar, one row high.** The title, the search folded to an icon,
   «⋯» for any other actions, and the status chips, pinned: a filter that has
   scrolled away makes a filtered list look short.
   → [List bar](../components/mobile.html#list-bar)
2. **Active filters** stay, as one strip. The explaining line, the count and
   the place picker step aside.
3. **The same cards.** Too narrow for their columns, they fold by
   themselves: the status under the text, then the cost.
   → [How a card folds](../components/lists.html#how-a-card-folds)
4. **The tab dock** is the page's only footer, and the page's "add one"
   action floats above it with its label.
   → [Primary action](../components/mobile.html#primary-action)

::: details For developers

In an app the first demo's code is all there is: `PageLayout` with
`sticky-mobile-title` draws `MobileListHeader` from the same props, and the
shell draws `BottomTabBar`. They decide by the window's width, not the
frame's, so this demo puts the phone's parts together by hand.

<<< ./demos/PatternServiceListPhone.vue

:::

## A denser app

Every app is denser on a computer: from 1024px wide the kit sets the root
size to 14px, so text, spacing, controls and headings are an eighth smaller
together, and a list's toolbar (its chips, search and selects) is 32px tall
where a form's fields are 35px. A phone and a tablet keep 16px.

Beyond that, density is set per app, never per component. Utleiepark, a desk
tool with tables up to 19 columns wide, is tighter than the portal and
TryggJobb in two places:

- **Its own preset on top of the kit's**, with less padding in fields,
  buttons, dialogs and table cells.
- **A smaller root size** (14px), so spacing, controls and headings shrink
  together while colours and shapes stay.

::: details For developers

The kit and OpenVue measure in rem, so `html { font-size: 14px }` shrinks
everything at once. Utleiepark's body text is 13px with tabular figures, its
tables use `DataTable size="small"` (rows of about 28px), and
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

:::
