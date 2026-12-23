---
title: Buttons and fields
description: The buttons, fields, pickers and small parts every Ådalen app uses, in Ådalen's look, and the few rules for using them.
---

<script setup>
import ControlsDensity from "./demos/ControlsDensity.vue";
import ControlsButtons from "./demos/ControlsButtons.vue";
import ControlsText from "./demos/ControlsText.vue";
import ControlsChoices from "./demos/ControlsChoices.vue";
import ControlsToggles from "./demos/ControlsToggles.vue";
import ControlsTags from "./demos/ControlsTags.vue";
import ControlsMessages from "./demos/ControlsMessages.vue";
import ControlsTabs from "./demos/ControlsTabs.vue";
import ControlsPopover from "./demos/ControlsPopover.vue";
import ControlsDialog from "./demos/ControlsDialog.vue";
import ControlsButtonGroup from "./demos/ControlsButtonGroup.vue";
import ControlsPassword from "./demos/ControlsPassword.vue";
import ControlsIconField from "./demos/ControlsIconField.vue";
import ControlsAutoComplete from "./demos/ControlsAutoComplete.vue";
import ControlsListbox from "./demos/ControlsListbox.vue";
import ControlsSelectButton from "./demos/ControlsSelectButton.vue";
import ControlsBadges from "./demos/ControlsBadges.vue";
import ControlsMenu from "./demos/ControlsMenu.vue";
import ControlsDrawer from "./demos/ControlsDrawer.vue";
</script>

The everyday parts of every app: buttons, text fields, pickers, tags. They
all share one height, one corner and one action colour, petrol.

How to put them together into a form, with labels and errors, is on
[Forms and dialogs](../components/forms.html).

## One look for all of them

<Demo surface="paper">
  <ControlsDensity />
</Demo>

A search field, a select, a date and two buttons in one row: the same height,
the same rounded corners, the same edge.

**Rules**
- Every field and button is the same height, so a row of them lines up. On a
  phone they grow a little, for the thumb.
- Petrol is the action colour. Red is the logo's, never a button's colour
  for drawing the eye.
- The look comes from the kit. Never give one control its own height,
  corners or colour.

::: details For developers

The kit does not wrap these parts. An app imports them from OpenVue
(`import Button from "openvue/button"`), and the kit's preset gives them
Ådalen's look. OpenVue is the MIT fork of PrimeVue 4.5.5, so the
[PrimeVue 4 documentation](https://v4.primevue.org/) is the full API of
everything on this page.

This page and [Tables, photos and progress](./display.html) are the whole
list: an OpenVue component that is on neither is not used yet, and
`primitives.js` in the kit says which ones are replaced by a kit component
instead. The import check that enforces it is step 8 of
[Getting started](./install.html#_8-turn-on-the-import-check).

```ts
import { LisaPreset, lisaThemeOptions } from "@aadalen/ui/preset";
```

| | What the preset sets |
| --- | --- |
| Height | 2.5rem: 35px on a computer (from 1024px, where the root is 87.5%), 40px on a tablet; 46px fields and 42px buttons on a phone (≤760px), from `--control-padding-y` and `--button-padding-y` in `theme.css`. In a list's toolbar on a computer, 32px (`--toolbar-control-height`) |
| Text | 15px; 16px in fields on a phone, so iOS does not zoom on focus |
| Corners | `--radius-control` (10px) |
| Primary | `--color-accent`, darker on hover and press |
| Field edge | `--color-border-strong`: an empty field's outline is all that shows it is a field |
| Focus | A field: petrol edge with a soft halo. Anything else: a 2px petrol outline |
| Colour scheme | Light only, so a phone in dark mode does not turn the fields black |

Change the look in `src/preset.ts` or `theme.css`, where every app gets it,
never with classes at the call site. And never a palette class
(`bg-red-500`): the tokens are the vocabulary.

<<< ./demos/ControlsDensity.vue

:::

## Button

<Demo surface="paper">
  <ControlsButtons />
</Demo>

Petrol for the main action, grey for a second one, outlined for an action on
a card, petrol text for a quiet one. Press «Send tilbud» to see it working.

**When to use**
- Petrol: the one main action, «Opprett serviceordre».
- Grey or outlined: the others, «Lagre utkast», «Rediger».
- Text: a quiet way out, «Avbryt».

**Rules**
- One petrol button per form or dialog.
- Name a button for what it does: «Send tilbud», never «OK» or «Ja».
- Red only for destroying something: «Slett».
- A button with only an icon still has a name for screen readers.
- While the action runs, the button spins and cannot be pressed twice.

::: danger Don't
Make a main action red, or use red to draw the eye. Red is the logo's.
:::

::: details For developers

```ts
import Button from "openvue/button";
```

| Prop | What it does |
| --- | --- |
| `label`, `icon` | The text; a PrimeIcons class (`pi pi-plus`), right of the label with `icon-pos="right"` |
| `severity` | None for petrol; `secondary` for grey; `danger` for the muted status red |
| `variant` | `outlined`: a white button with a hairline edge; `text`: an inline petrol action; `link`: a link. Never the boolean `outlined` / `text` props: they draw at a different height |
| `size` | `small` in a card's header or a table row; `large` is rare |
| `loading` | Spins the icon and blocks a second press |

An icon-only button needs an `aria-label`. On a touch screen every small and
icon-only button gets a 44px hit area by itself (`theme.css`, `.tap-target`).
A text button is petrol, `secondary` too; only `danger` turns it red.
[PrimeVue: Button](https://v4.primevue.org/button/).

<<< ./demos/ControlsButtons.vue

:::

## ButtonGroup

<Demo surface="paper">
  <ControlsButtonGroup />
</Demo>

A few buttons that each do something different with the same thing, side by
side as one block.

**When to use**
- Several actions on one document or record: «Skriv ut», «Last ned PDF»,
  «Send på e-post».

**Rules**
- Each button does something. To pick one of a few options, use
  [SelectButton](#selectbutton).
- Every button in a group has the same look, grey or outlined.
- At most four. More go behind a [Menu](#menu).

::: details For developers

```ts
import ButtonGroup from "openvue/buttongroup";
```

Wrap the `Button`s, and give the group `role="group"` and an `aria-label`
that says what its buttons act on.
[PrimeVue: Button, group](https://v4.primevue.org/button/#group).

<<< ./demos/ControlsButtonGroup.vue

:::

## Text and number fields

<Demo surface="paper">
  <ControlsText />
</Demo>

A line of text, a number, an amount in kroner, a longer note.

**Rules**
- Numbers and amounts are written the Norwegian way as the reader types:
  «4 950,00 kr».
- An order number or a serial number is set in the code face; an amount or
  a count never is.
- A field that cannot be changed is greyed out, with a line saying why.
- A long note grows with what is typed.

::: details For developers

```ts
import InputText from "openvue/inputtext";
import InputNumber from "openvue/inputnumber";
import Textarea from "openvue/textarea";
```

| Prop | What it does |
| --- | --- |
| `locale="nb-NO"` | On `InputNumber`: Norwegian digits and decimals |
| `mode="currency" currency="NOK"` | On `InputNumber`: an amount in kroner |
| `auto-resize` | On `Textarea`: grows with the text |
| `class="font-mono"` | On an identifier; an amount takes `tabular-nums` instead |

`InputNumber` takes the field's id as `input-id`.
[InputText](https://v4.primevue.org/inputtext/) ·
[InputNumber](https://v4.primevue.org/inputnumber/) ·
[Textarea](https://v4.primevue.org/textarea/).

<<< ./demos/ControlsText.vue

:::

## Password

<Demo surface="paper">
  <ControlsPassword />
</Demo>

A field for a password, with an eye to show what was typed.

**Rules**
- On a sign-in form, no strength meter: the password already exists.
- When a password is chosen, the rules for it are written under the field
  before anyone types, not only after a wrong try.
- Never stop the browser or a password manager from filling it in.

::: details For developers

```ts
import Password from "openvue/password";
```

| Prop | What it does |
| --- | --- |
| `toggle-mask` | The eye that shows the password |
| `:feedback="false"` | No strength meter: always on sign-in |
| `input-id` | The field's id, for its `<label for>` |
| `autocomplete` | `current-password` to sign in, `new-password` to choose one |

[PrimeVue: Password](https://v4.primevue.org/password/).

<<< ./demos/ControlsPassword.vue

:::

## IconField

<Demo surface="paper">
  <ControlsIconField />
</Demo>

A text field with an icon inside it, such as the magnifying glass of a
search.

**Rules**
- The icon says what the field is for; it is never the only thing that
  says it. The field still has its label.
- The search above a list is the [List toolbar](../components/filters.html#list-toolbar)'s;
  use this for a search of its own, in a dialog or a form.

::: details For developers

```ts
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
```

`IconField` wraps an `InputText` (or another field); `InputIcon` before the
field puts the icon on the left, after it on the right. The icon is a
PrimeIcons class on `InputIcon`.
[PrimeVue: IconField](https://v4.primevue.org/iconfield/).

<<< ./demos/ControlsIconField.vue

:::

## Select and DatePicker

<Demo surface="paper">
  <ControlsChoices />
</Demo>

Pick one from a list, pick several, pick a date or a period.

**Rules**
- Dates are written «dd.mm.åååå», with the calendar icon inside the field.
- A period, such as a rental, is one field with a start and an end.
- When several can be chosen, the choices show as small chips in the field.
- The chosen option and day are pale petrol.

::: details For developers

```ts
import Select from "openvue/select";
import MultiSelect from "openvue/multiselect";
import DatePicker from "openvue/datepicker";
```

| Prop | What it does |
| --- | --- |
| `display="chip"` | On `MultiSelect`: the choices as chips |
| `date-format="dd.mm.yy"` | On `DatePicker`: a Norwegian date |
| `icon-display="input"` with `show-icon` | The calendar icon inside the field |
| `selection-mode="range"` | Picks a period |

`Select` and `MultiSelect` are not an `<input>`: name them with
`aria-labelledby` (FormField's `labelId`). `DatePicker` and `MultiSelect` take
the field's id as `input-id`.
[Select](https://v4.primevue.org/select/) ·
[MultiSelect](https://v4.primevue.org/multiselect/) ·
[DatePicker](https://v4.primevue.org/datepicker/).

<<< ./demos/ControlsChoices.vue

:::

## AutoComplete

<Demo surface="paper">
  <ControlsAutoComplete />
</Demo>

A field that suggests as the reader types: a customer, a machine, a part
out of thousands.

**When to use**
- Picking one out of more than can be scrolled through, usually found on the
  server: «Kunde», «Varenummer».

**Rules**
- Under about ten options, use a Select.
- A suggestion shows enough to tell two alike apart: the customer's town,
  the machine's serial number.
- Something chosen from the list is a choice, not free text: if nothing
  matches, the field says so.

::: details For developers

```ts
import AutoComplete from "openvue/autocomplete";
```

| Prop | What it does |
| --- | --- |
| `:suggestions` and `@complete` | The list to show, and the event that asks for it (`event.query`) |
| `option-label` | The field of an object that is shown once chosen |
| `:delay` | Waits this long after the last key before asking; 300 for the server |
| `fluid`, `input-id` | Full width; the field's id for its label |
| `#option` | One suggestion: the name, and a second line that tells it apart |

[PrimeVue: AutoComplete](https://v4.primevue.org/autocomplete/).

<<< ./demos/ControlsAutoComplete.vue

:::

## Listbox

<Demo surface="paper">
  <ControlsListbox />
</Demo>

A list that is always open, with its own search, to pick one in a dialog.

**When to use**
- Inside a dialog that exists to pick one thing: «Flytt til maskin».

**Rules**
- On a page or in a form, a Select or an AutoComplete takes less room.
- The chosen one is pale petrol, like a chosen option in a Select.
- Show a few rows and let the list scroll; never the whole register.

::: details For developers

```ts
import Listbox from "openvue/listbox";
```

| Prop | What it does |
| --- | --- |
| `:options`, `option-label`, `option-value` | As on `Select` |
| `filter` | The search above the list |
| `list-style` | Its height: `max-height: 14rem` |
| `aria-labelledby` | Its name, from the label above it |

[PrimeVue: Listbox](https://v4.primevue.org/listbox/).

<<< ./demos/ControlsListbox.vue

:::

## SelectButton

<Demo surface="paper">
  <ControlsSelectButton />
</Demo>

Two to four options side by side, one of them chosen: a choice in a form
that the reader sees whole.

**When to use**
- A short choice that matters to the form: «Kan vente», «Denne uka»,
  «Står stille»; «Signer her» or «Send til kunden».

**Rules**
- To filter a list, use [Filter chips](../components/filters.html#filter-chips).
- Two to four short options. More go in a Select.
- One is always chosen: the form starts with the usual one.
- The chosen option is a white chip with the control edge on a grey track,
  its word in ink, the others grey: the choice must read at a glance. Not the
  accent: that reads as a primary button.

::: details For developers

```ts
import SelectButton from "openvue/selectbutton";
```

| Prop | What it does |
| --- | --- |
| `:options`, `option-label`, `option-value` | As on `Select` |
| `:allow-empty="false"` | Pressing the chosen option does not clear it: always |
| `aria-labelledby` or `aria-label` | Its name: the group has no `<label>` |

[PrimeVue: SelectButton](https://v4.primevue.org/selectbutton/).

<<< ./demos/ControlsSelectButton.vue

:::

## Checkbox, radio button and toggle

<Demo surface="paper">
  <ControlsToggles />
</Demo>

Checkboxes for several, radio buttons for one of a few, a toggle for
something on or off.

**Rules**
- Checked and on are petrol.
- An off toggle stays clearly visible, in grey.
- Each one has its own label, which can be pressed too.
- A group has a heading that says what it is about: «Utstyr», «Drivstoff».

::: details For developers

```ts
import Checkbox from "openvue/checkbox";
import RadioButton from "openvue/radiobutton";
import ToggleSwitch from "openvue/toggleswitch";
```

Each takes an `input-id` for its own `<label for>`. A group sits in a
`<fieldset>` with a `<legend>`, or is wired with `formFieldIds` (see
[FormField](../components/forms.html#formfield)).
[Checkbox](https://v4.primevue.org/checkbox/) ·
[RadioButton](https://v4.primevue.org/radiobutton/) ·
[ToggleSwitch](https://v4.primevue.org/toggleswitch/).

<<< ./demos/ControlsToggles.vue

:::

## Tag

<Demo surface="paper">
  <ControlsTags />
</Demo>

A small rounded label for a status: «Ledig», «Utleid», «Kontroll forfalt».

**Rules**
- Green is good: «Ledig».
- Blue is plain information: «Utleid».
- Yellow is something coming due: «Service om 5 dager».
- Red is overdue or failed: «Kontroll forfalt».
- Grey is finished or out of play: «Solgt».

::: tip Do
Keep yellow and red apart. Due soon and overdue is the one difference the
status colours exist to show.
:::

::: details For developers

```ts
import Tag from "openvue/tag";
```

| Prop | What it does |
| --- | --- |
| `value` | The text |
| `severity` | `success`, `info`, `warn`, `danger`, `secondary`: the kit's status colours |
| `icon` | A PrimeIcons class before the text |

[PrimeVue: Tag](https://v4.primevue.org/tag/).

<<< ./demos/ControlsTags.vue

:::

## Badge

<Demo surface="paper">
  <ControlsBadges />
</Demo>

A small round count beside a label, or on an icon: how many are waiting.

**Rules**
- A badge is a number. A word is a [Tag](#tag).
- Grey for a plain count; the muted red only for what is overdue or needs
  someone now.
- No badge for zero.

::: details For developers

```ts
import Badge from "openvue/badge";
import OverlayBadge from "openvue/overlaybadge";
```

| Prop | What it does |
| --- | --- |
| `value` | The number |
| `severity` | `secondary` for a count; `danger` for overdue |

`OverlayBadge` wraps an icon button and sets the badge on its corner. The
button's `aria-label` says the number too («Varsler, 4 nye»): the badge is
not read out on its own.
[PrimeVue: Badge](https://v4.primevue.org/badge/).

<<< ./demos/ControlsBadges.vue

:::

## Message

<Demo surface="paper">
  <ControlsMessages />
</Demo>

A message inside a form or a dialog, in the same status colours as a tag:
why saving failed, or a note about what was just typed.

**Rules**
- Why saving failed goes at the top of the form, and stays.
- A field's own error is the bare line under the field (the last one above).
- Inside forms and dialogs only.

::: danger Don't
Use a message on a page, outside a form: that is a
[Callout](../components/feedback.html#callout).
:::

::: details For developers

```ts
import Message from "openvue/message";
```

| Prop | What it does |
| --- | --- |
| `severity` | `info`, `success`, `warn`, `error`: the kit's status colours |
| `variant="simple" size="small"` | The bare line FormField draws for a field's error |

[PrimeVue: Message](https://v4.primevue.org/message/).

<<< ./demos/ControlsMessages.vue

:::

## Tabs

<Demo surface="paper">
  <ControlsTabs />
</Demo>

The sections of one record, one at a time. The open tab is petrol and
underlined, and the row of tabs sits on whatever is behind it, with no box
of its own.

::: details For developers

```ts
import Tabs from "openvue/tabs";
import TabList from "openvue/tablist";
import Tab from "openvue/tab";
import TabPanels from "openvue/tabpanels";
import TabPanel from "openvue/tabpanel";
```

`Tabs` takes the open tab's `value`; each `Tab` and its `TabPanel` share one.
[PrimeVue: Tabs](https://v4.primevue.org/tabs/).

<<< ./demos/ControlsTabs.vue

:::

## Popover

<Demo surface="paper">
  <ControlsPopover />
</Demo>

A small panel next to the button that opened it. Press the info button.

**When to use**
- A few facts, a short list or a couple of actions about one thing, without
  leaving the page. The kit's notifications bell and its "more filters"
  button open one.

**Rules**
- Keep it small: a few facts, a short list, a couple of actions.
- It closes when the reader clicks anywhere else.

::: details For developers

```ts
import Popover from "openvue/popover";
```

Open it from a ref: `popover.value?.toggle($event)`, with the event of the
click so it sits by the button. Give the button `aria-haspopup="dialog"`.
[PrimeVue: Popover](https://v4.primevue.org/popover/).

<<< ./demos/ControlsPopover.vue

:::

## Menu

<Demo surface="paper">
  <ControlsMenu />
</Demo>

A short list of actions that opens from a button. Press «Mer».

**When to use**
- The less used actions on a record or a row, behind one button.

**Rules**
- Each item is an action, named for what it does.
- On a phone, a record's extra actions are the round
  [More actions](../components/mobile.html#more-actions) button instead.

::: details For developers

```ts
import Menu from "openvue/menu";
import type { MenuItem } from "openvue/menuitem";
```

| Prop | What it does |
| --- | --- |
| `:model` | The items: `{ label, icon, command }` |
| `popup` | Opens from a button, with `menu.value?.toggle($event)` |
| `id` | For the button's `aria-controls` |

Give the button `aria-haspopup="true"` and `aria-controls` with the menu's id.
[PrimeVue: Menu](https://v4.primevue.org/menu/).

<<< ./demos/ControlsMenu.vue

:::

## Dialog

<Demo>
  <ControlsDialog />
</Demo>

A box over the page for one short thing, which the reader closes to get
back. Press the button.

**Rules**
- The buttons sit at the bottom right: a quiet way out first, then the
  action.
- On a phone it fills nearly the whole width.
- A form in a dialog, and the "are you sure?" question, are on
  [Forms and dialogs](../components/forms.html#a-form-in-a-dialog).

::: details For developers

```ts
import Dialog from "openvue/dialog";
```

| Prop | What the apps set |
| --- | --- |
| `modal` | Always |
| `:draggable` | `false` |
| `:style` | `{ width: '28rem' }`, wider for a form |
| `:breakpoints` | `{ '640px': '94vw' }` |

The actions go in `#footer`.
[PrimeVue: Dialog](https://v4.primevue.org/dialog/).

<<< ./demos/ControlsDialog.vue

:::

## Drawer

<Demo>
  <ControlsDrawer />
</Demo>

A panel that slides in from the right edge with the details of one thing,
over the page the reader stays on. Press the button.

**When to use**
- Looking at one item of a list or a calendar without leaving it: a service
  job, a product.

**Rules**
- From the right, and as wide as it needs to be, up to half the screen.
  On a phone it fills the screen.
- A drawer shows; a short task, such as a form, is a [Dialog](#dialog).
- A choice at the bottom of a phone's screen is a
  [Bottom sheet](../components/mobile.html#bottom-sheet).

::: details For developers

```ts
import Drawer from "openvue/drawer";
```

| Prop | What it does |
| --- | --- |
| `v-model:visible` | Open or closed |
| `position` | `right`; `full` for a reader that fills the screen |
| `header` | The title |
| `block-scroll` | The page behind does not scroll: always |
| `class` | The width: `w-full md:w-[28rem]` |

[PrimeVue: Drawer](https://v4.primevue.org/drawer/).

<<< ./demos/ControlsDrawer.vue

:::
