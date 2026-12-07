---
title: OpenVue controls
description: The OpenVue components the apps use directly, as the kit's preset styles them — the 40px density, the 10px radius, the petrol primary — and where PrimeVue's documentation takes over.
---

<script setup>
import ControlsDensity from "./demos/ControlsDensity.vue";
import ControlsButtons from "./demos/ControlsButtons.vue";
import ControlsButtonStates from "./demos/ControlsButtonStates.vue";
import ControlsText from "./demos/ControlsText.vue";
import ControlsChoices from "./demos/ControlsChoices.vue";
import ControlsToggles from "./demos/ControlsToggles.vue";
import ControlsTags from "./demos/ControlsTags.vue";
import ControlsMessages from "./demos/ControlsMessages.vue";
import ControlsTabs from "./demos/ControlsTabs.vue";
import ControlsPopover from "./demos/ControlsPopover.vue";
import ControlsDialog from "./demos/ControlsDialog.vue";
</script>

The kit does not wrap OpenVue's buttons, fields and pickers: an app imports
them itself (`import Button from "openvue/button"`) and the kit's preset,
`LisaPreset` (`@aadalen/ui/preset`), gives them Ådalen's look. OpenVue is
the MIT fork of PrimeVue 4.5.5, so its props, slots, `p-` classes and `--p-`
variables are PrimeVue's, and the
[PrimeVue 4 documentation](https://v4.primevue.org/) is the full API of
every component on this page. What follows is what the preset changes, and
how the apps use them.

Two of them have their own page: Toast is shown through the kit's
notifications ([Feedback](../components/feedback.html#notifications)), and a
field's label, hint and error come from `FormField`
([Forms and dialogs](../components/forms.html)).

## What the preset sets

| | What every control gets |
| --- | --- |
| **Height** | 40px on a desktop for every field, select and button, and the filter chips beside them; 46px fields and 42px buttons on a phone (≤760px), for the thumb |
| **Text** | 15px on a fixed 24px line on a desktop; 16px in fields on a phone, so iOS does not zoom on focus |
| **Radius** | 10px (`--radius-control`) on fields, buttons and small controls; cards are 14px (`--radius-card`) |
| **Primary** | Petrol: `--color-accent`, darker on hover (`accent-strong`) and press (`accent-ink`). Never red: brand red is the logo's |
| **Field edges** | `--color-border-strong`, the strongest border step: an empty field's outline is its only affordance |
| **Focus** | A field: accent border with a 3px `accent-soft` halo. Everything else: a solid 2px accent outline, 3px off, so it holds 3:1 against the page |
| **Colour scheme** | Light only: `lisaThemeOptions` gives OpenVue a dark-mode selector no app sets, so a phone in dark mode does not turn the fields black |

The height is the line plus the padding, so it does not move with the font
size. Two variables in `theme.css` carry it, and the preset reads them:

```css
:root {
  --control-padding-y: 0.4375rem;   /* fields: 24 + 2×7 + 2 = 40px */
  --button-padding-y: 0.4375rem;    /* buttons */
}
@media (max-width: 760px) {
  :root {
    --control-padding-y: 0.625rem;  /* 46px */
    --button-padding-y: 0.5rem;     /* 42px */
  }
}
```

<Demo title="One height across a toolbar" surface="paper">
  <ControlsDensity />
</Demo>

::: details Source

<<< ./demos/ControlsDensity.vue

:::

::: tip Do
Change the look in the preset or `theme.css`, where every app gets it. The
preset overrides some tokens under `colorScheme.light` because that is where
Aura declares them: a token set at the root is silently overwritten
(`src/preset.ts` explains the trap).
:::

::: danger Don't
Give a control a height, a radius or a colour with classes at the call
site. And never a palette class (`bg-red-500`): the tokens are the
vocabulary.
:::

## Button

[PrimeVue: Button](https://v4.primevue.org/button/)

The primary button is petrol with a 600-weight label. `severity="secondary"`
is the quiet grey fill. `outlined` is a white button with a hairline border
that tints toward petrol on hover, for an action on a card (Rediger,
Eksporter). `text` is an inline action with no border; `link` looks like a
link. `severity="danger"` is the dulled status red (`--color-status-danger-fg`,
never the logo's), for deleting and the like only: it is what
[ConfirmDialog](../components/forms.html#confirmdialog) puts on its button
with `danger`.

<Demo title="Severities and variants" surface="paper">
  <ControlsButtons />
</Demo>

::: details Source

<<< ./demos/ControlsButtons.vue

:::

`size="small"` (14px text) sits in a card's header or a table row;
`size="large"` is rare. `icon` takes a PrimeIcons class (`pi pi-plus`), left
of the label or right with `icon-pos="right"`. An icon-only button needs an
`aria-label`. `loading` spins the icon and blocks a second press while the
action runs. On a touch screen, every small and icon-only button gets a 44px
hit area without asking (`theme.css`, `.tap-target`).

<Demo title="Sizes, icons and loading (press «Send tilbud»)" surface="paper">
  <ControlsButtonStates />
</Demo>

::: details Source

<<< ./demos/ControlsButtonStates.vue

:::

::: tip Do
Name a button for what it does («Opprett serviceordre», «Send tilbud»),
never «OK» or «Ja».
:::

::: danger Don't
Make a primary action red, or use red to draw the eye. Red is the logo's;
the `danger` severity is for an action that destroys something.
:::

## Text and numbers

[InputText](https://v4.primevue.org/inputtext/) ·
[Textarea](https://v4.primevue.org/textarea/) ·
[InputNumber](https://v4.primevue.org/inputnumber/)

The preset styles all three through one shared layer (`formField`), so they
share the height, the edge and the focus ring. `InputNumber` formats as the
reader types: give it `locale="nb-NO"`, and `mode="currency"
currency="NOK"` for an amount. An identifier (an order number, a serial)
sets `font-mono`; an amount or a count is set in the body face with
`tabular-nums`, never mono. A `Textarea` with `auto-resize` grows with what
is typed.

<Demo title="Text, a disabled field, numbers and an amount" surface="paper">
  <ControlsText />
</Demo>

::: details Source

<<< ./demos/ControlsText.vue

:::

## Select, MultiSelect and DatePicker

[Select](https://v4.primevue.org/select/) ·
[MultiSelect](https://v4.primevue.org/multiselect/) ·
[DatePicker](https://v4.primevue.org/datepicker/)

A `Select` is not an `<input>`: name it with `aria-labelledby` (FormField's
`labelId`). `MultiSelect` with `display="chip"` shows what is chosen as
chips. `DatePicker` writes Norwegian dates with `date-format="dd.mm.yy"`,
and `icon-display="input"` puts the calendar icon inside the field;
`selection-mode="range"` picks a period. The selected option and day are
`accent-soft` with `accent-ink` text, the preset's highlight.

<Demo title="Choose one, choose several, pick a period" surface="paper">
  <ControlsChoices />
</Demo>

::: details Source

<<< ./demos/ControlsChoices.vue

:::

## Checkbox, RadioButton and ToggleSwitch

[Checkbox](https://v4.primevue.org/checkbox/) ·
[RadioButton](https://v4.primevue.org/radiobutton/) ·
[ToggleSwitch](https://v4.primevue.org/toggleswitch/)

Checked is petrol. Each takes an `input-id` for its own `<label for>`, and a
group sits in a `<fieldset>` with a `<legend>`, or is wired with
[`formFieldIds`](../components/forms.html#your-own-group-formfieldids-and-formfielddescribedby).

<Demo title="Several, one of, on and off" surface="paper">
  <ControlsToggles />
</Demo>

::: details Source

<<< ./demos/ControlsToggles.vue

:::

## Tag

[PrimeVue: Tag](https://v4.primevue.org/tag/)

The status pill: fully rounded, 12px, 600 weight, and each severity on the
kit's status pair (`--color-status-*-bg` with its `-fg`), not Aura's colours.
`success` is good (Ledig), `info` neutral information (Utleid), `warn`
something coming due, `danger` something overdue or failed, in the dulled
status red, and `secondary` something finished or out of play.

<Demo title="Statuses" surface="paper">
  <ControlsTags />
</Demo>

::: details Source

<<< ./demos/ControlsTags.vue

:::

::: tip Do
Keep `warn` and `danger` apart: due soon and overdue are the one distinction
the status colours exist to draw.
:::

## Message

[PrimeVue: Message](https://v4.primevue.org/message/)

A message inside a form or a dialog: why a save failed, at the top of the
form; a note about what was just typed. `variant="simple" size="small"` is
the bare line under a field that FormField draws for its error. Its four
severities (`info`, `success`, `warn`, `error`) are the kit's status pairs,
the same as a Tag's and a Callout's (since 0.9.1).

<Demo title="In a form" surface="paper">
  <ControlsMessages />
</Demo>

::: details Source

<<< ./demos/ControlsMessages.vue

:::

::: danger Don't
Use a Message on a page, outside a form: that is a
[Callout](../components/feedback.html#callout).
:::

## Tabs

[PrimeVue: Tabs](https://v4.primevue.org/tabs/)

The tab list has no background of its own, so it sits on whatever is behind
it; the active tab and its underline are petrol, and a hovered tab turns
`accent-strong` (`theme.css`).

<Demo title="A machine's sections" surface="paper">
  <ControlsTabs />
</Demo>

::: details Source

<<< ./demos/ControlsTabs.vue

:::

## Popover

[PrimeVue: Popover](https://v4.primevue.org/popover/)

A small panel by the control that opened it, on paper: a few facts, a short
list, a couple of actions. It closes on a click outside. The kit's own
notifications bell and its «more filters» control open one.

<Demo title="Press the info button" surface="paper">
  <ControlsPopover />
</Demo>

::: details Source

<<< ./demos/ControlsPopover.vue

:::

## Dialog

[PrimeVue: Dialog](https://v4.primevue.org/dialog/)

The apps open a dialog `modal`, with `:draggable="false"`, a fixed width
(`:style="{ width: '28rem' }"`, wider for a form) and
`:breakpoints="{ '640px': '94vw' }"` so it nearly fills a phone. The
actions go in `#footer`: a quiet text button that leaves, then the primary
action. A dialog with a form, and `ConfirmDialog`, are on
[Forms and dialogs](../components/forms.html#in-a-dialog-or-on-the-page).

<Demo title="Press the button">
  <ControlsDialog />
</Demo>

::: details Source

<<< ./demos/ControlsDialog.vue

:::
