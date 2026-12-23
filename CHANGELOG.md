# Changelog

Each version says what changed and what an app must do to take it.
See *Releasing* in the README for what a major, minor or patch means.

## 0.18.0 — 2026-12-23

**Visible**: from QA and a critique of the portal's Partner app: contrast that
read faint, and detail pages with too much air between their sections.

*Contrast*
- **`status-ok-fg` and `status-warn-fg` are darker**: `#1e6d3d` → `#165a31`,
  `#855811` → `#6e4709`. They held 5.6:1 on their tints, AA, yet a warn
  callout («Tripletex er ikke koblet til») read faint in its regular 14px
  text. Every status pair now holds 7:1, like info and danger already did.
- **SelectButton's choice is visible**: the chosen option stays a white chip,
  now with the control edge and a soft shadow, on a track a step darker (the
  muted text grey 12% into the well), its word in ink and the others
  `text-2` (4.8:1 on the track). Aura's white chip on a pale track was about
  1.1:1, so «Ja | Nei» read as two greys. One weight for both, so moving the
  choice moves nothing. A `togglebutton` block in the preset, since
  SelectButton draws its options as ToggleButtons.
- **A Callout with an `#action` keeps its text on the icon's line**: the
  small button no longer makes the row taller than the text.

*Density*
- **`DetailSection` is tighter**: 20px above and below instead of 28px, 10px
  under the title instead of 14px, 24px between side-column sections instead
  of 32px. A main column of one-line sections was more air than content.
- **No «0» beside a section title.** The empty section says it.
- **`DetailEmpty` is a light dashed row**, no longer one grey line: an icon for
  what the section holds (a neutral mark without one), the text, an optional
  `hint`, and the way to fill it in a new `#action` slot. Every section keeps
  its heading; an empty one reads as a slot to fill, not as a gap.
- **`rows` facts in a wide list set the value beside its label**, left-aligned,
  without hairlines (an 11rem label column). The value used to sit flush right
  across the main column, 50px a row. A container query on the list
  (`@container/facts`, `@xl` = 36rem), not the viewport: in a dialog, a receipt,
  the side column or on a phone, rows stay label left, value right, between
  hairlines, as before.
- **`EmptyState` takes a third less room**: less padding, a 44px icon tile.
- **`MobilePrimaryAction` folds after a run, not a twitch**, as @memento/ui's
  FloatingAction does: it folds after 24px of scrolling down and opens after
  as much up, measured over the run (`scrollRun`, which also reads iOS's
  rubber band as no movement), where it used to flip on any 6px step; and its
  word eases open in a grid column instead of a max-width racing a ceiling.
- **`MobilePrimaryAction` leaves with its page**: a list page kept alive by an
  app's `<KeepAlive>` is deactivated, not unmounted, when a detail page opens
  over it, and the teleported button stayed on the detail page («Nytt
  oppdrag» on a job). `test/components/mobile-primary-action.spec.ts`.
- **`ListRowDate` takes an optional `year`**, a third line under the month:
  a list that spans the turn of a year (a workshop's jobs) read «17 DES» for
  two different Decembers. Without it the block is as before.

- **Tests**: `test/contrast.spec.ts` holds each status pair at 7:1 and the
  SelectButton's text and choice; `test/components/detail-empty.spec.ts` the
  empty row, the hidden «0» and the rows' container.

**To take it**: bump the tag. An app that puts its own control in a `rows`
fact (an inline editor) can follow the value's side with the same container
variant, `@xl/facts:`. A section that showed an add button under its
`DetailEmpty` can move it into `#action`.

## 0.17.3 — 2026-12-22

**Fixes**: a long value widened a fact list past its column.
- **`DetailFacts` in `rows` and `stack` names its one column**
  (`grid-cols-[minmax(0,1fr)]`). Both were a bare `grid`, whose implicit
  `auto` track grows to the widest fact's content, so a long e-mail address
  in the portal's customer side column pushed every row 230 px past the
  column's edge, and `truncate` never truncated. Nothing changes where the
  values fit.
- **`test/detail-facts.spec.ts`** keeps every layout's grid naming its columns.

**To take it**: bump the tag.

## 0.17.2 — 2026-12-08

**Fixes**: 0.17.0 failed two of the portal's gates, which scan the kit in
node_modules.
- **RichSelect's marks round with `rounded-control`**, the radius token,
  not Tailwind's 6px `rounded-md`. A logo or initials tile is a little
  rounder.
- **RecordDrawer's buttons use `variant="text"`**, not the boolean `text`
  prop, which draws at a different height. The design site's demos too
  (34 buttons), and *Buttons and fields* now says so.
- **`test/app-gates.spec.ts`** runs both gates on the kit itself (radius
  tokens only; `variant`, never boolean `outlined`/`text` on a Button), so an
  app no longer finds them first.

**To take it**: bump the tag.

## 0.17.1 — 2026-12-08

**Fixes**, from moving the four apps onto 0.16.0. (Built as 0.16.1; 0.17.0 landed first.)
- **The import check no longer bans `<ConfirmDialog>` in templates.** The
  kit's ConfirmDialog has the same tag as OpenVue's, so every use of the
  kit's failed lint (29 in TryggJobb). OpenVue's is still caught by its import
  (`openvue/confirmdialog`). A test keeps the template list clear of the
  kit's own tags.
- **DetailGlance's `fit` strip is written phone first**: rows under one
  another by default, the strip from `sm`. It was a row turned into a column
  below `sm`, which the portal's responsive gate rightly flags as
  desktop-first. Nothing moves: measured at 390, 800 and 1400px, with three
  and four figures, the layout is the same to the pixel.

**To take it**: bump the tag. An app that left `ConfirmDialog` out of the
template check (TryggJobb), or let DetailGlance past its responsive gate by
name (the portal), drops that exception.
## 0.17.0 — 2026-12-08

Two parts from comparing TryggJobb's new screens with its old ones (Edward,
2026-12-08): a richer dropdown, and records that open over their list.

### RichSelect

**RichSelect**, a dropdown of rich choices, from TryggJobb's company picker.
- **`RichSelect`**: each option a leading mark (a logo, or initials in a dark
  tile), a title, a muted second line and a tick on the chosen one; a
  `#header` above the list («Dine bedrifter») and a `#footer` action below a
  divider («Administrer alle bedrifter», styled with `rich-select-action`).
  `v-model` holds the chosen `value`; options are `RichSelectOption`s, may be
  `disabled`, and carry extra fields to the `#option` slot. The trigger is a
  button with `aria-haspopup="listbox"`; the list takes the arrows, Home, End,
  typeahead, Enter and Space, and Esc gives focus back to the trigger; Tab
  reaches the footer's action. A press outside closes it. No search field:
  past about fifteen options, use the Select with its filter.
- **On a phone it opens an `OptionPickerSheet`**, which now takes rich
  options (`description`, `image`, `initials`, `disabled`) and the `#title`,
  `#header`, `#option` and `#footer` slots. A plain picker is unchanged; its
  tick is hidden from screen readers, which hear `aria-pressed`.

**To take it**: bump the tag. A top-bar picker built on OpenVue's Select with
`#value` and `#option` templates can become a `RichSelect`.

### Records over their list

**Records open over their list on a computer** (TryggJobb's Avvik and Tiltak
first). On a phone a record stays its own page, as in 0.11.
- **`ListRecordView`** + **`RecordDrawer`**: the record's route is a child of
  the list's, and the list page wraps its template in `ListRecordView`. On a
  computer `/avvik/38` shows the list with record 38 in a drawer over it; on a
  phone, record 38's page. The address follows: Back and Forward open and
  close the drawer, a link or a bookmark opens it, closing returns to the
  list with its filters and scroll as they were. «Åpne som side» is the same
  address with `?page=1`.
- **The drawer is a modal dialog**: the list behind is dimmed, focus stays in
  the panel and returns to the record's row on close, Esc closes. Up and down
  arrows step through the list in its order (`order`), with «3 av 24»; a step
  replaces the address and is announced.
- **One record view, two frames**: `DetailPageLayout` and `PageLayout` render
  compactly inside the drawer by themselves: title one step smaller, actions
  under it, the side column below, no breadcrumbs, no back button. They name
  the dialog. `useInRecordDrawer()` for anything else that must know.
- **`onBeforeRecordLeave(guard)`**: a record with unsaved changes asks before
  it is left, whichever way (close, step, a row, Back, «Åpne som side»).
- **DataTable `active-row-key`** marks the open record's row.
- New labels: `openAsPage`, `previousRecord`, `nextRecord`,
  `recordPosition(index, total)`. New token `shadow-drawer`.

**To take it**: for a list whose records should open over it, make the
record's route a child of the list's (keep any static sibling such as
`avvik/ny` before it), wrap the list page in `ListRecordView` with
`list-route` and `order`, and pass `recordId` to DataTable's
`active-row-key`. Provide the four new labels in Norwegian («Åpne som side»,
«Forrige», «Neste», «3 av 24»). A record page that guards unsaved changes with
`onBeforeRouteLeave` should use `onBeforeRecordLeave` there instead (it
returns true when it applies), or it is not asked when stepping.

## 0.16.0 — 2026-12-08

**The list of OpenVue parts**, so the kit is complete without wrapping
OpenVue. Built on 0.15.0 (#18), which merges first.
- **`@aadalen/ui/primitives`** (`primitives.js`): the OpenVue parts an app
  imports itself, each with its section on the design site and where its look
  comes from; the plumbing (`config`, `toastservice`, `menuitem`); and the
  parts the kit replaces, with what to use instead: `toast` and `usetoast`
  (NotificationsHost, `notify()`), `confirmdialog`, `useconfirm`,
  `confirmationservice` and `confirmationeventbus` (the kit's ConfirmDialog),
  `card` (DetailCard, `surface-quiet`), `ripple` (none). Plain JavaScript, so
  an app's `eslint.config.js` can import it. `test/primitives.spec.ts` checks
  each module exists, each part has its section and its catalogue card, and
  its look comes from the preset or `theme.css` when the list says so.
- **Every part the apps use is on the design site.** New sections on
  *Buttons and fields*: ButtonGroup, Password, IconField, AutoComplete,
  Listbox, SelectButton, Badge, Menu, Drawer. A new page, *Tables, photos and
  progress*: OpenVue's DataTable, Galleria, ProgressBar, Skeleton, Divider.
  Each with a demo, its rules and a card in *All components*.
- **Getting started** has step 8, the import check, and *What to import from
  where*: the three layers and the rules for moving between them. The README
  says the same for developers of the kit.
- The site no longer installs ConfirmationService or the ripple directive,
  which nothing in the kit uses.
- **`confirmAction()` and `ConfirmHost`**: the "are you sure?" asked from
  code, as `notify()` is for notifications. The app mounts `ConfirmHost` once;
  `await confirmAction({ header, message, confirmLabel, danger, action })`
  shows the kit's ConfirmDialog, runs `action` with the button spinning,
  closes when it has worked and keeps the dialog open with the error when it
  fails (`describe-error` on the host words it). Resolves `true` or `false`;
  questions queue, one at a time. `clearConfirms()` for signing out and tests.
  Also at `@aadalen/ui/confirm`. It replaces OpenVue's `useConfirm()`.

**To take it**: bump the tag, mount `ConfirmHost` beside `NotificationsHost`
(and `NotificationsHost` if the app has none), and turn on the import check
(Getting started, step 8; needs `@drwade/eslint-config` 2.2.0). Move
`useToast()` calls to `notify()` and `useConfirm()` calls to
`confirmAction()` (its `action` takes a promise: `mutateAsync`, not `mutate`). It fails on today's code where
an app still uses a replaced part:
- the portal: `useToast` (29 files), `useConfirm` (26), `<ConfirmDialog>`
  and `<Toast>` in App.vue and AppLayout.vue, ConfirmationService,
  ConfirmationEventBus in three DOM tests, `Card` registered in main.ts; it
  also auto-imports OpenVue components, which no import check sees;
- TryggJobb: `useToast` (12), `<Toast>` in App.vue;
- Filmstudio: `useToast` (2), `<Toast>`, the ripple directive;
- Utleiepark: ConfirmationService, installed but unused.
An app can set the rule to `warn` while it moves.
## 0.15.0 — 2026-12-08

**Loading states**: placeholders for every shape a page loads into, and a
small busy note, from Utleiepark's audit (its spreadsheets, key figures,
dialogs, charts and activity feed had nothing to show while they loaded).
A new site page, *Loading states*, says which to use when.

- **`TableSkeleton`**: grey rows and columns in a table's place during its
  first load. A column count or each column's width, a row count, the header
  on or off, `comfortable` (DataTable's cells) or `compact` density (OpenVue's
  `size="small"` cells, read from its padding tokens, so an app preset that
  tightens them applies), DataTable's status mark, the card frame on or off.
- **Skeleton rows in an OpenVue DataTable**: `skeletonRows(n)` as the table's
  `:value` and a **`SkeletonLine`** in the body slot (`isSkeletonRow(data)`).
  The table keeps its own header, filter row and row height, so nothing moves
  when the rows arrive; this, not a TableSkeleton beside the table, is the
  way for an OpenVue table. `SkeletonLine` is one line of the surrounding
  text tall, at any size: a 13px cell, a label, a 22px key figure.
- **`DetailGlance loading`**: the key figures keep their labels and icons, a
  bar stands in for each figure (and its sub-line). For an app's own tile, a
  `SkeletonLine` where the figure goes.
- **`FieldGridSkeleton`**: label and value pairs in 1–4 columns, as read-only
  facts or form fields, for a dialog's body.
- **`ChartSkeleton`**: a block of the chart's height, with a title line and
  legend keys. **`TextSkeleton`**: lines of varying width, or a feed of
  entries with an avatar or icon before each.
- **`BusyNote`**: a small spinner and a line of text in a polite live region
  («Sjekker …», «Laster opp 2 av 5 …»), for work that runs while the page
  stays usable.
- **`SkeletonRegion`**: one «Laster» for placeholders a page puts together.
  Every skeleton is announced once (`aria-busy` and one visually hidden
  label, `UI_LABELS.loading`), never once per bar, and is quiet inside a
  busy region.

**Fixes**
- **DataTable's table skeleton is busy**: it had no `aria-busy`; only the
  card skeleton did. It is a `TableSkeleton` now, announced like the cards.
- **Skeletons stand still for less motion.** OpenVue's shimmer swept across
  every skeleton whatever the reader asked; under `prefers-reduced-motion:
  reduce` it no longer moves (ListRowSkeleton and DetailPageLayout's too).
  The busy note's spinner turns only without that preference.

**To take it**: bump the tag. Nothing else: it is additive, and no word is
added to `UI_LABELS` (the skeletons say the existing `loading`). Pages adopt
the parts where they load:
- **utleie**: the OpenVue tables take skeleton rows (and drop their
  `:loading` mask and the «Henter …» row), `KpiKort` a `SkeletonLine`, the
  dialogs `FieldGridSkeleton`, the reports `ChartSkeleton`, the activity feed
  `TextSkeleton`, its checks and uploads `BusyNote`.
- **customer-portal**, **trygg-jobb**: nothing to change; the same parts
  where a page loads into its own shape.

## 0.14.1 — 2026-12-08

**Fix and one prop**, from TryggJobb, whose tables had to keep their own row
links because of these.
- **A clickable row leaves its own controls alone.** A click on a link, a
  button, a checkbox or a field inside a row with `on-row-click` opened the
  row as well; now it is only that control's. A click that ends a text
  selection opens nothing, so a reader can copy from a row.
  An element marked `data-row-control` counts as a control too: wrap a
  selection checkbox in one that fills its cell, so a click beside the box
  doesn't open the row.
- **`row-to`**: where a row leads, for a row that opens a page. Its open
  control is then a real link («Åpne …»), so ctrl-, cmd- and middle-click
  open the record in a new tab, and a click anywhere else on the row
  navigates there.

**To take it**: bump the tag. A row whose own button used `@click.stop` to
avoid opening the row can drop it. A table of rows that are pages can use
`row-to` instead of `on-row-click` + `router.push`.

## 0.14.0 — 2026-12-08

The kit's audit, every finding fixed: accessibility first, then the type
scale, the breakpoints, the cascade and the tests.

**Accessibility**
- **Focus is visible on every button.** A primary button's focus ring was
  accent-soft (1.15:1 on paper) and a danger button's danger-bg (1.17:1);
  both are the solid outline now (8.98:1, and the danger text colour).
- **An empty field's edge holds 3:1.** `border-strong` is #8c9094 (3.2:1 on
  paper), was #b4b8bc (2.0:1).
- **DataTable's clickable rows stay table rows.** `<tr role="button">` hid the
  cells and their headings from a screen reader and the links inside them from
  the keyboard. A click on the row still opens it; its last cell has a real
  button named «Open <row>» for the keyboard. New: `row-label`, and
  `UI_LABELS.openRow`.
- **DataTable's status mark can be named**: `statusAccessor` may return
  `{ tone, label }`; the label is read out and shown as a tooltip.
- **FilterChips is a radio group**: `role="radio"` chips with `aria-checked`,
  one Tab stop, arrow keys, Home and End. **MoreActions** reports
  `aria-expanded` and the menu it controls.
- **BottomSheet**: named by its title whether the prop or the `#title` slot
  draws it; a sheet reopened during its exit no longer unmounts while open.
- **Reduced motion**: BottomSheet and SelectionActionBar fade instead of
  sliding, like every other animation in the kit.
- **What readers use comes back**: pull-to-refresh, a link's long-press menu,
  and copying a page title or a breadcrumb.
- **Light only, declared**: `color-scheme: light`, and the head says
  `only light`, so a browser's automatic dark theme leaves the page alone.
  The dormant dark palette is gone.

**Type**
- **No px text sizes.** Three held steps join the scale, `text-micro` (11px),
  `text-meta` (13px) and `text-lead` (17px), and every px size in the
  components moved to its nearest step. Icons and two marks in fixed tiles keep
  px. Small shifts: 13.5px chips and crumbs are 13px, 14.5px is 14px, 16 and
  16.5px titles are 17px, a record's title is `text-h1`.
- **Two weights**, Regular and Demi, the two Avenir Next files. The kit's
  `font-medium` is `font-normal` and `font-bold` `font-semibold`, which is
  what was drawn; display and h1 are 600. The active phone tab is Demi and
  the idle ones Regular (they looked alike).

**Layout**
- **Density follows the pointer**: the denser computer sizes need
  `(min-width: 1024px) and (pointer: fine)`, so an iPad in landscape keeps a
  tablet's. The 44px hit area applies on `(any-pointer: coarse)`, touch
  laptops included.
- **Named breakpoints**: `md` is 761px, where `mobile:` ends (Tailwind's 768px
  left a band); `max-detail:` (1080px), `max-crumbs:` (1100px) and
  `max-glance:` (1180px) replace the components' own widths.

**Cascade and tokens**
- **The kit's component rules are in `@layer components`**: above OpenVue,
  below utilities. A utility class on a kit surface now wins without `!`.
- New tokens `bg-scrim`, `shadow-sheet`, `shadow-float`; `--glass-fill` and
  `--glass-blur` are gone (unused). The sidebar loses a `v-ripple` that did
  nothing.

**Tests**: `test/components/` mounts BottomSheet, DataTable, FilterChips and
MoreActions (Vue Test Utils, happy-dom); guards for focus rings, non-text
contrast, px text, weights and breakpoints.

**To take it**: bump the tag, then:
- **Tests that find a filter chip as a button** find it as a radio:
  `getByRole("radio", { name })` and `toBeChecked()` / `aria-checked`.
  TryggJobb: `e2e/avvik.spec.ts:209`, `e2e/oversikt.spec.ts:93` (check what
  the chip is). customer-portal: `SyncTabChips.vue:22` queries
  `[aria-pressed='true']` inside a FilterChips row: make it
  `[aria-checked='true']`.
- **Tests that focus or press a table row** use its open button:
  `getByRole("button", { name: "Åpne …" })`. Add `openRow` to the app's
  `UI_LABELS` (``name => `Åpne ${name}` ``).
- **An app's own CSS** that restyled a kit surface now wins over the kit
  (the kit's rules are layered); an app's `!` written against the kit can go.
- An app's `md:` moves from 768 to 761px; its own `font-medium`/`font-bold`
  draw as before but are worth moving to the two weights.
- TryggJobb's axe gates pass with this version (160 passed, 2 skipped).

## 0.13.0 — 2026-12-08

Reading text holds its size on a computer, and the root follows the reader's
browser size.

- **The root is 87.5% from 1024px, not 14px.** A px root overrode the text
  size a reader set in their browser (WCAG 1.4.4); a percentage follows it,
  and is 14px at the default. Spacing, controls and headings are as dense as
  in 0.10.0.
- **Text is no longer shrunk with the layout.** 0.10.0 made everything in rem
  an eighth smaller on a computer, text too, so `text-sm` was 12.25px,
  `text-xs` 10.5px, a status pill 10.5px and body text in rem 13px: most of an
  app's text. A new `--type-hold` (8/7 on a computer) brings `text-xs` (12px),
  `text-sm` (14px), `text-caption` (12.5px), `text-body` (15px) and `text-h4`
  (15.5px) back to their tablet size on every screen. Headings, display and
  `text-base` and up still take the density.
- **`body` is `var(--text-body)`**: 15px as before, in rem.
- **Fields and buttons' text is `--control-font-size`**: 15px on a tablet,
  14px on a computer (13px in 0.10.0–0.12.2).
- **The preset's small sizes hold too**: a `Tag` is `--text-xs` (12px, was
  10.5px on a computer) and a small button `--text-sm` (14px, was 12.25px).
- **A text floor**: mixed-case text in the kit is 12px or more, uppercase
  labels 11px or more. The status badge's compact size, a list row's figure
  labels and the skeleton's are `text-xs` (were 11.5px); the page eyebrow, a
  list row's date month and its tag are 11px (were 10px).
  `test/type-scale.spec.ts` guards the floor, the percentage root and the held
  steps.
- `DataTable`'s cells and `SidebarMenu`'s items say `text-sm` only: the
  `lg:text-base` that kept them at 14px on a computer is no longer needed.

**To take it**: bump the tag. Text in `text-sm` and `text-xs` grows on a
computer and pages get a little longer; look at the dense ones (tables, the
dashboard's charts, chips) for text that no longer fits a fixed height.
- **customer-portal**: the browser suite reads rem off the root (`rem()`), so
  it holds; tests that measured a `text-sm`/`text-xs` box in px on a computer
  will see the new size.
- **utleie**: its own `html { font-size: 14px }` (`apps/web/src/styles/styles.css`)
  overrides the kit at every width, so below 1024px its small text stays
  shrunk. Drop it, or make it 87.5%, and let the kit decide.
- **trygg-jobb**: nothing besides the bump; its axe gates pass with this
  version (150 passed).
- Every app: a `text-[Npx]` of its own stays the same size; move small ones
  to `text-xs`/`text-caption`.

## 0.12.2 — 2026-12-08

**Fix**
- **A key-figure card's label wraps instead of being cut off.** Two cards
  across a phone left «Manglende kompetanse» as «Manglen…» and «Åpne
  vedlikeholdsoppgaver» as «Åpne vedlik…» (TryggJobb's comparison with its old
  app, which wrapped them). The label now takes a second line when it needs
  one; the figure and the sub-line still truncate. Nothing to change in an app.

## 0.12.1 — 2026-12-08

**Fix**
- **A key-figure card is a valid description list again.** 0.12.0 wrapped each
  card's `<dt>` and `<dd>` in a second `<div>`, so a screen reader lost the
  pairing of label and figure, and axe failed it (definition-list, dlitem):
  TryggJobb's accessibility gates caught it on nine pages. The `<dt>` and
  `<dd>`s are the card's own children again, and the icon's square sits inside
  the `<dt>`, placed in the card's left padding. The card looks as in 0.12.0.
  Nothing to change in an app.

## 0.12.0 — 2026-12-08

TryggJobb's figure cards, for every app (Edward preferred them to the tinted
cards of 0.10.0), and a colour dot on the filter chips.

- **`DetailGlance variant="cards"` draws TryggJobb's cards**: a white card,
  the icon in a 40px square tinted by its tone, the figure large with its
  label under it, and the `#sub` line last. Only the square and the icon carry
  the tone; the card no longer tints. Two across on a phone, one row on a
  computer, as before. The label still comes first in the markup, so a screen
  reader reads «Feilet, 2».
- **`FilterChips` options take a `color`**: a dot of a category's own colour
  before its label («HMS», «Miljø»), as TryggJobb's avvik and årshjul show
  them. The lit chip stays graphite. A new `aria-label` prop names the row as
  a group, for a page with two rows of chips.
- `GLANCE_CARD_CLASS` (internal) is now `GLANCE_TILE_CLASS`.

**To take it**: bump the tag. A page with `variant="cards"` changes look on
its own; give each figure an `icon`, since a card without one is just a
number. A page that drew its own coloured chips can pass `color` to
`FilterChips` instead.

## 0.11.1 — 2026-12-08

**Fix**

- **`ConfirmDialog` fits a phone.** It was 28rem wide at every width, wider
  than a 390px phone; from 640px down it is 95% of the screen, as the apps'
  own dialogs are. Its «Avbryt» says `variant="text"`, not the older boolean
  `text`, which can render at a different height beside a button on the other
  spelling. Both were found by the portal's responsive gate
  (`test/frontend/responsive-anti-patterns.spec.ts`), which also reads the kit.

**To take it**: bump the tag. Nothing else.

## 0.11.0 — 2026-12-08

The phone's chrome, as Edward chose it from mock-ups on the portal's pages.

- **The record's nav bar** (`DetailNavBar`): a round «‹» in the list bar's
  style, named «Tilbake til …» for a screen reader, in place of «‹ Maskiner»;
  once the title scrolls under the bar it shows beside the «‹», left-aligned,
  with the whole middle to itself. An icon-only button in it (a page's camera,
  its «⋯») takes the same round outlined shape. A flow page's list bar has the
  same «‹».
- **The action bar floats like the dock** (`MobileActionBar`): 12px in from
  the edges and above the safe area, rounded. `--action-bar-clearance` grows to
  match.
- **`MobilePrimaryAction`**: a list's "add one" action, floating above the
  dock with its label, folding to its «+» while the page scrolls down. Phone
  only; place it last in the page.
- **`MoreActions`**: a round «⋯» that opens a page's other actions as a menu,
  for the list bar's `#mobile-actions` or a record's `#mobile-nav`.
- **The bottom bars' surface** stays frosted (90% paper, blurred), and turns
  solid where the browser has no `backdrop-filter` or the reader asked for
  less transparency. Its shadow falls on every side, now that the bars float.
- **Two words** in `UiLabels`: `moreActions` and `backTo(page)`.

**To take it**: bump the tag and give `UiLabels` its two new words (an app
that types its labels as `UiLabels` will not compile without them). Then, page
by page on a phone:
- a list page's round primary in `#mobile-actions` becomes
  `<MobilePrimaryAction :label … @click>` at the end of the page, and its other
  round buttons become `<MoreActions :items>` in `#mobile-actions`;
- a record page's icon buttons in `#mobile-nav` go into its «⋯», keeping at
  most one icon beside it.
A page that changes nothing still works: its buttons keep their places, in
the new round shape.

![Lists on a phone: the floating «Legg til maskin», folded while scrolling down](changelog/0.11.0-lists.png)

![Records on a phone: the round «‹», the title beside it, the floating action bar](changelog/0.11.0-records.png)

![«⋯» on partner Kunder and Mine ordrer](changelog/0.11.0-more-actions.png)

## 0.10.0 — 2026-12-08

A computer gets a desk tool's density: what TryggJobb and the portal agreed
on when they met in the middle (TryggJobb #87).

- **The root size is 14px from 1024px wide.** Everything the kit and OpenVue
  size in rem is an eighth smaller together: text, spacing, fields and
  buttons (40 → 35px), headings (a page title 24 → 21px). A phone and a
  tablet keep 16px. Colours, corners and shadows do not change.
- **A list's toolbar is denser than a form.** In `ListToolbar` (and so in
  `DataTable`'s row above its list), the filter chips, the search, the filter
  selects and the buttons are 32px tall on a computer, as TryggJobb's are, set
  by the new `--toolbar-control-height`. 40px on a tablet, as before.
- **What should stay 14px does.** `DataTable`'s cells and `SidebarMenu`'s
  items say `lg:text-base`, so a table and the menu read as before. A
  `DataTable` column heading stays on one line.
- **A page's actions are one size on every page.** The buttons in
  `PageLayout`'s header and in `DetailPageLayout`'s side column or title row
  are drawn at the form size (35px on a computer, 40px on a tablet), whatever
  `size` the page passed. In the portal they were 31, 33, 35 or 37px
  depending on the page. A phone is unchanged: there the actions are icons in
  the nav bar.
- **`DetailGlance variant="cards"`**: the figures as cards, as TryggJobb's
  summaries, for a status or statistics page. A figure with a status `tone`
  tints its card; a neutral one is a plain card. Two across on a phone, one
  row on a computer. The strip stays the default and stays the rule under a
  record's title.
- **Words keep their spacing on Linux.** `text-rendering: geometricPrecision`
  is in the theme, on `html` and on buttons and fields, which Chromium resets.
  Apps may drop their own rule.

**To take it**: bump the tag and look at the app on a computer. An app that
already sets `html { font-size: 14px }` from 1024px (TryggJobb) can drop the
rule; one that sets it at every width (Utleiepark) keeps its own. A local
override that put text back to 14px under the smaller root (TryggJobb's
sidebar items and list tables) is now the kit's own and can go. A page that
sets `--filter-chip-height` beside a toolbar of its own can read
`var(--toolbar-control-height)` instead. An app's own button sizes (the
portal's `theme-instrument.css`) no longer reach a page's actions; drop them
so the rest of the page matches. `size="small"` on a page action can go.

![The portal's Mine ordrer before and after, on a 1440px screen](changelog/0.10.0-mine-ordrer.png)

![The portal's Synk before and after: the summary as cards, one size for the actions](changelog/0.10.0-synk.png)

## 0.9.3 — 2026-12-08

- **Small and large fields keep their own size on a desktop.** The desktop
  rule that gives a field 15px text on a 24px line (0.6.0, "Control density")
  also caught `size="small"` and `size="large"`: InputText, Textarea, Select,
  MultiSelect and the InputText inside InputNumber, DatePicker and
  AutoComplete. A small filter field in a table header grew from 27px to 30px
  and cut off its placeholder (Utleiepark's Maskinpark). The rule now applies
  to the default size only, as it always did for buttons. Nothing to change
  in an app; a small field looks as it did before 0.6.0.
- **The design site** (`docs/`, design.aadalen.cloud): the profile, the
  tokens and every component live, with the guidelines from the components'
  own comments. No change for the apps.
- **`profil/apps.json` gains `design`**, the site's own identity: the red Å
  on white.

## 0.9.2 — 2026-12-07

The rest of what the design site's demos found.

- **`DetailTracker` type-checks as apps write it.** `aria-label="…"` on the
  component is read by vue-tsc as the HTML attribute, so the required
  `ariaLabel` prop was reported missing (Utleiepark and TryggJobb check with
  vue-tsc). The prop is optional in the type now; Vue passes `aria-label` to
  it as before, so nothing changes at run time. Still always give it.
  `test/fixtures/DetailTrackerUsage.vue` keeps it checked.
- **`OptionPickerSheet` takes `clearable`.** A single-choice picker could not
  go back to "nothing chosen": its Clear button only existed beside Apply in
  multi mode. With `clearable`, a single picker shows Clear while something
  is chosen, which sets the selection to `""`. Off by default, for a choice
  that always has a value (a sort order, the language).
- **The shell's default is the ink sidebar.** `AppShellLayout` and
  `SidebarMenu` defaulted to `colorful` (petrol), whose links, headings and
  group toggles were the muted text grey on petrol, barely legible. Every app
  passes `mode="ink"`; that is the default now, and `colorful` uses white at
  60–75 % like ink. An external link in `white` mode no longer turns white on
  a petrol hover.
- **`DetailGlance` straight in `PageLayout` takes the layout's gap only.**
  It kept its own `mt-5` on top of the gap (TryggJobb's Årshjul, Sjekklister
  and Revisjoner). Under a record page's title it keeps it. `PageLayout`'s
  root has the class `aadalen-page-stack` for this.

**To take it**: bump the tag. An app that passed no `mode` gets the ink
sidebar. A filter that uses `OptionPickerSheet` for a single choice may add
`clearable` and drop its own "all" option.

## 0.9.1 — 2026-12-07

**Fix**

- **`FormField`'s error is no longer an assertive alert.** OpenVue's Message is
  `role="alert"`, so a refused form with five errors announced all five at
  once, interrupting each other. The form should move focus to its first
  invalid field instead, which reads its error through `aria-describedby`.
  Found by TryggJobb's UX audit.
- **Text buttons and links are petrol again.** Aura declares the text and
  link variants' colours under `colorScheme.light`, so the preset's values at
  `root` were silently discarded: «Avbryt» (`severity="secondary" text`) was
  Aura's muted grey with a canvas hover, and links were `accent`, not
  `accent-strong`. They now sit where Aura declares them.
- **Danger is the dulled status red.** `severity="danger"` buttons (filled,
  outlined, text), and so `ConfirmDialog`'s `danger`, took Aura's bright
  `{red.500}`; they now use `--color-status-danger-*`, as Tag and Callout do.
- **`Message` speaks the status pairs.** Its info, success, warn and error
  were Aura's cyan, lime, yellow and its own reds; they are now the kit's
  `status-*` pairs, so a form's message matches its Tag and Callout.
- **An off `ToggleSwitch` is visible.** Its track was a border grey, about
  1.1:1 on white; it is now 3.2:1, over the 3:1 a control needs.
- **`ConfirmDialog` is a bottom sheet on a phone**, as theme.css meant: the
  rule looked for OpenVue's `.p-confirmdialog`, and the kit's dialog is a
  plain `Dialog` (now `.aadalen-confirm-dialog`).
- **«Logg ut» in `MoreScreen` is the status red**, not `brand-red`, which is
  the logo's alone.
- **`CompactSearch`'s button at the end of the field** is named «Tøm søket»
  or «Lukk» (`clearSearch` / `close`) after what it does, not «Søk».
- Two stale comments (`ListRowCard`'s `tone`, portal names in
  `filter-chips-visibility.ts`).

Found while building the design site's demos.

**To take it**: bump the tag. A form that relied on the error being announced
should focus its first invalid field on a refused submit (TryggJobb's
`useForm` does). An app that styled around the grey «Avbryt» or the bright
danger red can drop that.

## 0.9.0 — 2026-12-07

Fixes TryggJobb found by adopting the kit, and three of its parts made shared.

**Fixes**

- **Light only, said out loud.** `@aadalen/ui/preset` exports
  `lisaThemeOptions` (`darkModeSelector: ".aadalen-dark"`, the `openvue`
  cascade layer). The README's example passed the preset alone, so OpenVue
  followed the system's dark mode and the kit's fields, checkboxes and
  dividers turned black on a light page (TryggJobb's sign-in, on a Windows in
  dark mode).
- **Sidebar section headings are readable.** On the ink sidebar they were
  white at 40 %, 3.8:1 at 11px, under WCAG AA's 4.5:1; now white at 60 %, 7.0:1.
- **The phone's tab dock fits six.** Past four tabs the buttons lose their own
  side padding (the active pill keeps its padding). TryggJobb's six nb labels
  needed 362px of a 334px dock at 360px, and now need 294px.
- **The source checks under `noUncheckedIndexedAccess`**, which the kit's own
  tsconfig now turns on: an app with that option no longer sees seven errors
  in `BottomSheet`, `DataTable`, `SidebarMenu` and `data-table-filters`.

**New**

- **`FormField`**: a label, the control, a hint and the error, wired for
  assistive technology. The slot hands the control `describedBy`, `invalid`
  and `labelId`, the last for OpenVue's Select, which `<label for>` cannot
  name. `formFieldIds` and `formFieldDescribedBy` are the logic.
- **`ConfirmDialog`**: the question before something hard to take back. The
  action's own name is on its button, red with `danger`, and Cancel is beside
  it. The page runs the action on `@confirm` with `loading`, closes the dialog
  on success, and hands a failure back as `error`, which shows in the dialog.
- **Key figures on `DetailGlanceItem`**: `icon` and `tone` (a
  `DetailStatusTone` or `"accent"`) put a coloured icon before the label, and
  `value` takes a number. A page's key figures are a `DetailGlance` under the
  title, the strip the portal's competence page draws, never a row of boxed
  tiles, and they never double as filters.
- **`UI_LABELS.cancel`** ("Cancel" until the app translates it).

**To take it**

- Every app: pass the options:
  `app.use(OpenVue, { theme: { preset, options: lisaThemeOptions } })`. The
  portal (`.my-app-dark`) and Utleiepark (`.utleie-mork`) are already light
  only and may keep their own selector. Add `cancel` to the app's `UI_LABELS`.
- TryggJobb:
  - delete its own `FormField` and `BekreftDialog` and take the kit's
    (`tittel`/`bekreft`/`farlig`/`laster`/`feil` become
    `header`/`confirmLabel`/`danger`/`loading`/`error`, and `v-model:synlig`
    becomes `v-model:visible`);
  - replace `Nokkeltall` with `DetailGlance` and `DetailGlanceItem`'s `icon`
    and `tone`;
  - delete the two patches in `style.css` (the tab dock, the sidebar heading);
  - stop `scripts/typecheck-client.mjs` filtering the kit's errors.
- Utleiepark: `KpiKort` may move to `DetailGlance` the same way. Its link
  and button cards are a choice the strip does not make.

## 0.8.0 — 2026-12-07

Each app recognisable at a glance, all of them one family: the same Å
symbol on the app's own ground, its own name in the tab.

- **`profil/apps.json`**: every app's names, description, language, audience
  and ground (portal red, Utleiepark the portal's petrol #12505F, TryggJobb
  orange, the handbook graphite, Filmstudio light grey). A ground is a
  colour of the profile, or a hex with a `groundNote` saying why.
- **`icons/<app>/`**, generated by `pnpm icons` from that and
  `logo/aadalen-symbol.png` (the portal's favicon source, a raster until the
  vector comes): favicons, home-screen icons (round and maskable) and a link
  preview card.
- **`aadalenHead(id)`** in `@aadalen/ui/vite`: writes `<html lang>`,
  `<title>`, the icons, manifest, theme colour, `noindex` (internal apps) and
  Open Graph tags into `index.html`, and emits the files. `headTags(id)` for
  VitePress.
- **`@aadalen/ui/title`** (also from the root): `installDocumentTitle`,
  `useDocumentTitle`, `untitledRoutes`. Tabs read «Page — App», with
  `[dev] ` in front outside production; a dev host is also marked `noindex`.

**To take it:** add `aadalenHead("<id>")` to `vite.config.ts`, take
`<title>`, icon links, manifest, theme colour and description out of
`index.html`, and delete the app's own icon files; call
`installDocumentTitle(router, { appName })` where the router is made; give
every page a title and add `expect(untitledRoutes(routes)).toEqual([])` to the
router's test. Nothing in the components changed.

## 0.7.0 — 2026-12-04

- **The list row has no status rail.** `ListRowCard` loses the coloured strip
  on its left edge and its `tone` prop; `listRowRail` and `ListRowTone` are no
  longer exported. The badge in `#status` is the status: the rail repeated it
  in the same colour and said nothing more. A row whose rail was its only
  signal needs a badge of its own (the portal's warehouse shelf did).
- **The list toolbar stays on one row where it fits.** The search is no longer
  a fixed 28rem: it takes what the filters leave, between 15rem and 28rem.
  Three chips and a select now keep their search beside them (it used to wrap
  with 20px to spare); a page with one filter still gets the full 28rem. A
  long chip row still wraps inside its own column, and the end of the row
  still drops under the filters when it cannot fit at all.
- **The selected filter chip is graphite** (`--color-graphite`, the profile
  manual's #2D2C2C), a little softer and warmer than the sidebar's ink.

**To take it:** remove `tone` from every `<ListRowCard>` and any code that
only computed it; drop imports of `listRowRail` / `ListRowTone`; update tests
that look for `[data-list-row-rail]`.

## 0.6.0 — 2026-12-04

A density and polish pass on the desktop. Colours, typeface, the sidebar and
the shape of buttons are unchanged.

- **Control density.** On a desktop, fields, selects, buttons and the filter
  chips in a list toolbar are all 40px tall with 15px text (they were 46, 46,
  42 and 46, with 16px in an input and 15px in a select). A phone keeps its
  touch sizes: 46px fields, 42px buttons. The preset reads two variables,
  `--control-padding-y` and `--button-padding-y`, and `--control-height` is
  the result; an app with its own density (Utleiepark) can set them.
- **Badges.** `DetailStatusBadge` is 22px (was 25) and 20px in `sm` (was 21);
  the Tag is 22px (was 26).
- **Corners and shadow.** Cards 14px (was 18), controls 10px (was 12); the card
  shadow is a hairline, so a card is set apart by its border.
- **Figures are not mono.** `font-mono` is for identifiers only: serial
  numbers, order and booking references, system keys. Dates, times, prices,
  quantities and counts are Avenir Next with `tabular-nums`. `DetailFact`
  sets its value in tabular figures unless `mono` is passed.

**To take it:** drop `font-mono` / the `mono` prop from dates and figures (use
`tabular-nums`); update tests that pin 46px controls, 25px badges or the old
radii. In the font declaration, `ascent-override: 84%; descent-override: 16%`
centres Avenir Next in its line (the web files sit about 0.08em high); see the
portal's `apps/web/src/styles.css`.

## 0.5.0 — 2026-12-04

- `SidebarMenu`: a menu item takes a `badge` (a number or short text), shown
  as a count at the end of the link, as the open items behind it. A zero or an
  empty value shows nothing. For Utleiepark's menu, which counts machines,
  open On/Off tasks and insurance cases.
- `NotificationsHost`: two type errors that only `vue-tsc` sees (the watched
  list's previous value, and OpenVue's `ToastEvent` on close). No change in
  behaviour.
- `pnpm typecheck` runs `vue-tsc`, so the `.vue` files are checked as well as
  the `.ts`. An app that runs `vue-tsc` (Utleiepark) checks the kit's source
  too, and found the two errors above.

**To take it:** nothing required. Pass `badge` on a `SidebarMenuItem` to show
a count.

## 0.4.0 — 2026-12-04

The look is 0.2.0's again, in Avenir Next. This replaces 0.3.0, which no app
shipped.

- Typeface: `font-sans` and `font-display` are Avenir Next, as on aadalen.no
  (profile manual p. 14) and in the logo, under the family name
  "Aadalen Avenir". It is a licensed face, so **the files are not in this
  public package**: the app serves them itself, declared as the website does
  (Regular for weights up to 500, Demi from 600). `font-mono` stays JetBrains
  Mono.
- ws#130: the Tag severities now arrive (they were overwritten by Aura's own
  colours) and `status-ok-fg` meets AA.
- Fitted to Avenir Next at 320px: the nav bar's back label gets 4px more room
  beside the title, and buttons in `MobileActionBar` get 12px side padding.

**To take it:** serve the two Avenir Next files as "Aadalen Avenir" (see the
portal's `apps/web/src/styles.css`), keep `@fontsource/jetbrains-mono`, drop
Archivo and Hanken Grotesk, and set `text-rendering: geometricPrecision` on
`html` so Linux renderers space the glyphs by their true advances.

## 0.3.0 — 2026-12-04 (withdrawn)

Re-themed the kit around the profile manual: petrol sidebar with a white pill
logo, pill-shaped buttons, Montserrat, new neutrals and an orange `cta`
button. It over-read the manual. Page 14, the manual's page for the web, shows
the rounded-rectangle buttons the apps already had (the pills on p. 10 are
tags and labels); the dark sidebar with the red pill was already one of the
manual's own variants (p. 4); and the manual's web section was drawn from the
existing portal, so the typeface was the change it asked for. 0.4.0 undoes all
of it. The tag stays, so the history is honest; do not pin it.

## 0.2.0 — 2026-12-04

The kit moves from PrimeVue to **OpenVue 1.2**, the MIT-licensed fork of
PrimeVue 4.5.5. PrimeVue's next major is no longer MIT; OpenVue keeps the same
components, `p-` classes, `--p-` variables, presets and plugin options, so
nothing an app shows changes.

- Peers: `openvue` ^1.2 and `@openvue/themes` ^1.2 replace `primevue` and
  `@primeuix/themes`. `@aadalen/ui/vite` lists `openvue/*` modules.
- `@aadalen/ui/preset` builds on `@openvue/themes/aura`.

**To take it:** migrate the app too, in the same change. Run
`npx @openvue/migrate . --mode files-only` in the app; swap `primevue`,
`@primeuix/themes`, `@primevue/auto-import-resolver` and `primeicons` for
`openvue`, `@openvue/themes`, `@openvue/auto-import-resolver` and
`@openvue/openicons` (import `@openvue/openicons/primeicons.css`, which keeps
every `pi pi-*` class); rename the CSS layer `primevue` to `openvue`. Keep
`tailwindcss-primeui`: OpenVue kept the `--p-` prefix it reads. Then pin this
tag.

## 0.1.0 — 2026-12-04

The kit moves out of the customer portal. Nothing an app shows changes.

- `src/`: the portal's `packages/ui` as of `customer-portal@39174a7b`, with two
  exceptions. `createAppQueryClient` stays in the portal: it is the portal's
  query client, built on `@aadalen/domain-helpers`. `SidebarMenu`'s two
  optional props get an explicit `undefined` default (lint only; same
  behaviour).
- The Vue stack moves from `dependencies` to optional `peerDependencies`, so an
  app has one copy of each: list `vue`, `vue-router`, `primevue`,
  `@primeuix/themes` and `@tanstack/vue-table` in the app.
- New export `@aadalen/ui/notifications`: the toast store (`notifyError` …)
  without the components, for code that runs outside Vite (the portal's query
  client and its node-environment specs). The same module the root export
  re-exports, so both reach one store.
- New export `@aadalen/ui/vite`: the `optimizeDeps` a Vite app needs (exclude
  the kit, include the modules it imports). `test/vite.spec.ts` keeps the list
  equal to the kit's imports.
- New: `profil/` (the manual's colours, typefaces and logo rules, as
  `tokens.json` and generated `tokens.css`) and `logo/aadalen-pille.svg`. Not
  used by `src/` yet.

**To take it:** replace the workspace `@aadalen/ui` with
`github:Adalen-Truck/aadalen-design#v0.1.0`, point Tailwind's `@source` at
`node_modules/@aadalen/ui/src`, and merge `@aadalen/ui/vite`'s
`aadalenUiOptimizeDeps` into Vite's `optimizeDeps` (the app's and any Vitest
browser config's).
