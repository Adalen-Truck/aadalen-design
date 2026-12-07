---
title: App shell
description: The frame every page sits in — the sidebar, the topbar and its two chips, the page's own header — and which part does what.
---

<script setup>
import ShellRouter from "./demos/ShellRouter.vue";
import ShellApp from "./demos/ShellApp.vue";
import ShellSidebarModes from "./demos/ShellSidebarModes.vue";
import ShellPage from "./demos/ShellPage.vue";
import ShellNavChips from "./demos/ShellNavChips.vue";
</script>

## Which one

| The page needs… | Use |
| --- | --- |
| The frame itself: sidebar, topbar, the content column. Once, in the app's layout | `AppShellLayout` |
| The app's menu, in the sidebar (and, on a phone, in More) | `SidebarMenu` |
| A header for a list page or a flow page: title, subtitle, actions, search | `PageLayout` |
| A header and columns for one record: a machine, an order, an agreement | `DetailPageLayout`, see [Detail pages](./detail.html) |
| A way up to the parent page, on a desktop | `crumbs` on the page's layout, which renders `TopbarCrumbs` |
| Who is signed in, and the way out | `NavProfilePopover`, at the topbar's end |
| What has happened since the reader last looked | `NavNotificationsPopover`, before the profile chip |
| The phone's footer, dock and sheets | see [Mobile](./mobile.html) |

## App shell

One `AppShellLayout` per app, in its layout component, around the router
view. It lays out the sidebar, the topbar and the content column, and owns
the responsive part: from 1024px up the sidebar sits beside the page; below
that it becomes a drawer behind the menu button; on a phone (760px or less)
the topbar goes as well, and the page's own bars and the tab dock take over.

`mode` picks the sidebar: `ink`, the dark sidebar every Ådalen app uses
(the profile manual's web page), or `white`. Always pass it: the prop's
default, `colorful` (a petrol sidebar), is a leftover no app uses.
`surface` picks the page's ground: `canvas`, the off-white backdrop that
cards sit on, or `paper` for a page laid out without cards, whose structure
comes from columns and rules, where a backdrop behind nothing would read as
an empty band.

The slots: `#brand` (the logo and the app's name; it gets the `mode`),
`#sidebar` (the menu; it gets `mode` and `close`), `#start-actions` (the
topbar's left, where the page's trail lands) and `#end-actions` (the chips
on the right). `v-model:sidebar-open` holds the drawer, which closes by itself
on a route change unless `close-on-route-change` is false.

<ClientOnly>
<Demo title="Utleiepark, on a machine's service history" flush>
  <ShellRouter start="/demo/maskiner/0412/service">
    <ShellApp />
  </ShellRouter>
</Demo>
</ClientOnly>

::: details Source

<<< ./demos/ShellApp.vue

:::

The shell publishes two CSS variables for whatever is fixed or sticky in a
page. `--app-topbar` is the topbar's height (0 on a phone, where there is
none): the topbar is sticky above the page, so anything else that sticks
starts below it. `--app-rail` is the desktop sidebar's width (0 below
1024px), so a bar fixed to the viewport, such as `SelectionActionBar`, can
start at its edge rather than cover it.

::: tip Do
Put an empty `<div id="topbar-crumbs" class="flex min-w-0 items-center empty:hidden" />`
in `#start-actions`. It is where every page's trail lands. Pass the
`#sidebar` slot's `close` to the menu's `on-item-click`, so the drawer closes
when a link is chosen.
:::

::: danger Don't
Pin sticky page content at a guessed offset (`top-4`): it disappears behind
the topbar. Use `top-(--app-topbar)`.
:::

## Sidebar menu

`SidebarMenu` draws the app's menu from one array of `SidebarMenuItem`, the
same array the phone's More sheet reads, so a page reachable on a desktop is
reachable on a phone. Give it the shell's `mode` from the slot.

```ts
type SidebarMenuItem = {
    label: string
    route?: string        // a route name, or a path with active-match="path"
    url?: string          // an external link instead (with target)
    target?: string
    icon?: string         // "pi pi-truck"
    visible?: boolean     // false hides it; gate on the reader's rights here
    separator?: boolean   // a section heading, not a link
    badge?: number | string
    children?: SidebarMenuItem[]  // a collapsible group
}
```

- **Sections.** An item with `separator: true` is the heading of the items
  after it, and labels them as a group for a screen reader ("Utleie, list,
  3 items"), not a stray line of text. A section with nothing visible under
  it is left out.
- **Badges.** `badge` is a count beside a route link, such as the open
  service orders behind it. It shows only when set and not 0: a zero is no
  news.
- **Groups.** An item with `children` is a group that opens and closes. At
  most one group is open, the one holding the current page, and it follows
  the route; nothing is remembered between visits, so after a reload the
  reader sees the group they are in. A closed group that holds the current
  page shows a dot. A group whose children are all hidden hides itself.
- **The current page.** By default an item matches by route name, and also
  lights for the pages below it: a `machines.index` item owns every
  `machines.*` route, and a page whose name does not say where it files sets
  `meta.navParent`. With `active-match="path"` an item lights for its path
  and every path under it.

<Demo title="Ink and white" surface="paper">
  <ShellRouter start="/demo/maskiner">
    <ShellSidebarModes />
  </ShellRouter>
</Demo>

::: details Source

<<< ./demos/ShellSidebarModes.vue

:::

::: tip Do
Use groups once the menu is longer than a laptop screen, and keep the items
that are not about one category (the overview, contact) at the top level,
where a closed group cannot bury them. Gate items with `visible`: a group's
visibility comes from its children, so a heading never outlives its links.
:::

::: danger Don't
Set `defaultOpen` on a group or remember which one was open: the route
decides, so after a reload the reader sees the group they are in.
:::

## Breadcrumbs in the topbar

The desktop's way up and out of a page is the trail in the topbar, which
`TopbarCrumbs` teleports into `#topbar-crumbs`. The app above shows one:
*Maskiner › Linde H25 · 0412 › Servicehistorikk*. Parents come first and
link to their page (a crumb with no `to` is plain text); the last crumb is
the current page, in the text colour, truncated if it must be, never a link.

Below 1100px the trail folds to one link, "‹ Linde H25 · 0412", to the
nearest parent that has a page. On a phone it renders nothing: the topbar is
hidden there, and the phone goes back with the page's own "‹ Parent" button.

You rarely use it directly: pass `crumbs` to `PageLayout` or
`DetailPageLayout` and it renders the trail. A page that draws its own
header with no shell uses `TopbarCrumbs` itself, and keeps a back button for
the phone. `loading` shows the current crumb as a skeleton while the record
arrives.

::: danger Don't
Add a back link inside a desktop page that has a trail: the trail is the way
back, and the layouts drop their own back chip once `crumbs` is passed.
:::

## Page layout

`PageLayout` is the header of every list page and flow page: the title, a
subtitle, and the page's `#actions`, set as plain page text on the canvas
with no card around them. Pass `v-model:search` and the page gets its search
at every width: a row under the title on a desktop or tablet (with the
`#filters` slot beside it), and the compact search in the phone's header.

A **top-level page** (a register, a menu item) has a title and no parent.
On a phone it can keep its title in a sticky bar as the list scrolls
(`sticky-mobile-title`).

A **page with a parent** (the service history of one machine, a form
reached from a record) passes `crumbs` for the desktop and `back-label`,
the parent's name, with `@back` for the phone. On a phone it then gets the
record pages' nav bar, "‹ Linde H25", with the page's actions as icons, and
a flow page's `#mobile-actions` become its footer
(see [MobileActionBar](./mobile.html#action-bar)).

<Demo title="A top-level list page: search, filters, actions">
  <ShellRouter start="/demo/maskiner">
    <ShellPage />
  </ShellRouter>
</Demo>

::: details Source

<<< ./demos/ShellPage.vue

:::

Also on it: `eyebrow` (or `#eyebrow`) for a small caps line above the title,
`#title` for a title that is also a control, `#subtitle` for a subline with a
badge in it, `desktop-search="false"` for a page whose own toolbar already
has a search box, and `:mobile-header="false"` for a page that hands its
phone header to a `DataTable`.

::: tip Do
Name the parent in `back-label` ("Alle maskiner", "Linde H25"), never a bare
"Tilbake": on a page reached from several places, the label is the only
thing that says where the reader lands.
:::

::: danger Don't
Hand-roll a page's header with an `h1` and a row of buttons: use
`PageLayout`, or the page loses its phone bars, its trail and its search.
And don't show the subtitle in the phone's bar (`mobile-subtitle`) when it
only explains what the page is; that is for a line the reader acts on.
:::

## Detail page layout

A record's page (a machine, an order, an agreement) uses
`DetailPageLayout` instead: a main column and a side column under a rule,
the actions at the head of the side column, and the same trail, phone nav
bar and footer as above. It has a page of its own:
[Detail pages](./detail.html).

## Profile and notifications

The topbar's end carries two chips: the bell, then the person.

`NavProfilePopover` shows who is signed in (`user-label`, `user-initial`,
or `user-image` when there is a photo) and opens a menu with their name and
e-mail at the top, the app's `menu-items` (`label`, `icon`, `to`, or a
`separator`), and the sign-out last, in the danger tone. Choosing an item
emits `navigate` and routes to its `to`; signing out emits `sign-out`, and
the app does the rest. The `#above` slot replaces the name and e-mail
header. Always pass `menu-items` and `sign-out-label` in the app's
language: the defaults are English placeholders.

`NavNotificationsPopover` is the bell. `unread-count` puts the count on it
(99+ past 99), and the popover lists `notifications`, each a
`NotificationItem`: a `title`, an optional `description`, a `time` the app
has already formatted ("5 min", "i går"), `read`, and a `link`. Unread ones
are set in bold with an accent dot. Choosing one closes the popover and
emits `select`, and the app routes to its link; "Mark all read" emits
`mark-all-read`.

<Demo title="The bell and the person" flush>
  <ShellRouter start="/demo/maskiner">
    <ShellNavChips />
  </ShellRouter>
</Demo>

::: details Source

<<< ./demos/ShellNavChips.vue

:::

::: tip Do
Route to the notification's `link` in `@select`. The popover has closed
itself by then: it is appended to the body, so a route change alone would
leave it open over the page it opened.
:::
