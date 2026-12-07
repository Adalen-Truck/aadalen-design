---
title: Mobile
description: The phone's own parts — the tab dock, the list bar, the action bar, sheets and More — and the 760px line that switches them on.
---

<script setup>
import ShellRouter from "./demos/ShellRouter.vue";
import MobileVariant from "./demos/MobileVariant.vue";
import MobileTabBar from "./demos/MobileTabBar.vue";
import MobileListScreen from "./demos/MobileListScreen.vue";
import MobileActionScreen from "./demos/MobileActionScreen.vue";
import MobileSheet from "./demos/MobileSheet.vue";
import MobilePickers from "./demos/MobilePickers.vue";
</script>

On a phone the app is a different shape, not a squeezed desktop. The
sidebar and topbar go; a floating tab dock takes the bottom of the screen;
each list keeps its title in a sticky bar; a record or a form puts its
actions in a bar at the bottom; and choices open as sheets from below. The
desktop render is untouched: every part on this page is added on top of it.

::: info Seeing the phone
The demos sit in a phone-wide frame, but the 760px line is the window's,
not the frame's. The parts that check it (the action bar, the phone's page
header) show their desktop face here until you narrow the window to 760px
or less.
:::

## Which one

| On a phone, the page needs… | Use |
| --- | --- |
| The app's main sections, one tap away | `BottomTabBar`, built by the app shell |
| Every other page, the account, signing out | `MoreScreen`, from the dock's last tab |
| A list's title, search and filters, kept in view as it scrolls | `MobileListHeader`, through `PageLayout` or `DataTable` |
| A record's or a flow's actions, at the thumb | `MobileActionBar`, through the layout's `#mobile-actions` |
| A small task or more detail without leaving the page | `BottomSheet` |
| One or several values from a short list | `OptionPickerSheet` |
| A different layout or a part hidden below 760px | the `mobile:` variant in classes, `useIsMobile()` in script |

## The footer rule

Every page on a phone has exactly **one footer**. A page with a parent (a
record, or a flow reached from one) that has actions shows them in
`MobileActionBar`, and the dock steps aside; every other page shows the dock.
Never both, and never neither. The bar claims the footer itself through
`useDetailChrome()` while it is mounted; the app shell reads
`isDetailPage` and hides its dock meanwhile.

## The 760px line

`mobile:` is the kit's Tailwind variant for 760px or narrower, and
`useIsMobile()` is the same line as a ref, for a script that renders
something else on a phone. Use the variant for styling and the composable
only where the two widths render different things. `useMediaQuery(query)`
is the general form, and `useKeyboardOpen()` is true while the on-screen
keyboard is up, so fixed bars can step out of its way.

<Demo title="Narrow the window to 760px to switch">
  <MobileVariant />
</Demo>

::: details Source

<<< ./demos/MobileVariant.vue

:::

## Tab dock

`BottomTabBar` is the phone's floating dock: the footer of every page that
has no action bar of its own. The app shell renders it once and builds its
`items` per app: four in the portal, five where a staff app gives the
assistant a tab, up to six in TryggJobb, with "Meny" last. Each item is a
`TabItem`: a `key`, a `label`, a PrimeIcons `icon`, and a `route`, or
`action: true` for a tab that does something instead of routing, such as
opening More. `active-key` lights a tab ("" for none); `@select` hands the
app the tab.

Tabs share the dock equally, and a label longer than its share widens its
own tab instead of being cut, so labels never truncate while the dock fits.

<Demo title="The dock, and Meny opening More" phone flush>
  <ShellRouter start="/demo/maskiner">
    <MobileTabBar />
  </ShellRouter>
</Demo>

::: details Source

<<< ./demos/MobileTabBar.vue

:::

::: tip Do
Hide the dock while the on-screen keyboard is open
(`v-if="showTabBar && !keyboardOpen"`), and give the page's content
`pb-(--tab-bar-clearance)` while it shows, so the last row scrolls clear of
it. Give a tab whose label says too little an `aria-label` that contains the
label.
:::

::: danger Don't
Show the dock on a page whose action bar holds the footer: one footer per
page. The shell hides it while `useDetailChrome().isDetailPage` is true.
:::

## More

`MoreScreen` is the sheet behind the dock's "Meny": the signed-in person at
the top, then the menu, then signing out. It reads the sidebar's own
`menu-items`, grouped under the same headings (a separator, or a group's
name), so a page reachable on a desktop is reachable on a phone. With
`show-all-items` it lists the dock's pages too and is a complete menu;
without it, it leaves out `primary-routes`, the ones already on the dock.

`route-match` says whether the items' routes are names (the default) or
paths, `profile-route` makes the person's card a link, and `version` prints
the app's version at the bottom. Two slots take the app's own rows:
`#after-profile` (the company the person acts for) and `#extra` (contact,
the assistant, preferences), both handed `go` and `close`. Press **Meny** in
the dock above to open it.

::: tip Do
Pass the sidebar's menu as it is, gated by the same `visible` rules, rather
than a second list for the phone. A row in `#extra` uses the menu's row
markup, as the demo's "Kontakt Ådalen" does.
:::

## List bar

`MobileListHeader` is a list's sticky header on a phone: the page's title in
the page's own heading face, and on its right the page's `#actions` and,
with `searchable`, the compact search (an icon that opens into a field and
takes the whole row while open). `#chips` holds the filters under it, so a
filtered list whose filters have scrolled away never looks like a short one.

You rarely place it: `PageLayout` renders it for a top-level page with
`sticky-mobile-title`, and `DataTable` for its own list. Placed directly, it
takes `v-model:search`, `back-label` (a back chevron, emitting `back`) and
`subtitle`.

<Demo title="Leieavtaler, with search, an action and filters" phone flush>
  <MobileListScreen />
</Demo>

::: details Source

<<< ./demos/MobileListScreen.vue

:::

::: danger Don't
Use `subtitle` to say what the page is. It is one truncated line for what
the reader does next, the steps of a field task ("Skann hylla, legg til
delene, lagre").
:::

## Action bar

`MobileActionBar` is a page's own actions fixed to the bottom of the phone,
in place of the dock. It renders only at 760px or less: the desktop keeps
its actions in the page. It reserves its own height at the end of the page,
so nothing needs bottom padding, and it hides while the keyboard is open.

You rarely mount it yourself. Fill `#mobile-actions` on `DetailPageLayout`,
or on `PageLayout` for a flow page with a `back-label`, and the layout
renders the bar exactly while that slot has content. An empty slot (every
`v-if` in it false) renders no bar, and the dock comes back.

<Demo title="A flow page: Bestill service" phone flush>
  <MobileActionScreen />
</Demo>

::: details Source

<<< ./demos/MobileActionScreen.vue

:::

::: tip Do
One primary button, last, on the right; the rest outlined or secondary
before it. Two labelled buttons at most, plus icon-only ones, each with an
`aria-label`. Every button is 48px tall: the bar sizes them, so give them
no size of your own.
:::

::: danger Don't
Leave a record with no action in some state: give every state one ("Kontakt
Ådalen", "Bestill på nytt"). And don't use the bar on a top-level page: its
footer is the dock.
:::

## Bottom sheet

`BottomSheet` slides up from the bottom over a scrim, for a small task or
more detail that should not take the reader off the page. `v-model` opens
it; a tap on the scrim, Esc, the close button or a swipe down on the handle
closes it, unless `dismissible` is false. `title` heads it, the default
slot scrolls, and `#footer` holds a button that stays in view. Focus moves
into the sheet (or to `initial-focus`), stays there, and returns to what
opened it on close; the page behind does not scroll.

On a desktop it spans the window: it is meant to be opened on a phone.

<Demo title="Meld feil, in a sheet" phone>
  <MobileSheet />
</Demo>

::: details Source

<<< ./demos/MobileSheet.vue

:::

::: tip Do
Put the sheet's one action in `#footer`, so it is in reach however long the
content is. A sheet opened from another sheet (a picker from a form) is
fine: the page stays locked until the last one closes.
:::

## Option picker

`OptionPickerSheet` is a `BottomSheet` with a list of options, for picking a
value from a short list on a phone. Each option is a `label`, a `value` and
an optional `count`. Single choice (the default) commits on the tap and
closes; with `multi`, the ticks are a draft until "Apply", and "Clear" empties
them. `v-model:selected` is a string, or a string array with `multi`.

A single-choice filter, where nothing chosen means all, takes `clearable`:
while something is chosen the sheet has a "Clear" button that sets the
selection back to `""`. Leave it off for a choice that always has a value,
such as a sort order or the language.

<Demo title="Lokasjon (one) and merke (several)" phone>
  <MobilePickers />
</Demo>

::: details Source

<<< ./demos/MobilePickers.vue

:::

::: tip Do
Pass `apply-label` and `clear-label` in the app's language, and a `count`
only where it covers the whole set.
:::

::: danger Don't
Add an "All" option to a single-choice filter's list: that is
`clearable`'s job.

Use a picker for a handful of states the reader flips between (all,
active, expired): that is `FilterChips`, see
[Filters and search](./filters.html).
:::
