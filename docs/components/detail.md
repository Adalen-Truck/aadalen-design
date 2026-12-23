---
title: Record pages
description: "The page about one record — a machine, an order, a customer — and the parts that fill it: sections, the headline figures, facts, contacts, files, the status badge, cards and the progress tracker."
---

<script setup>
import DetailPageDemo from "./demos/DetailPageDemo.vue";
import DetailSectionDemo from "./demos/DetailSectionDemo.vue";
import DetailGlanceDemo from "./demos/DetailGlanceDemo.vue";
import DetailFactsDemo from "./demos/DetailFactsDemo.vue";
import DetailContactDemo from "./demos/DetailContactDemo.vue";
import DetailFilesDemo from "./demos/DetailFilesDemo.vue";
import DetailStatusBadgeDemo from "./demos/DetailStatusBadgeDemo.vue";
import DetailCardDemo from "./demos/DetailCardDemo.vue";
import DetailTrackerDemo from "./demos/DetailTrackerDemo.vue";
import DetailNavBarDemo from "./demos/DetailNavBarDemo.vue";
import RecordDrawerDemo from "./demos/RecordDrawerDemo.vue";
</script>

| The page has to show… | Use |
| --- | --- |
| A whole record: its title, its sections, its actions | [DetailPageLayout](#detailpagelayout) |
| A record opened from a list without leaving it, on a computer | [RecordDrawer and ListRecordView](#recorddrawer-and-listrecordview) |
| A block of the page, or that a block is empty | [DetailSection and DetailEmpty](#detailsection-and-detailempty) |
| Two to four headline figures, or a page's key figures | [DetailGlance](#detailglance) |
| Labelled facts: details, order information, a sum | [DetailFacts](#detailfacts) |
| A person, and how to reach them; a link as a row | [DetailContact and DetailActionRow](#detailcontact-and-detailactionrow) |
| Documents and photos | [DetailFileRow](#detailfilerow) |
| A status, anywhere | [DetailStatusBadge](#detailstatusbadge) |
| A list of like things inside a section: visits, jobs | [DetailCard](#detailcard) |
| Where the record is in its life | [DetailTracker](#detailtracker) |
| The phone's bar with the way back | [DetailNavBar](#detailnavbar) |

## DetailPageLayout

<Demo title="A machine on rent" flush>
  <DetailPageDemo />
</Demo>

The frame of every page about one record. The title and the sections fill
the main column; the actions head a side column beside it.

**When to use**
- Any page about one thing: a machine, an order, a customer, an agreement.

**Rules**
- Flat: sections sit on the page between hairlines. Nothing is boxed.
- Under the title, on one line: the status, the reference, a few words of
  context.
- The actions head the side column: at most one primary button, the rest
  text buttons.
- On a tablet the side column moves under the main one, and the actions move
  up under the title.
- On a phone the page has exactly one footer: its own action bar, or the tab
  bar when it has no actions.
- While the record loads, the title and the buttons are grey placeholders,
  never a stand-in name.

::: tip Do
Give every state of the page a phone action: «Kontakt Ådalen», «Bestill på
nytt», or «Prøv igjen» when it failed to load.
:::

::: details For developers

```ts
import { DetailPageLayout } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `title` | The h1, in the display face. `title-class` only for a record named by an identifier |
| `subtitle` | A plain subline; the `#subtitle` slot for badge · reference · context |
| `back-label`, `@back` | The phone's round «‹», named «Tilbake til Maskiner» |
| `crumbs` | The trail in the app's topbar, desktop only; the last crumb is this page |
| `aside-width`, `aside-padded` | Side column: 360 by default (340 narrow, 380 wide); padding off for sections that run edge to edge |
| `title-rule` | A rule under the title block |
| `loading`, `loading-actions` | Skeletons for the title, the current crumb and that many buttons (0 when the actions live elsewhere) |

Slots: default (the main column), `#actions`, `#aside`, `#mobile-actions`
(the phone's action bar), `#mobile` (compose the phone screen yourself),
`#mobile-nav`, `#mobile-hero`.

- The side column stacks below 1080px; the phone layout starts at 760px.
- Leave `#mobile-actions` empty, or let every `v-if` in it be false, and the
  tab dock stays. Don't pad the content for the action bar: it clears it by
  itself.
- `#aside` is wrapped in the side-column scope: sections there are spaced,
  not ruled, and fact rows lose their hairlines. The scope is not exported.
- `title` is ignored while `loading`.

<<< ./demos/DetailPageDemo.vue

:::

## RecordDrawer and ListRecordView

<Demo title="Machines: open one, step to the next, close" surface="paper" flush>
  <RecordDrawerDemo />
</Demo>

On a computer a record opens in a panel over its list, so the reader goes
through the list one record at a time without losing their place. On a phone
the same record is its own page.

**When to use**
- A list people work through: deviations to follow up, orders to check,
  machines to look over.
- Records that are read and acted on quickly, from the list.

**Rules**
- The panel is the record's own page, not a second version of it: the same
  title, sections and actions, in one column.
- The address follows the panel: a link to a record opens the list with the
  record over it, and Back closes it.
- The up and down arrows step to the previous and next record, in the order
  the list shows; the panel says where you are («3 av 24»).
- «Åpne som side» opens the full page, for a record that needs the room.
- The list behind is dimmed and closed to the pointer and the keyboard. Esc,
  the close button or a click on the list closes the panel; focus goes back
  to the record's row.
- A record with unsaved changes asks before it closes or steps.

::: tip Do
Mark the open record's row in the list, so stepping shows where you are.
:::

::: danger Don't
Open a record in a panel on a phone. There the record is a page, with its
round «‹» and its action bar.
:::

::: details For developers

```ts
import { ListRecordView, RecordDrawer, onBeforeRecordLeave, useInRecordDrawer } from "@aadalen/ui";
```

**The route pattern.** The record's route is a child of the list's, and the
list page wraps its template in `ListRecordView`. Nothing else changes: the
record page is the one you have, and rows keep linking to the record's route.

```ts
{ path: "/avvik", name: "avvik", component: AvvikPage, children: [
    { path: ":id", name: "avvik-detalj", component: AvvikDetaljPage, props: true }
] }
```

```vue
<ListRecordView v-slot="{ recordId }" list-route="avvik" :order="rows.map(row => row.id)">
  <PageLayout title="Avvik"> … <DataTable :row-to="…" :active-row-key="recordId" /> … </PageLayout>
</ListRecordView>
```

| `/avvik/38` on… | Shows |
| --- | --- |
| a computer | the list, record 38 in the drawer over it |
| a phone | record 38's page in place of the list |
| either, with `?page=1` | record 38's page («Åpne som side») |

| ListRecordView prop | What it does |
| --- | --- |
| `list-route` | The list route's name: where closing goes |
| `param` | The record route's parameter, `id` by default |
| `order` | The records' ids as the list shows them, for the previous and next arrows |
| `page-query` | The query parameter for «Åpne som side», `page` by default |
| `width` | The drawer's width, `42rem` capped to the window |

- The list stays mounted under the drawer: its filters, data and scroll are
  kept. On a phone the list unmounts while the record's page shows (its
  page-level state in the route component stays) and comes back at its scroll.
- Closing goes `back()` when the list is the entry before, else pushes the
  list's address. The arrows replace the address, so Back leaves the drawer.
- The record view is keyed by its id: stepping remounts it, so no edit form
  carries over from one record to the next.
- `DetailPageLayout` and `PageLayout` render compactly in the drawer by
  themselves (title one step smaller, actions under it, side column below,
  no breadcrumbs, no back button) and name its dialog by their title.
  `useInRecordDrawer()` tells any other component where it is.
- **Unsaved changes**: `onBeforeRecordLeave(() => boolean | Promise<boolean>)`
  in the record view. Under `ListRecordView` the router asks it before every
  way out of the record (closing, stepping, a row, Back, «Åpne som side»), on
  the page as in the drawer. It returns true when it registered, so a shared
  guard can skip its own `onBeforeRouteLeave` and not ask twice.
- `DataTable`'s `active-row-key` marks the open record's row (`aria-current`).
- The drawer alone (`RecordDrawer`, `v-model:open`, `title`, `has-previous`,
  `has-next`, `position`, `page-to`, `record-key`, `return-focus`; emits
  `previous`, `next`, `closed`) works without a router; it asks
  `onBeforeRecordLeave` itself before it closes or steps.
- **Modal, by design**: `role="dialog"`, `aria-modal="true"`, Tab wraps
  inside, focus to the panel on open and back to the row on close. The list
  is not made `inert`, so the app's toasts (live regions) still speak. A
  control that handles Esc itself (`preventDefault`) keeps it.
- With reduced motion the panel fades instead of sliding.

<<< ./demos/RecordDrawerDemoList.vue

<<< ./demos/RecordDrawerDemoMachine.vue

<<< ./demos/RecordDrawerDemo.vue

:::

## DetailSection and DetailEmpty

<Demo title="Actions, a note, an empty section, and a folded one">
  <DetailSectionDemo />
</Demo>

A section is a title, its content and a hairline under it. A section with
nothing in it keeps its title and says so in a light dashed row: what is
missing, what goes there, and the one way to add it.

**Rules**
- A count beside the title when the section is a list. No «0»: the empty row
  says it.
- The section's own small text buttons sit on the right of its title.
- Fold away content a reader opens on purpose: a long list of specifications,
  a permission matrix.
- Empty is the dashed row, never a big box: an icon for what the section
  holds, the text, a `hint` on what goes there, and the add action in
  `#action` (not also in the title's actions).
- In the main column, `rows` facts are a label column with the value beside
  it, left-aligned. In the side column they stay label left, value right.

::: details For developers

```ts
import { DetailSection, DetailEmpty } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `title`, `count`, `note` | The title, a muted count beside it, a muted word after it («valgfritt») |
| `required` | A decorative asterisk; the controls carry `required` themselves |
| `size` | `sm` for the side column's quieter title |
| `collapsible`, `v-model:open` | Renders as `<details>`, closed unless open |
| `heading-id` | The heading's id, for a control group labelled by it |

`#actions` holds the section's controls. No hairline under the last section
of a column. `DetailEmpty` takes `text`, an optional `icon` and `hint`, and
the add action in `#action`.

<<< ./demos/DetailSectionDemo.vue

:::

## DetailGlance

<Demo title="A record's headline figures, and a page's key figures">
  <DetailGlanceDemo />
</Demo>

Two to four headline figures under a page's title: a strip between hairlines,
or, with `variant="cards"`, one card each.

**When to use**
- The few facts a reader looks for first: hours, next service, the price.
- A page's key figures, each with a coloured icon: «12 Planlagt»,
  «3 Forsinket».
- **Cards** for a page whose figures are what it is for: a status page (the
  portal's Synk), a statistics page (TryggJobb's Sykefraværsoversikt), or a
  register's summary above its list (TryggJobb's Sjekklister, Eiendom). Each
  is a white card with its icon in a tinted square, the figure large and the
  label under it, as TryggJobb drew them. Two across on a phone, one row on a
  computer.

**Rules**
- Two to four figures. Four fold into two rows on narrower screens.
- A figure that is an absence is muted: «Ikke ennå».
- Only the icon carries the colour, in the strip and in the cards (its square
  is tinted to match); the number stays in the text colour. Give a figure the
  tone of what it counts (`danger` for avvik, `ok` for done) and `accent` for
  one that only counts (Eiendommer). A card needs an icon to look like one.

::: danger Don't
Use cards under a record's title, where the strip belongs, or make the
figures filters. Filtering is the list's job.
:::

::: details For developers

```ts
import { DetailGlance, DetailGlanceItem } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `label`, `value` | On `DetailGlanceItem`; `#sub` is the muted line under the value |
| `muted` | For a value that is an absence |
| `icon`, `tone` | Key figures: `accent`, `ok`, `info`, `warn`, `danger`, `neutral` |
| `variant` | On `DetailGlance`: `strip` (default) or `cards`, one card per figure, two across on a phone |
| `fit` | On `DetailGlance`'s strip: items sized to content; label / value rows below 640px |
| `rule-top` | Off when the title block already draws a rule |
| `loading`, `loading-label` | On `DetailGlance`: the labels stay, a bar stands in for each figure, announced once. See [Loading states](./loading.html#key-figures) |

Under a record page's title the strip keeps its own space above; straight in
`PageLayout` it takes the layout's gap instead.

<<< ./demos/DetailGlanceDemo.vue

:::

## DetailFacts

<Demo title="Stacked, in rows, and in a grid">
  <DetailFactsDemo />
</Demo>

Labelled facts in one of three layouts: stacked, label over value; in rows,
label left and value right; or in a grid with a fixed label column.

**When to use**
- Stacked: in the side column («Ordreinformasjon»).
- Rows: a summary in the main column, a sum, an invoice.
- Grid: a dense side panel («Maskindetaljer»).

**Rules**
- Identifiers in the code face.
- A missing value is muted: «Ikke oppgitt».
- On a phone every layout becomes rows between hairlines.

::: details For developers

```ts
import { DetailFacts, DetailFact } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `layout` | On `DetailFacts`: `stack` (default), `rows`, `grid` |
| `label-width` | The grid's label column, 112px by default |
| `label`, `value` | On `DetailFact`; the default slot replaces `value` |
| `mono`, `empty` | An identifier; an absence |

In the desktop side column, `rows` drops its hairlines and is spaced
instead.

<<< ./demos/DetailFactsDemo.vue

:::

## DetailContact and DetailActionRow

<Demo title="A contact, and rows that go somewhere">
  <DetailContactDemo />
</Demo>

A person, with their initials, name and role, then the ways to reach them as
rows. A row can also lead to a map, another page, or open something on this
one.

**Rules**
- One row per way to reach someone: phone, e-mail, address.
- A row that leaves the app shows a small arrow on hover.
- A row with nowhere to go is plain text: no hover, nothing to click.

::: details For developers

```ts
import { DetailContact, DetailActionRow } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `name`, `role` | On `DetailContact` |
| `icon`, `label`, `value` | On `DetailActionRow`; without `label` it is one line |
| `href` | A phone number, an e-mail, a map |
| `to` | Another page in the app |
| `button`, `@click` | Acts on this page instead (opens a sheet) |

<<< ./demos/DetailContactDemo.vue

:::

## DetailFileRow

<Demo title="Documents, and none">
  <DetailFilesDemo />
</Demo>

One file: a small sheet naming its format («PDF», «XLS»), the name, a line
about it, and a download mark. The whole row is the link.

**Rules**
- A photo shows a small picture of itself instead of the sheet; one the
  browser cannot draw falls back to the sheet.
- At most one extra control per row, such as delete.
- No files: one quiet line.

::: details For developers

```ts
import { DetailFileRow } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `href`, `name`, `meta` | The link, the name, the line under it |
| `format` | A file name or MIME type, when the name does not say the format |
| `thumbnail` | A small image of the file, for photos |
| `download-label` | The download mark's name and tooltip («Last ned»); the app's own label when omitted |

`#action` is the per-row control. Name the row in its `aria-label`: «Slett
Skade gaffelkjede.jpg».

<<< ./demos/DetailFilesDemo.vue

:::

## DetailStatusBadge

<Demo title="Colours, own icons, and the small size for tables" surface="paper">
  <DetailStatusBadgeDemo />
</Demo>

The one way the apps show a status: in list rows, under a title, in table
cells.

**Rules**
- The colour says health, not progress: green done, blue a normal step,
  yellow waits on the reader, red overdue or failed, grey no colour at all.
- An icon of its own can say the state: a paper plane for «Bud sendt».
- In dense tables, the small size, with a dot in place of the icon.

::: tip Do
Keep «Tildelt» and «Pågår» blue: they are normal steps. Yellow only when the
reader must act.
:::

::: danger Don't
Recolour it by hand, or use it for a count or a category.
:::

::: details For developers

```ts
import { DetailStatusBadge } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `tone`, `label` | `ok`, `info`, `warn`, `danger`, `neutral` |
| `icon` | A PrimeIcons class instead of the tone's icon: `pi pi-send` |
| `mark` | `dot` in place of the icon |
| `size` | `sm` (20px) for tables and dense rows |

A neutral badge with no icon is a faint fill; with an icon or a dot, an
outline. A category chip on a card is `ListRowCard`'s `chip`.

<<< ./demos/DetailStatusBadgeDemo.vue

:::

## DetailCard

<Demo title="Visits to one machine">
  <DetailCardDemo />
</Demo>

When a section is a list of like things, each one is a card, 8px apart.

**Rules**
- For free-form items inside a section: visits, service jobs, invoice lines.
- Outline the one the page is about: «this visit».
- A whole record with a status and figures, the kind a list page shows, is a
  list row card instead, see [Lists](./lists.html).

::: details For developers

```ts
import { DetailCard } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `highlighted` | Outlines the one the page is about |
| `interactive` | The hover lift, for a card that opens something |
| `as` | The element, `li` by default |

Put the cards in `<ul class="grid grid-cols-[minmax(0,1fr)] gap-2">`.

<<< ./demos/DetailCardDemo.vue

:::

## DetailTracker

<Demo title="An order, and a trade-in waiting on the customer">
  <DetailTrackerDemo />
</Demo>

Where a record is in its life: an order on its way, a trade-in being
assessed, a bid waiting for an answer.

**Rules**
- The one raised card on the page: it answers the reader's first question.
- Done steps in petrol; the current one is ringed, in yellow when it waits on
  the reader.
- A short note per step: a date, «Venter på deg».
- It runs across when there is room and down when there is not.

::: details For developers

```ts
import { DetailTracker, type DetailTrackerStep } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `steps` | `{ key, label, state: "done" \| "now" \| "todo", attention?, note? }` |
| `aria-label` | The list's name, «Ordrens fremdrift». Always give one |
| `labels` | `{ done, current }`: the state in words for a screen reader |

`#footer` sits under a hairline inside the card. Across or down is decided
by the card's own width, not the window's.

<<< ./demos/DetailTrackerDemo.vue

:::

## DetailNavBar

<Demo title="Before and after the title scrolls under" phone flush>
  <DetailNavBarDemo />
</Demo>

The phone's top bar on every page with a parent: a round «‹» on the left,
the page's «⋯» on the right, in the list bar's round buttons. Once the title
scrolls under it, the bar shows it beside the «‹», left-aligned.

**Rules**
- The «‹» names the parent to a screen reader («Tilbake til Maskiner»); on
  screen the chevron alone is the convention.
- The page's other actions are under [«⋯»](./mobile.html#more-actions), with
  at most one icon beside it. Its main actions are in the action bar.

::: details For developers

```ts
import { DetailNavBar, useTitleUnderNav } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `title`, `back-label`, `@back` | The title echoed in the bar; the parent's name |
| `title-shown` | The h1 is under the bar: show the title and a hairline |
| `inline` | At the head of a container with its own scroller (a drawer): not sticky |

`DetailPageLayout` renders it for record pages and `PageLayout` for a flow
page with a parent. A page shell of your own calls
`useTitleUnderNav(h1Ref, { root? })` for `title-shown`. `useDetailChrome()`
is the phone's one-footer rule: the action bar claims the footer and the
shell hides its dock; pages never call it.

<<< ./demos/DetailNavBarDemo.vue

:::
