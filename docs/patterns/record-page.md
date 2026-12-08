---
title: A record page
description: One whole screen for one thing — a service job, an order, a machine — part by part, on a computer and on a phone.
---

<script setup>
import PatternMarks from "./demos/PatternMarks.vue";
import PatternServiceOrder from "./demos/PatternServiceOrder.vue";
import PatternServiceOrderPhone from "./demos/PatternServiceOrderPhone.vue";

const marks = [
    { n: 1, find: "nav[aria-label='Brødsmulesti']" },
    { n: 2, find: "h1" },
    { n: 3, find: "header + dl" },
    { n: 4, find: root => root.querySelector(".pi-exclamation-triangle")?.closest("header ~ div") },
    { n: 5, find: root => root.querySelector("ol[aria-label='Oppdragets fremdrift']")?.parentElement },
    { n: 6, find: "header ~ section h2" },
    { n: 7, find: "[aria-label='Godkjenn tilleggsarbeid']" }
];

const phoneMarks = [
    { n: 1, find: "nav" },
    { n: 2, find: "h1 ~ dl" },
    { n: 3, find: ".bottom-bar-surface" }
];
</script>

One thing on one screen: a service job, an order, a machine, a bid. It
answers the reader's questions in the order they ask them: what is this,
where is it, what must I do.

<Demo title="Ordre 40213, as the customer sees it" flush>
  <ClientOnly>
    <PatternMarks
      computer
      :marks="marks"
    >
      <PatternServiceOrder />
    </PatternMarks>
  </ClientOnly>
</Demo>

Try the buttons, or the «Service» crumb to go back to the
[list page](./list-page.html). On a narrower window the side column moves
under the main one.

## The parts

1. **Trail.** Where the record sits, in the top bar, and the way back.
   → [Breadcrumbs](../components/shell.html#breadcrumbs)
2. **Title.** The record's name, then one line: its status, its reference,
   and the customer. → [DetailPageLayout](../components/detail.html#detailpagelayout),
   [DetailStatusBadge](../components/detail.html#detailstatusbadge)
3. **Key figures.** The two to four facts read first: when, who, where.
   → [DetailGlance](../components/detail.html#detailglance)
4. **What to do.** The one thing waiting on the reader, here approving extra
   work. → [Callout](../components/feedback.html#callout)
5. **Progress.** Where the job is in its life, and who carries it now.
   → [DetailTracker](../components/detail.html#detailtracker)
6. **Sections.** Everything else, one heading each: the work, the machine,
   the documents. → [DetailSection](../components/detail.html#detailsection-and-detailempty),
   [DetailFacts](../components/detail.html#detailfacts),
   [DetailFileRow](../components/detail.html#detailfilerow)
7. **Side column.** The actions first, then the order's own facts and the
   person to ask. → [DetailContact](../components/detail.html#detailcontact-and-detailactionrow)

**Rules**
- Flat: sections on the page divided by thin lines, never cards in a grid.
  The progress is the only raised box.
- One callout, high on the page, only for what waits on the reader. Never
  two.
- The status is yellow only when the record waits on the reader.
- One main action, at the top of the side column; the others as text
  buttons under it.
- No back link on a computer: the trail is the way back.
- An empty section says so in one quiet line, not a big empty state.

::: danger Don't
Box the sections or the key figures in cards.
:::

::: details For developers

| # | Part | Drawn by |
| --- | --- | --- |
| 1 | Trail | `DetailPageLayout crumbs` → `TopbarCrumbs` |
| 2 | Title | `DetailPageLayout title`, `#subtitle` with `DetailStatusBadge` |
| 3 | Key figures | `DetailGlance fit` › `DetailGlanceItem` |
| 4 | What to do | `Callout tone="warn"` |
| 5 | Progress | `DetailTracker` with `#footer` |
| 6 | Sections | `DetailSection` with `DetailFacts layout="rows"`, text, `DetailFileRow`, `DetailEmpty` |
| 7 | Side column | `#actions`, then `#aside`: `DetailSection size="sm"`, `DetailFacts`, `DetailContact`, `DetailActionRow` |

- **Crumbs**: the list first, this record last. Below 1100px the trail
  folds to «‹ Service».
- **The subtitle** is one line on one baseline: badge, reference in the mono
  face, then context. Give the badge `tone="warn"` only when the record
  waits on the reader.
- **`DetailGlance fit`** sizes the items to their content, so a name is not
  cut to give a date an equal share. The figures never filter or link.
- **`loading`** holds the title, the crumb and the actions as skeletons while
  the record loads.
- **Density** comes from the app's preset and root size, as on the
  [list page](./list-page.html#a-denser-app).

The page:

<<< ./demos/PatternServiceOrder.vue

The job it shows, shared with the phone version:

<<< ./demos/PatternServiceOrderData.ts

The stand-in for the app shell, the same as on the list page:

<<< ./demos/PatternFrame.vue

:::

## On a phone

<Demo title="The same page on a phone" phone flush>
  <ClientOnly>
    <PatternMarks :marks="phoneMarks">
      <PatternServiceOrderPhone />
    </PatternMarks>
  </ClientOnly>
</Demo>

The same page below 760px wide. Scroll inside the frame.

1. **A nav bar instead of the trail.** A round «‹» goes back; once the title
   has scrolled under the bar, the bar shows it beside the «‹». The page's
   other actions are under «⋯».
   → [DetailNavBar](../components/detail.html#detailnavbar)
2. **One column.** The main column, then the side column. The status line
   keeps to one line; the key figures become label and value rows.
3. **The page's own footer.** Its actions sit in a bar at the bottom, and
   the tab dock steps aside: one footer, never two, never none. One main
   button, last. → [Action bar](../components/mobile.html#action-bar)

::: tip Do
Give every state of the page a phone action, a load error included («Prøv
igjen»). If there is nothing else, «Kontakt Ådalen».
:::

::: details For developers

- **`DetailNavBar`** takes its label from `back-label`; wire `@back` to a
  back that knows the history.
- **`#mobile-actions`** fills `MobileActionBar`; an icon-only button goes
  before the main one.
- The context in the subtitle steps aside with `mobile:hidden`.

In an app the first demo's code is all there is. `DetailPageLayout` and
`MobileActionBar` decide by the window's width, not the frame's, so this
demo puts the phone's parts together by hand.

<<< ./demos/PatternServiceOrderPhone.vue

:::
