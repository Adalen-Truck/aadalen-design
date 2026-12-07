---
title: App frame
description: The frame every page sits in — the menu on the left, the bar along the top, the head of each page — and which part does what.
---

<script setup>
import ShellRouter from "./demos/ShellRouter.vue";
import ShellApp from "./demos/ShellApp.vue";
import ShellSidebarModes from "./demos/ShellSidebarModes.vue";
import ShellPage from "./demos/ShellPage.vue";
import ShellNavChips from "./demos/ShellNavChips.vue";
import CatalogueShellCrumbs from "./demos/CatalogueShellCrumbs.vue";
</script>

| The page needs… | Use |
| --- | --- |
| The frame itself: the menu, the top bar, the room for the page | [App frame](#app-frame) |
| The app's menu | [Sidebar menu](#sidebar-menu) |
| A way back up to the page it came from | [Breadcrumbs](#breadcrumbs) |
| A title, a line under it and the page's buttons | [Page header](#page-header) |
| A header and columns for one record: a machine, an order | [Record pages](./detail.html) |
| Who is signed in, and what has happened | [Profile and notifications](#profile-and-notifications) |
| The tabs, bars and sheets of a phone | [Phone](./mobile.html) |

## App frame

<ClientOnly>
<Demo title="Utleiepark, on a machine's service history" flush>
  <ShellRouter start="/demo/maskiner/0412/service">
    <ShellApp />
  </ShellRouter>
</Demo>
</ClientOnly>

The same frame in every Ådalen app: the dark menu on the left with the logo
and the app's name, a white bar along the top, and the page in the space
that is left.

**When to use**
- Once per app, around every page.

**Rules**
- The menu is dark in every app.
- The top bar holds the way back on the left, and the bell and the person
  on the right, in that order.
- The page sits on the grey background when it is built from cards, on
  white when it is laid out in columns without cards.
- On a laptop the menu stays beside the page. On a narrower screen it hides
  behind a menu button. On a phone the top bar goes too, and the phone's own
  [tabs and bars](./mobile.html) take over.

::: details For developers

```ts
import { AppShellLayout } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `mode` | The menu's colour: `ink` (default, every app), `white`, or `colorful` (petrol, unused) |
| `surface` | The page's ground: `canvas` (default, for cards) or `paper` (no cards) |
| `v-model:sidebar-open` | The drawer below 1024px |
| `close-on-route-change` | The drawer closes on navigation; `false` keeps it open |

| Slot | What goes in it |
| --- | --- |
| `#brand` | The logo and the app's name; gets `mode` |
| `#sidebar` | The `SidebarMenu`; gets `mode` and `close` |
| `#start-actions` | `<div id="topbar-crumbs" class="flex min-w-0 items-center empty:hidden" />`: every page's trail lands there |
| `#end-actions` | `NavNotificationsPopover`, then `NavProfilePopover` |
| default | The router view |

- Pass the `#sidebar` slot's `close` to the menu's `on-item-click`, so the
  drawer closes when a link is chosen.
- The menu sits beside the page from 1024px, as a drawer below that; at
  760px and less the top bar is hidden.
- Two CSS variables for anything sticky or fixed: `--app-topbar` is the top
  bar's height (0 on a phone), so a sticky element uses
  `top-(--app-topbar)`, never a guessed offset. `--app-rail` is the desktop
  menu's width (0 below 1024px), so a bar fixed to the window starts at its
  edge.

<<< ./demos/ShellApp.vue

:::

## Sidebar menu

<Demo surface="paper">
  <ShellRouter start="/demo/maskiner">
    <ShellSidebarModes />
  </ShellRouter>
</Demo>

The app's menu. The same list feeds the phone's [More](./mobile.html#more)
screen, so every page on a computer can be reached on a phone.

**When to use**
- The app's pages, in the frame's menu.

**Rules**
- Headings in small capitals group the pages: «Utleie», «Service».
- A count beside a page shows only when something waits there; a zero shows
  nothing.
- Fold pages into groups once the menu is longer than a laptop screen. Only
  one group is open at a time: the one holding the current page.
- Hide what the reader may not use. A heading or group with nothing visible
  under it disappears too.

::: tip Do
Keep pages that belong to no category, like the overview, at the top level,
where a closed group cannot bury them.
:::

::: details For developers

```ts
import { SidebarMenu, type SidebarMenuItem } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `menu-items` | The `SidebarMenuItem[]`, the same array `MoreScreen` reads |
| `mode` | Pass the shell's, from the `#sidebar` slot |
| `on-item-click` | Called on every link; pass the slot's `close` |
| `active-match` | `"path"` matches an item's path and every path under it |

| Item field | What it does |
| --- | --- |
| `label`, `icon` | The text and a PrimeIcons class |
| `route` | A route name (default) or a path (`active-match="path"`) |
| `url`, `target` | An external link instead |
| `separator` | The item is a section heading, not a link |
| `badge` | A count; hidden when unset or 0 |
| `children` | A group that folds |
| `visible` | `false` hides it: gate on the reader's rights here |

- By route name, an item also lights for the pages below it: `machines.index`
  owns every `machines.*` route. A page whose name says nothing sets
  `meta.navParent`.
- Which group is open follows the route and is never remembered;
  `defaultOpen` is ignored on groups.

<<< ./demos/ShellSidebarModes.vue

:::

## Breadcrumbs

<Demo surface="paper">
  <CatalogueShellCrumbs />
</Demo>

The trail in the top bar, from the parent pages to this one. The app frame
above shows it working.

**When to use**
- Every page that sits under another: a machine's service history, a form
  reached from a record.

**Rules**
- Parents first, each a link; the current page last, in dark text, never a
  link.
- On a narrower screen the trail folds to one link to the nearest parent.
- On a phone there is no trail: the back button at the top of the page,
  named after the parent, goes back.

::: danger Don't
Add a back link inside a desktop page that has a trail. The trail is the
way back.
:::

::: details For developers

```ts
import { TopbarCrumbs, type DetailCrumb } from "@aadalen/ui";
```

You rarely place it: pass `crumbs` to `PageLayout` or `DetailPageLayout`
and they render it, and drop their own back chip. A page with no layout
uses it directly and keeps a back button for the phone.

| Prop | What it does |
| --- | --- |
| `crumbs` | `DetailCrumb[]`: `{ label, to? }`, parents first; the last is the current page |
| `loading` | The current crumb shows as a placeholder while the record loads |
| `crumbs-label` | The trail's accessible name |

It teleports into `#topbar-crumbs` (see the app frame's slots), folds below
1100px and renders nothing at 760px and less.

:::

## Page header

<Demo title="A list page: title, search, filters, buttons">
  <ShellRouter start="/demo/maskiner">
    <ShellPage />
  </ShellRouter>
</Demo>

The head of every list page and form page: the title, a line under it, and
the page's buttons.

**When to use**
- A list: «Maskiner», «Leieavtaler».
- A form or a step reached from somewhere: «Bestill service».
- Not a record's own page: that has its own layout, see
  [Record pages](./detail.html).

**Rules**
- No card around the head: it sits straight on the page's background.
- A search, when the page has one, sits under the title on a computer and in
  the bar at the top of a phone.
- A page with a parent names that parent on its phone back button
  («Linde H25», «Alle maskiner»), never a bare «Tilbake».
- On a phone the line under the title stays off the top bar, unless it tells
  the reader what to do next.

::: danger Don't
Build a page's head by hand. The page loses its phone bars, its trail and
its search.
:::

::: details For developers

```ts
import { PageLayout } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `title`, `subtitle`, `eyebrow` | The text (`eyebrow`: a small caps line above the title) |
| `v-model:search` | Turns the search on, at every width |
| `crumbs` | The desktop trail, for a page with a parent |
| `back-label`, `@back` | The parent's name, for the phone's back button |
| `sticky-mobile-title` | A top-level page keeps its title in a bar on a phone as the list scrolls |
| `mobile-subtitle` | Shows the subtitle in the phone's bar: only for a line the reader acts on |
| `desktop-search` | `false` when the page's own toolbar already has a search |
| `mobile-header` | `false` when a `DataTable` draws the phone header itself |

| Slot | What goes in it |
| --- | --- |
| `#actions` | The page's buttons |
| `#filters` | Filter chips, beside the search |
| `#mobile-actions` | A flow page's phone buttons; see [Action bar](./mobile.html#action-bar) |
| `#title`, `#subtitle`, `#eyebrow` | Richer content in those places |

<<< ./demos/ShellPage.vue

:::

## Profile and notifications

<Demo title="The bell and the person" flush>
  <ShellRouter start="/demo/maskiner">
    <ShellNavChips />
  </ShellRouter>
</Demo>

The two buttons at the right of the top bar: the bell, then the person.
Press them.

**When to use**
- In every app's top bar, in that order.

**Rules**
- The person's menu: name and e-mail at the top, the app's own pages, and
  «Logg ut» last, in red.
- The bell shows how many are unread, up to «99+». Unread ones are bold,
  with a dot.
- Choosing a notification opens what it is about.
- The time is written the way the app says it: «5 min», «i går».

::: details For developers

```ts
import { NavProfilePopover, NavNotificationsPopover, type NotificationItem } from "@aadalen/ui";
```

| `NavProfilePopover` | What it does |
| --- | --- |
| `user-label`, `user-email`, `user-initial`, `user-image` | Who is signed in; the initial when there is no photo |
| `menu-items` | `{ label, icon, to }` or `{ separator: true }`. Always pass it: the default is English |
| `sign-out-label` | The last item, in red; emits `sign-out` |
| `#above` | Replaces the name and e-mail at the top |

| `NavNotificationsPopover` | What it does |
| --- | --- |
| `notifications` | `NotificationItem[]`: `title`, `description`, `time` (already formatted), `read`, `link` |
| `unread-count` | The number on the bell |
| `@select` | A notification was chosen: route to its `link` here |
| `@mark-all-read` | The «mark all read» link |

The bell's own words («Varsler», «Merk alle som lest») come from the app's
`UI_LABELS` (see [Getting started](../foundations/install.html)). The list has
already closed when `select` fires. It is appended to
the page body, so without that a route change would leave it open.

<<< ./demos/ShellNavChips.vue

:::
