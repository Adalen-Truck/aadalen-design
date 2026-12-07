---
title: A record page
description: One whole screen for one thing — a service job, an order, a machine — put together from the kit the way the portal puts it together, on a desktop and on a phone.
---

<script setup>
import PatternServiceOrder from "./demos/PatternServiceOrder.vue";
import PatternServiceOrderPhone from "./demos/PatternServiceOrderPhone.vue";
</script>

A record page shows one thing: a service job, an order, a machine, a bid. It
answers the reader's questions in the order they ask them (what is this,
where is it, what must I do), and it is flat: sections on the page divided by
hairlines, not cards in a grid. This is a service job in the portal, opened
from the [list page](./list-page.html), waiting for the customer to approve
extra work.

<Demo title="Ordre 40213, as the customer sees it" flush>
  <ClientOnly>
    <PatternServiceOrder />
  </ClientOnly>
</Demo>

Press the actions, or the «Service» crumb to go back to the list. Narrow your
window below 1080px and the side column moves under the main one, with the
actions under the title; below 760px the same screen turns into the phone's.

::: details Source

The page:

<<< ./demos/PatternServiceOrder.vue

The job it shows, shared with the phone version below:

<<< ./demos/PatternServiceOrderData.ts

The stand-in for the app shell, the same as on the list page:

<<< ./demos/PatternFrame.vue

:::

## Anatomy

| Region | Drawn by | Says |
| --- | --- | --- |
| Trail | `DetailPageLayout crumbs` → `TopbarCrumbs` | Where the record sits, and the way back |
| Title block | `DetailPageLayout` with `#subtitle` | What this is: name, status, reference |
| Key figures | `DetailGlance` › `DetailGlanceItem` | The few facts read first |
| What to do | `Callout` | The one thing waiting on the reader |
| Progress | `DetailTracker` | Where the record is in its life |
| Sections | `DetailSection` with `DetailFacts`, text, `DetailFileRow` | Everything else, one heading each |
| Side column | `#actions`, then `#aside`: `DetailFacts`, `DetailContact`, `DetailActionRow` | What to do with it, and who to ask |

### Trail and title

`DetailPageLayout` puts the title in the page and the trail in the app's
topbar: pass `crumbs`, the list first and this record last, and
`TopbarCrumbs` renders them there. On a desktop the trail is the way back,
so the page draws no back link of its own; below 1100px it folds to «‹
Service».

The title is the record's name, in the display face. Under it the
`#subtitle` slot holds one line on one baseline: the status as a
`DetailStatusBadge`, the reference in the mono face, then context («Bygg &
Anlegg AS»). The badge's tone follows the same rule as on the list: `warn`
only when the record waits on the reader.

### Key figures

`DetailGlance` is a strip of two to four facts between hairlines, open on the
page, never boxed tiles: «Avtalt tid», «Tekniker», «Sted», each with a muted
sub-line. `fit` sizes the items to their content, so a name is not cut off to
give a date an equal share. They inform; they do not filter or link.

### What to do

A `Callout` is the one tinted box the page allows, for the thing the reader
must act on: here, approving the extra work. One title, one or two
sentences, at most a small control or two. It sits high, before the
progress, where it cannot be missed, and never stacks with another. The
tones are on [Feedback](../components/feedback.html).

### Progress

`DetailTracker` is the record's place in its life: done steps in the accent,
the current one ringed, in warn when it waits on the reader (`attention`),
and a note under a step where a date or a word helps. It is the one raised
card on the page, because it answers the first question. It runs across where
the column is wide enough and down where it is not, by its own width. The
`#footer` holds a line about who carries it now.

### Sections

Everything else is a `DetailSection`: a heading, the content, a hairline
under it, none under the last. A list of facts is `DetailFacts`
(`layout="rows"` in the main column: label left, value right), prose is a
paragraph held to a readable measure, and documents are `DetailFileRow`s, the
whole row a download. A section with nothing in it says so in one quiet line
(`DetailEmpty`), not with a big empty state.

### Side column

The page's actions head the side column: one primary, full width, and the
rest as text buttons under it («Flytt avtalen», «Avbestill»). Then quieter
sections (`size="sm"`): the order's own facts stacked label over value, and
the person to ask, `DetailContact` with a `DetailActionRow` for each way to
reach them. The side column is spaced, not ruled. Every part is on
[Detail pages](../components/detail.html).

## On a phone

<Demo title="The same page on a phone" phone flush>
  <ClientOnly>
    <PatternServiceOrderPhone />
  </ClientOnly>
</Demo>

::: details Source

<<< ./demos/PatternServiceOrderPhone.vue

:::

- **A nav bar instead of the trail.** `DetailNavBar` names the parent
  («‹ Service»), from `back-label`; wire `@back` to a history-aware back.
  Once the title has scrolled under the bar, the bar shows it. Scroll the
  frame to see it.
- **One column.** The main column, then the side column, each section under
  a hairline. The context in the subline steps aside (`mobile:hidden`) so it
  keeps to one line; the key figures become label and value rows.
- **The page's own footer.** The page's `#mobile-actions` go in
  `MobileActionBar` at the bottom, and the tab dock steps aside: one footer,
  never two, never none. One primary, last; an icon-only button before it.
  Every state of the page needs an action there, even if it is only «Kontakt
  Ådalen».

The frame is a phone's width but your window is not, and `DetailPageLayout`
and `MobileActionBar` decide by the window, so this demo puts the phone's
parts together by hand. In an app the first demo's code is all there is. More
on [Mobile](../components/mobile.html).

## Do and don't

::: tip Do
Pass `loading` while the record loads: the title, the crumb and the actions
hold their places as skeletons instead of flashing a stand-in. Give every
state a phone action, a load error included («Prøv igjen»).
:::

::: danger Don't
Box the sections or the key figures in cards, put a back button in the page
on a desktop (the trail is the way back), stack callouts, or put two primary
buttons in the side column.
:::

## Density

Density is set per app, not per page: Utleiepark's own preset and its 14px
root make every part of the kit tighter at once, a record page's parts
included, with no component of its own. See
[Density](./list-page.html#density) on the list page.
