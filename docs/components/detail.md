---
title: Detail pages
description: The flat record page, DetailPageLayout, and the parts that fill it — sections, the glance strip, facts, contacts, files, the status badge, cards and the tracker.
---

<script setup>
import DetailPageDemo from "./demos/DetailPageDemo.vue";
import DetailLoadingDemo from "./demos/DetailLoadingDemo.vue";
import DetailSectionDemo from "./demos/DetailSectionDemo.vue";
import DetailGlanceDemo from "./demos/DetailGlanceDemo.vue";
import DetailFactsDemo from "./demos/DetailFactsDemo.vue";
import DetailContactDemo from "./demos/DetailContactDemo.vue";
import DetailFilesDemo from "./demos/DetailFilesDemo.vue";
import DetailStatusBadgeDemo from "./demos/DetailStatusBadgeDemo.vue";
import DetailCardDemo from "./demos/DetailCardDemo.vue";
import DetailTrackerDemo from "./demos/DetailTrackerDemo.vue";
import DetailNavBarDemo from "./demos/DetailNavBarDemo.vue";
</script>

## Which one

| The page has to show… | Use |
| --- | --- |
| The record's two to four headline facts, under its title | `DetailGlance` + `DetailGlanceItem` |
| A page's key figures («12 Planlagt», «3 Forsinket») | the same strip, with an `icon` and `tone` per item |
| Labelled facts: details, an order's information, a sum | `DetailFacts` + `DetailFact` |
| A person, and how to reach them | `DetailContact`, then `DetailActionRow`s |
| A link or an action as a row: call, mail, map, another page | `DetailActionRow` |
| Documents and photos | `DetailFileRow` |
| A status, anywhere | `DetailStatusBadge` |
| A list of like things inside a section: jobs, visits, lines | `DetailCard`s (or `ListRowCard`s for whole records) |
| Where the record is in its life | `DetailTracker` |
| That a section has nothing in it | `DetailEmpty` |

## The page

Every record page is flat: sections sit on the page, divided by hairlines,
and nothing is boxed. `DetailPageLayout` lays it out. On a desktop, a main
column carries the title block and the sections, and a side column runs the
full height beside it under a rule, headed by the page's actions. Below
1080px the side column stacks under the main one and the actions move up
under the title, so a tablet in the field never scrolls the whole record to
act on it.

<Demo title="A machine on rent" flush>
  <DetailPageDemo />
</Demo>

::: details Source

<<< ./demos/DetailPageDemo.vue

:::

- **Title block.** `title` is the h1, in the display face; `titleClass`
  overrides it only for a record named by an identifier. The `subtitle` slot
  holds badge · reference · context on one baseline (`subtitle` for a plain
  line).
- **Actions** (`#actions`): at most one primary, the rest text buttons, all
  full width in the side column.
- **Crumbs** (`crumbs`) go to the app's topbar and replace any in-page back
  link; the last crumb is the current page. Desktop only.
- **Side column**: `asideWidth` is 360 by default, 340 for a narrow page, 380
  for a wide one; `asidePadded` off for side sections that run edge to edge.
  Its sections are spaced, not ruled (see `DetailAsideScope` below).

### On a phone

At 760px and under (resize this page to see it) the page becomes a nav bar
with "‹ Parent" (`back-label`, which emits `back`), the title in the page,
then the main column and the side column. `#mobile` composes a phone screen
differently when the page needs it.

The phone has exactly one footer, never none. Fill `#mobile-actions` and its
buttons go in the action bar, fixed to the bottom, and the tab dock steps
aside; leave it empty, or let every `v-if` in it be false, and the dock
stays.

::: tip Do
Give every state of the page a phone action. The fallback is usually
"Kontakt Ådalen", "Til markedsplassen" or "Bestill på nytt". On a load error,
offer a way forward ("Prøv igjen"), or leave the slot empty and the dock
returns.
:::

::: danger Don't
Pad the bottom of the content for the action bar: the content clears it by
itself.
:::

### Loading

While the record loads, `loading` turns the title, the current crumb and the
side column's actions into skeletons, so the page never flashes a stand-in
title that then changes. `loading-actions` says how many buttons are coming
(and sizes the phone's placeholder bar, one or two), so nothing shifts when
they arrive; 0 for a page whose actions live elsewhere.

<Demo title="Waiting for the order" flush>
  <DetailLoadingDemo />
</Demo>

::: details Source

<<< ./demos/DetailLoadingDemo.vue

:::

## DetailSection

What used to be a card: a title, the content and a hairline under it (none
under the last section of a column), on a phone too, where a long record
would otherwise read as one column. `count` sits beside the title in the
muted face, `note` is a muted word after it ("valgfritt"), `required` adds a
decorative asterisk, and `#actions` holds the section's own controls at the
right. In the side column, `size="sm"` sets the quieter title.

`collapsible` renders it as `<details>`, closed unless `open`, for content a
reader opens on purpose: a permission matrix, a long spec list. Bind
`v-model:open` to keep the state yourself.

<Demo title="Count, actions, a note, and collapsed">
  <DetailSectionDemo />
</Demo>

::: details Source

<<< ./demos/DetailSectionDemo.vue

:::

## DetailGlance

The overview strip under a page's title: two to four headline facts,
transparent, between hairlines. Each `DetailGlanceItem` is a sentence-case
label, the value in the display face, and an optional muted line under it
(`#sub`); a value that is an absence ("Ikke ennå") passes `muted`.

A strip of four folds into a 2×2 grid below 1180px, phones included; two or
three stay on one row at every width. `fit` sizes the items to their content,
for a strip that mixes short figures with a name that must not be cut off;
below 640px it becomes label / value rows. `rule-top` off when the title
block already draws a rule.

A page's key figures are the same strip with an `icon` before each label,
coloured by its `tone`. Only the icon carries the tone: the figure stays in
the text colour, so four figures read as one row of facts, not four alarms.

<Demo title="A record's glance, and a page's key figures">
  <DetailGlanceDemo />
</Demo>

::: details Source

<<< ./demos/DetailGlanceDemo.vue

:::

::: tip Do
Let the key figures report. Selecting is the list's filter chips' job.
:::

::: danger Don't
Box the figures as KPI tiles, or make them filters.
:::

## DetailFacts

A list of labelled facts, in one of three layouts:

| `layout` | Looks like | For |
| --- | --- | --- |
| `stack` (default) | label over value, rows spaced | side columns ("Ordreinformasjon") |
| `rows` | label left, value right, hairlines between | main-column summaries (a sum, an invoice) |
| `grid` | a fixed label column (`label-width`, 112px) beside the values | dense side panels ("Maskindetaljer", "Om rollen") |

On a phone every layout becomes 44px rows between hairlines. A `DetailFact`
takes its value as the default slot or `value`; `mono` sets an identifier in
the mono face, `empty` mutes an absence ("Ikke oppgitt"). In the desktop side
column `rows` drops its hairlines and is spaced instead.

<Demo title="stack, rows and grid">
  <DetailFactsDemo />
</Demo>

::: details Source

<<< ./demos/DetailFactsDemo.vue

:::

## DetailContact and DetailActionRow

`DetailContact` is a person: a round avatar with their initials, their name
and their role. The ways to reach them follow as `DetailActionRow`s.

A `DetailActionRow` is a flat row that goes somewhere: `href` for a phone
number, an email or a map, `to` for another page in the app. With `button` it
does something on the page instead (opens a sheet; listen with `@click`). It
is an icon well, then a label over a value or a single line, and a small
"leaves the page" arrow on hover for an external link. With neither a
destination nor `button` it is a plain row: no hover, nothing to click.

<Demo title="A contact, and rows that go somewhere">
  <DetailContactDemo />
</Demo>

::: details Source

<<< ./demos/DetailContactDemo.vue

:::

## DetailFileRow and DetailEmpty

`DetailFileRow` is one file: a paper "page" naming its format (from `format`,
or the name), the name and a meta line, and a download mark that lights up
with the row. The whole row is the link. `thumbnail` shows a photo in place
of the glyph, and falls back to the glyph when the browser cannot draw it
(HEIC outside Safari, a removed file). `#action` is one per-row control
beside the download mark, a delete.

`DetailEmpty` is a section with nothing in it: one quiet line, no box.

<Demo title="Documents, and none">
  <DetailFilesDemo />
</Demo>

::: details Source

<<< ./demos/DetailFilesDemo.vue

:::

::: tip Do
Name the row in the action's `aria-label` ("Slett Skade gaffelkjede.jpg").
For a first-run state that should say what to do, use a title and a sentence
instead of `DetailEmpty`.
:::

## DetailStatusBadge

The one way the app says a status: list rows, detail sublines, table cells.
A filled tag in the status's colour pair. `tone` carries health, not
progress:

| `tone` | Means |
| --- | --- |
| `ok` | done, in order |
| `info` | a normal step: planned, assigned, in progress |
| `warn` | needs attention: due soon, waiting on the reader |
| `danger` | overdue or failed |
| `neutral` | no colour: skipped, cancelled, a category |

`icon` overrides the tone's icon with one that says the state (`pi pi-send`
for submitted). `mark="dot"` swaps the icon for a dot, and `size="sm"` (20px)
is for dense rows and table cells. A neutral status with no icon is a faint
fill; with an icon or a dot, an outline.

<Demo title="Tones, own icons, and the dense table variant" surface="paper">
  <DetailStatusBadgeDemo />
</Demo>

::: details Source

<<< ./demos/DetailStatusBadgeDemo.vue

:::

::: tip Do
Use `warn` only for what needs the reader. "Tildelt" and "Pågår" are normal
steps: `info`.
:::

::: danger Don't
Recolour it by hand, put a `Tag` beside it, or use it for a count or a
category chip (`ListRowCard`'s `chip` is that). Don't use the brand red for a
status: errors use the dulled `danger`.
:::

## DetailCard

Sections are never boxed, but when a section is a list of like things, each
item is a card: the app's one list-item surface, the same as `ListRowCard`'s.
Put the cards in a `ul` with an 8px gap (`grid grid-cols-[minmax(0,1fr)]
gap-2`); the card renders as the `li`. `highlighted` outlines the one the
page is about ("this visit"), `interactive` adds the hover lift for a card
that opens something.

<Demo title="Visits to one machine">
  <DetailCardDemo />
</Demo>

::: details Source

<<< ./demos/DetailCardDemo.vue

:::

::: danger Don't
Use it for a whole record with a status and figures, a row a list page would
show: that is `ListRowCard`. `DetailCard` is for free-form content.
:::

## DetailTracker

Where a record is in its life: an order on its way, a trade-in under
assessment, a bid waiting for an answer. It is the one raised card on such a
page, since it answers the reader's first question. Done steps are in the
accent; the current one is an accent ring, or warn when it waits on the
reader (`attention`). A step may carry a short `note`. It runs across the
card where the card is wide enough and down it where not, decided by the
card's own width, not the viewport's. `#footer` sits under a hairline inside
(who carries an order, a delivery remark).

<Demo title="An order, and a trade-in waiting on the customer">
  <DetailTrackerDemo />
</Demo>

::: details Source

<<< ./demos/DetailTrackerDemo.vue

:::

::: tip Do
Pass `labels` in the page's language: the state is said in words for a
screen reader, never by colour alone.
:::

## DetailNavBar

The phone's nav bar on every page with a parent: "‹ Parent" on the left, the
page's own icon actions on the right, and, once the h1 has scrolled under it
(`title-shown`), the title in the middle and a hairline under the bar. The
back label is the only way out of the page, so against a long title it keeps
its room and the title gives way. `DetailPageLayout` renders it for record
pages and `PageLayout` for a flow page with a parent; `inline` is for a bar
at the head of a container with its own scroller (a drawer).

<Demo title="Before and after the title scrolls under" phone flush>
  <DetailNavBarDemo />
</Demo>

::: details Source

<<< ./demos/DetailNavBarDemo.vue

:::

## Composables and scopes

- **`useTitleUnderNav(h1Ref, { root? })`** says whether the h1 has scrolled
  under the nav bar, and so when the bar takes the title. The layouts call
  it; a page shell of your own calls it with its h1 (and `root` when the bar
  sits above its own scroller).
- **`useDetailChrome()`** is the phone's footer rule: `MobileActionBar` claims
  the footer while it is mounted, and the app shell hides its dock while
  `isDetailPage` is true. A page never calls it; the bar does.
- **`DetailAsideScope`** marks its content as the desktop side column
  (`detail-aside.ts`, `useDetailAside()`, reads it). There, sections are set
  apart by space alone and fact rows lose their hairlines, which is why the
  side column of the first demo has no rules. `DetailPageLayout` wraps its
  `#aside` in it; neither is exported, so the side column is always the
  layout's.
