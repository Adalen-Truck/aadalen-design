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
| `outlined`, `text`, `link` | A white button with a hairline edge; an inline petrol action; a link |
| `size` | `small` in a card's header or a table row; `large` is rare |
| `loading` | Spins the icon and blocks a second press |

An icon-only button needs an `aria-label`. On a touch screen every small and
icon-only button gets a 44px hit area by itself (`theme.css`, `.tap-target`).
A text button is petrol, `secondary` too; only `danger` turns it red.
[PrimeVue: Button](https://v4.primevue.org/button/).

<<< ./demos/ControlsButtons.vue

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
