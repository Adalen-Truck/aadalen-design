---
title: Phone
description: The phone's own parts — the tabs at the bottom, More, the list bar, the action bar and the sheets — and the width where they take over.
---

<script setup>
import ShellRouter from "./demos/ShellRouter.vue";
import MobileFooterRule from "./demos/MobileFooterRule.vue";
import MobileVariant from "./demos/MobileVariant.vue";
import MobileTabBar from "./demos/MobileTabBar.vue";
import CatalogueMobileMore from "./demos/CatalogueMobileMore.vue";
import MobileListScreen from "./demos/MobileListScreen.vue";
import MobileActionScreen from "./demos/MobileActionScreen.vue";
import MobileSheet from "./demos/MobileSheet.vue";
import MobilePickers from "./demos/MobilePickers.vue";
import MobileStillBeside from "./demos/MobileStillBeside.vue";
import CatalogueMobileSheet from "./demos/CatalogueMobileSheet.vue";
import CatalogueMobileActionBar from "./demos/CatalogueMobileActionBar.vue";
import CatalogueMobilePicker from "./demos/CatalogueMobilePicker.vue";
</script>

On a phone the app takes a different shape, not a squeezed desktop: the
menu and the top bar go, tabs sit at the bottom, and choices slide up from
below. The computer's layout is untouched.

| On a phone, the page needs… | Use |
| --- | --- |
| The app's main sections, one tap away | [Tab dock](#tab-dock) |
| Every other page, the account, «Logg ut» | [More](#more) |
| A list's title, search and filters, kept in view | [List bar](#list-bar) |
| A list's "add one" action, under the thumb | [Primary action](#primary-action) |
| A page's other actions, out of the way | [More actions](#more-actions) |
| A record's or a form's buttons, under the thumb | [Action bar](#action-bar) |
| A small task without leaving the page | [Bottom sheet](#bottom-sheet) |
| One or several values from a short list | [Option picker](#option-picker) |

::: info Seeing the phone
Some demos below show their computer face until the browser window itself
is 760 px wide or narrower. Narrow the window to see them switch.
:::

## One footer per page

<Demo>
  <MobileFooterRule />
</Demo>

Every page on a phone has exactly one thing at the bottom of the screen.

**Rules**
- A page with a parent and buttons of its own (a machine, an order, a form
  reached from one) shows its [action bar](#action-bar).
- Every other page shows the [tab dock](#tab-dock).
- Never both, never neither.

::: details For developers

The action bar claims the footer through `useDetailChrome()` while it is
mounted; the app's layout reads `isDetailPage` and hides the dock
meanwhile. You get this for free when the bar comes from a layout's
`#mobile-actions`.

:::

## The phone width

<Demo title="Narrow the window to 760 px to switch">
  <MobileVariant />
</Demo>

A phone is a screen 760 px wide or narrower. Everything wider, tablets
included, gets the computer's layout.

**Rules**
- One page for every width: the phone parts are added to it, never a
  separate phone page.
- Change how something looks with the width; render something else only
  where the two really differ.

::: details For developers

| Tool | What it does |
| --- | --- |
| `mobile:` | The kit's Tailwind variant for 760px and less: `mobile:hidden`, `mobile:px-3` |
| `useIsMobile()` | The same line as a ref, for a script that renders something else on a phone |
| `useMediaQuery(query)` | The general form |
| `useKeyboardOpen()` | True while the on-screen keyboard is up, so fixed bars can step aside |

```ts
import { useIsMobile, useKeyboardOpen, useMediaQuery } from "@aadalen/ui";
```

<<< ./demos/MobileVariant.vue

:::

## Tab dock

<Demo title="The dock, and «Meny» opening More" phone flush>
  <ShellRouter start="/demo/maskiner">
    <MobileTabBar />
  </ShellRouter>
</Demo>

The floating row of tabs at the bottom of the phone: the app's main
sections, one tap away. Tap them.

**When to use**
- At the bottom of every phone page that has no action bar.

**Rules**
- Four to six tabs, «Meny» last; it opens [More](#more).
- Short labels: they are never cut off, so a long one squeezes the others.
- The dock hides while the keyboard is open.

::: danger Don't
Show the dock on a page whose action bar is showing. One footer per page.
:::

::: details For developers

```ts
import { BottomTabBar, type TabItem } from "@aadalen/ui";
```

The app's layout renders it once, outside the pages.

| Prop | What it does |
| --- | --- |
| `items` | `TabItem[]`: `key`, `label`, `icon`, and a `route`, or `action: true` for a tab that does something (opens More) |
| `active-key` | The lit tab; `""` for none |
| `@select` | A tab was tapped: route, or open More |

- Render it with `v-if="showTabBar && !keyboardOpen"`, hidden while the
  action bar holds the footer (`useDetailChrome().isDetailPage`).
- While it shows, give the page `pb-(--tab-bar-clearance)` so the last row
  scrolls clear of it.
- A tab whose label says too little gets an `ariaLabel` that contains the
  label.

<<< ./demos/MobileTabBar.vue

:::

## More

<Demo>
  <CatalogueMobileMore />
</Demo>

The sheet behind «Meny»: the signed-in person at the top, then the rest of
the app's menu, then «Logg ut». Tap «Meny» in the dock above to open the
real one.

**When to use**
- Behind the dock's last tab, in every app.

**Rules**
- It lists the same menu as the computer, under the same headings, so
  every page can be reached on a phone.
- «Logg ut» is last, in red, with the app's version under it.

::: tip Do
Pass the sidebar's menu as it is, with the same rules for who sees what,
rather than a second list for the phone.
:::

::: details For developers

```ts
import { MoreScreen } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `v-model` | Open or closed |
| `title` | The sheet's heading: «Meny» |
| `menu-items` | The sidebar's `SidebarMenuItem[]` |
| `primary-routes` | The dock's routes, left out of the list… |
| `show-all-items` | …unless this is set: then More is a complete menu |
| `route-match` | `"name"` (default) or `"path"`, as the items' routes are written |
| `user-label`, `user-email`, `user-initial`, `user-image` | The person's card |
| `profile-route` | Makes the person's card a link |
| `sign-out-label`, `@sign-out` | The last row |
| `version` | Printed at the bottom |

`#after-profile` (the company the person acts for) and `#extra` (contact,
preferences) take the app's own rows; both get `go` and `close`. A row there
copies the menu's row markup, as «Kontakt Ådalen» does in the dock's demo
source above.

:::

## List bar

<Demo title="Leieavtaler, with search, a button and filters" phone flush>
  <MobileListScreen />
</Demo>

A list's title on a phone, with its buttons, search and filters, kept at
the top as the list scrolls. The search is an icon that opens into a field.

**When to use**
- Every list page on a phone. It comes with the page header and the table;
  you seldom place it yourself.

**Rules**
- The bar holds the title, the search icon and «⋯» for the page's other
  actions; it stays one row high. The page's "add one" action floats at the
  bottom instead ([Primary action](#primary-action)).
- Filters sit under the title and stay in view, so a filtered list never
  looks like a short one.
- No line under the title to say what the page is. It is only for the
  steps of a task: «Skann hylla, legg til delene, lagre».

::: details For developers

```ts
import { MobileListHeader } from "@aadalen/ui";
```

`PageLayout` renders it for a top-level page with `sticky-mobile-title`, and
`DataTable` for its own list. Placed directly:

| Prop | What it does |
| --- | --- |
| `title` | The page's title |
| `searchable`, `v-model:search` | The search that opens from an icon |
| `back-label`, `@back` | A back chevron before the title |
| `subtitle` | One truncated line, for the steps of a task |

`#actions` holds the buttons on the right, `#chips` the filters under it.

<<< ./demos/MobileListScreen.vue

:::

## Primary action

A list's "add one" action on a phone, floating above the tabs with its
label: «+ Legg til maskin», «+ Ny kontakt». It folds to its «+» while the
list scrolls down, so it covers less of the rows, and opens again when the
reader scrolls back up.

**When to use**
- A list page whose main action makes a new one of the things listed.

**Rules**
- One per page. A page whose actions only lead elsewhere («Gå til
  nettbutikk») has none: its actions go under [«⋯»](#more-actions).
- Never on a record or a form: their actions are in the
  [action bar](#action-bar).
- It hides while the keyboard is open.

::: details For developers

```ts
import { MobilePrimaryAction } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `label` | The action, «Legg til maskin»; also its name while folded |
| `icon` | `pi pi-plus` unless the page says otherwise |
| `loading`, `disabled`, `@click` | As on a button |

Place it last in the page. It renders only at 760px and less, and holds its
own height at the end of the content, so the last row scrolls clear of it.
The desktop keeps the action in the page header.

:::

## More actions

A round «⋯» that opens a page's other actions as a menu: in the list bar
beside the search, or in a record's nav bar.

**Rules**
- The page's main action is never in it: on a list that is the
  [primary action](#primary-action), on a record the action bar.
- Beside it, at most one icon, for an action used so often a menu would cost
  too much (the machine page's camera).

::: details For developers

```ts
import { MoreActions, type MoreActionsItem } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `items` | `{ label, icon, command \| url }`; an empty list renders nothing |
| `label` | The button's name; the app's «Flere valg» by default |

Put it in `#mobile-actions` (a list bar) or `#mobile-nav` (a record's nav
bar).

:::

## Action bar

<Demo title="A form page: Bestill service">
  <MobileStillBeside>
    <template #still>
      <CatalogueMobileActionBar />
    </template>
    <MobileActionScreen />
  </MobileStillBeside>
</Demo>

A page's own buttons, floating at the bottom of the phone like the tabs,
in their place. On a computer the buttons stay in the page: narrow the window to
760 px to see the real bar.

**When to use**
- A record's page: a machine, an order, an agreement.
- A form or a step reached from one: «Bestill service».
- Not a top-level page: its footer is the tab dock.

**Rules**
- The main button last, on the right; the others outlined, before it.
- Two buttons with words at most, plus icon-only ones.
- Every state of a record has one action: «Kontakt Ådalen», «Bestill på
  nytt».
- It hides while the keyboard is open.

::: details For developers

```ts
import { MobileActionBar } from "@aadalen/ui";
```

You rarely mount it. Fill `#mobile-actions` on `DetailPageLayout`, or on
`PageLayout` for a flow page with a `back-label`, and the layout renders the
bar while that slot has content. An empty slot (every `v-if` false) renders
no bar, and the dock comes back.

- It renders only at 760px and less, and reserves its own height at the end
  of the page: add no bottom padding.
- The bar sizes the buttons (48px tall): give them no size of your own.
- An icon-only button needs an `aria-label`.

<<< ./demos/MobileActionScreen.vue

:::

## Bottom sheet

<Demo title="Meld feil, in a sheet">
  <MobileStillBeside>
    <template #still>
      <CatalogueMobileSheet />
    </template>
    <MobileSheet />
  </MobileStillBeside>
</Demo>

A panel that slides up from the bottom over the page, for a small task or
more detail. Press the button to open the real one.

**When to use**
- A small task tied to this page: «Meld feil».
- More detail about something on the page, without leaving it.

**Rules**
- A tap outside, a swipe down or the cross closes it.
- The sheet's one button sits at its foot and stays in view, however long
  the content.
- It is made for phones; on a computer it spans the window.

::: details For developers

```ts
import { BottomSheet } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `v-model` | Open or closed |
| `title` | The heading |
| `dismissible` | `false` stops the scrim, Esc and the swipe from closing it |
| `initial-focus` | A selector to focus on open (default: the panel) |
| `max-height` | The panel's height limit (default 76% of the screen) |

The default slot scrolls; `#footer` holds the button that stays in view.
Focus stays inside and returns to the opener on close; the page behind does
not scroll. A sheet opened from another sheet is fine: the page stays
locked until the last one closes.

<<< ./demos/MobileSheet.vue

:::

## Option picker

<Demo title="Lokasjon (one) and Merke (several)">
  <MobileStillBeside>
    <template #still>
      <CatalogueMobilePicker />
    </template>
    <MobilePickers />
  </MobileStillBeside>
</Demo>

A sheet with a short list, for picking a value on a phone. Tap the two
buttons to open the real ones.

**When to use**
- Picking one value: a location, a sort order.
- Picking several: brands, machine types.

**Rules**
- One choice: a tap picks it and closes the sheet.
- Several: the ticks wait until «Bruk»; «Nullstill» empties them.
- A filter where nothing picked means all gets a «Tøm» button, shown while
  something is picked. A choice that always has a value has none.
- A count beside an option only when it covers the whole set.

::: danger Don't
Add an «Alle» option to a one-choice filter: «Tøm» does that. And for a
few states the reader flips between (all, active, expired), use
[filter chips](./filters.html), not a picker.
:::

::: details For developers

```ts
import { OptionPickerSheet } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `v-model` | Open or closed |
| `title` | The heading |
| `options` | `{ label, value, count? }[]`; a rich row adds `description`, `image` or `initials`, and `disabled` |
| `v-model:selected` | A string, or a string array with `multi` |
| `multi` | Several values; committed with «Apply» |
| `clearable` | One-choice only: a «Clear» button, while something is picked, that sets the value to `""` |
| `apply-label`, `clear-label` | The buttons' words; the app's `UI_LABELS` when left out |
| `max-height` | The sheet's height limit (default 70%) |

Slots: `#title` draws the heading in place of `title`; `#header` sits above
the options; `#option="{ option, selected }"` draws one option's content
(the row and its tick stay the sheet's); `#footer="{ close }"` puts an action
in the sheet's foot over a divider. [RichSelect](./forms.html#richselect)
opens this sheet on a phone.

<<< ./demos/MobilePickers.vue

:::
