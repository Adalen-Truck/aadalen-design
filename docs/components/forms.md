---
title: Forms and dialogs
description: How a form is put together, where its errors go, when it opens in a dialog, and the question to ask before something hard to take back.
---

<script setup>
import FormFieldAnatomy from "./demos/FormFieldAnatomy.vue";
import FormServiceOrder from "./demos/FormServiceOrder.vue";
import FormDialog from "./demos/FormDialog.vue";
import FormConfirm from "./demos/FormConfirm.vue";
import FormConfirmAction from "./demos/FormConfirmAction.vue";
import FormRichSelect from "./demos/FormRichSelect.vue";
</script>

| The form has to… | Use |
| --- | --- |
| Name a field, help fill it in, say what is wrong with it | [FormField](#formfield) |
| Collect several things at once | [A form, laid out](#a-form-laid-out) |
| Add one small thing without leaving the page | [A form in a dialog](#a-form-in-a-dialog) |
| Ask "are you sure?" before something hard to take back | [ConfirmDialog](#confirmdialog) |
| Pick one of a few things that each need a logo and a line of detail | [RichSelect](#richselect) |
| Say that saving worked | a notification, see [Feedback](./feedback.html#notifications) |

The fields, buttons and pickers themselves are on
[Buttons and fields](../foundations/controls.html).

## FormField

<Demo surface="paper">
  <FormFieldAnatomy />
</Demo>

One field of a form: its label above, the control, a line of help under it,
and its error when something is wrong.

**When to use**
- Every field in a form, whatever the control: text, a choice, a date.

**Rules**
- Every field has a short label above it.
- The help line is for how to fill it in: «Står på typeskiltet bak
  førersetet».
- The error goes under the field it is about, in the muted red, and says
  what to do: «Skriv inn kundens navn.».
- No asterisks. A required field left empty says so in its error.

::: tip Do
Write the error as the fix: «Velg maskinen.», not «Ugyldig verdi».
:::

::: danger Don't
Put a field's error in a callout or a notification. It belongs under the
field.
:::

::: details For developers

```ts
import { FormField, formFieldIds, formFieldDescribedBy } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `id` | The control's own id: the label's `for`, and the stem of the hint's and the error's ids |
| `label` | The label above the control |
| `hint` | The help line under it |
| `error` | The field's error; shown while set |

The default slot gets three things to bind on the control:
`describedBy` (for `aria-describedby`, `undefined` while there is no hint or
error), `invalid` (for `invalid`, the red border) and `labelId`.

- OpenVue's `Select` and `MultiSelect` are a span, which `<label for>` cannot
  name: give them `:aria-labelledby="field.labelId"`.
- `InputNumber`, `DatePicker`, `MultiSelect` and `Checkbox` take the
  FormField's `id` as `input-id`, so the label finds the input inside.
- The error is not a live alert. On a refused submit the form focuses its
  first wrong field, which reads its error through `aria-describedby`.
- A group of radio buttons has no single control to label: `formFieldIds(id)`
  gives the ids a FormField would use, and
  `formFieldDescribedBy(id, { hint, error })` the `aria-describedby`. The
  second file below wires one by hand.

<<< ./demos/FormFieldAnatomy.vue

<<< ./demos/FormRadioGroup.vue

:::

## A form, laid out

<Demo>
  <FormServiceOrder />
</Demo>

This one has been sent once and three fields are still wrong. Fix them and
create the order.

**When to use**
- Creating or changing a record with more than a couple of fields.

**Rules**
- One column. Short fields that belong together, such as dates or contact
  details, sit two side by side, and stack on a phone.
- A long text and a checkbox take the full width.
- The buttons close the form, at the right: «Avbryt» as a quiet text button,
  then the one primary button.
- Name the primary button for what it does: «Opprett serviceordre», never
  «OK».
- Check the form when it is sent, then again on every change until it is
  right, so errors leave as soon as they are fixed.

::: danger Don't
Grey out the submit button until the form is valid: the reader cannot find
out what is missing. Let them press it, and show the errors.
:::

::: details For developers

- A `<form novalidate @submit.prevent>`: the page checks the fields, not the
  browser. The apps' `useForm` checks on submit, then on every change until
  the form is valid.
- Fields stack with `flex flex-col gap-4`; pairs sit in
  `grid gap-4 sm:grid-cols-2`.
- Cancel is `severity="secondary" text`, before the primary button.
- While it saves, the primary button carries `loading`, so it cannot be
  pressed twice. On success, `notifySuccess(…)` and the form closes or resets.
- A save that fails for a reason no single field owns shows an OpenVue
  `Message severity="error"` at the top of the form.

<<< ./demos/FormServiceOrder.vue

:::

## A form in a dialog

<Demo>
  <FormDialog />
</Demo>

Press the button. The first save fails on purpose, to show where that
message goes.

**When to use**
- A short form that adds one thing to what the reader is looking at: a
  contact person, an employee, a note.
- Not for a long form, or one the reader works through over time: that is a
  page of its own, or a section of the record's page.

**Rules**
- The buttons sit at the bottom of the dialog: «Avbryt», then the action.
- When saving fails, say why at the top of the form and keep the dialog
  open, so nothing typed is lost.
- On a phone the dialog fills nearly the whole width.

::: details For developers

```ts
import Dialog from "openvue/dialog";
```

| Prop | What the apps set |
| --- | --- |
| `modal` | Always |
| `:draggable` | `false` |
| `:style` | A fixed width: `{ width: '32rem' }` for a form, `28rem` for a message |
| `:breakpoints` | `{ '640px': '94vw' }`, nearly full width on a phone |

The form is the body and the buttons go in `#footer`; the submit button
reaches the form through `form="<the form's id>"`.
[PrimeVue: Dialog](https://v4.primevue.org/dialog/).

<<< ./demos/FormDialog.vue

:::

## ConfirmDialog

<Demo>
  <FormConfirm />
</Demo>

The question before something hard to take back. Press «Slett
serviceordre»: the first delete fails, to show where the error goes.

**When to use**
- Deleting something, taking someone's access away, sending something to a
  customer.
- Not for something easy to undo: do it, and offer «Angre» in the
  [notification](./feedback.html#notifications) instead.

**Rules**
- The heading asks the question: «Slett serviceordre 40213?».
- The text says what will happen, in a sentence or two.
- The button says the action: «Slett», «Send tilbud». Never «OK» or «Ja».
- Red only for destroying something. Sending a quote is confirmed in petrol.
- On a phone it slides up from the bottom of the screen.

::: danger Don't
Make every confirm button red. Red means something is about to be gone.
:::

::: details For developers

```ts
import { ConfirmDialog } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `v-model:visible` | Open or closed |
| `header` | The question |
| `confirm-label` | The action's own name, on its button |
| `danger` | The action's button is the muted red |
| `loading` | The button spins while the action runs |
| `error` | Why the action failed; shown in the dialog, which stays open |
| `cancel-label` | Cancel's label for this dialog; by default the app's `UI_LABELS.cancel` |

The default slot is the body. The page owns the action: on `@confirm` it sets
`loading`, runs it, closes the dialog when it has worked, and hands a failure
back as `error`. Below 760px wide it is a bottom sheet (`theme.css`).

<<< ./demos/FormConfirm.vue

:::

## Asking from code

<Demo>
  <FormConfirmAction />
</Demo>

The same question, asked from a button's code instead of drawn on the page.
It looks and behaves exactly like the ConfirmDialog above. Press the button:
the first delete fails, and the dialog stays open with the reason.

**When to use**
- The question is all the dialog holds: a heading, a sentence, the action.
- With a list, a field or anything else in the body, draw the ConfirmDialog
  on the page instead.

**Rules**
- The same as for ConfirmDialog: the heading asks, the button names the
  action, red only for destroying something.

::: details For developers

```ts
import { confirmAction } from "@aadalen/ui";

const deleted = await confirmAction({
    header: "Slett serviceordre 40213?",
    message: "Ordren og timene som er ført på den slettes. Det kan ikke angres.",
    confirmLabel: "Slett",
    danger: true,
    action: () => deleteOrder.mutateAsync(id)
});
```

The app mounts `ConfirmHost` once, beside `NotificationsHost`. It shows one
question at a time, in order.

| Option | What it does |
| --- | --- |
| `header`, `message` | The question, and what will happen |
| `confirmLabel`, `cancelLabel`, `danger` | As on ConfirmDialog |
| `action` | Runs on the button: it spins while the promise runs, the dialog closes when it resolves, and a rejection shows in the dialog, which stays open |

It resolves `true` once confirmed (and the action has worked), `false` when
cancelled. `ConfirmHost`'s `describe-error` turns a failure into the
sentence shown, in the app's words; by default it shows the error's message.
`clearConfirms()` answers every waiting question `false`, for signing out
and for tests. It replaces OpenVue's `useConfirm()`, which an app no longer
imports.

<<< ./demos/FormConfirmAction.vue

:::

## RichSelect

<Demo title="The company picker">
  <FormRichSelect />
</Demo>

A dropdown whose choices carry a logo, a name and a line of detail, with a
heading above them and one action below. Open it and pick a company, with
the mouse or the keyboard.

**When to use**
- Switching what the whole app is about: the company in TryggJobb's top bar.
- Picking one of a few things a reader tells apart by their logo or a
  detail: a company, a site, a customer's account.
- Not for a plain list of words (a status, a sort order): use the ordinary
  Select.

**Rules**
- Each choice has a short name, and at most one muted line under it:
  «Org: 988509795 · 19 ansatte».
- A logo where there is one, the first letters in a dark tile where there
  is not. Never a mix of logos and blanks.
- The tick marks the current choice.
- The heading says what the list is, in a few words: «Dine bedrifter».
- At most one action below the list, for where the choices are managed:
  «Administrer alle bedrifter».
- Up to about fifteen choices. A longer list needs a search: use the Select
  with its filter.

::: tip Do
Let the action below the list lead to where the choices are managed, and
show it only to those who may manage them.
:::

On a phone the same list slides up from the bottom, as the
[option picker](./mobile.html#option-picker) does, with the heading as its
title and the action at its foot.

::: details For developers

```ts
import { RichSelect, type RichSelectOption } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `v-model` | The chosen option's `value` (a string), or `null` for none |
| `options` | `RichSelectOption[]`: `{ value, label, description?, image?, initials?, disabled? }`. Extra fields ride along to `#option` |
| `label` | What is being chosen («Bedrift»): names the trigger and the list, and titles the phone's sheet when there is no `#header` |
| `placeholder` | The trigger's text while nothing is chosen (default: `label`) |
| `loading` | A spinner in place of the chevron while a choice is applied |
| `disabled` | The trigger cannot open |
| `fluid` | The trigger fills its container, as a form field |

| Slot | What it holds |
| --- | --- |
| `#header` | The heading above the list, drawn small in capitals; it names the list, and is the sheet's title on a phone |
| `#option="{ option, selected, active }"` | One option's content in place of the mark, title and second line; the tick stays |
| `#footer="{ close }"` | The action below the divider. Give its link or button `class="rich-select-action"`; a click on it closes the list |
| `#value="{ option }"` | The trigger's content in place of the chosen option's mark and name |

- `update:modelValue` fires only for a change; picking the current choice
  just closes the list.
- On a computer it is the listbox-button pattern: the trigger is a button
  with `aria-haspopup="listbox"` and `aria-expanded`; focus moves into the
  list (`aria-activedescendant`). The arrows move past disabled options,
  Home and End jump, typing finds a title by its first letters, Enter or
  Space chooses, Esc closes and focuses the trigger. Tab reaches the
  footer's action; past it the list closes and focus goes on from the
  trigger. A press outside closes it.
- The list is placed on the body under the trigger (over it, when there is
  more room above), above OpenVue's dialogs, so it works in a dialog and in
  the sticky top bar.
- Below 760px wide (`useIsMobile`) the trigger opens an
  `OptionPickerSheet`, which now takes the same rich options and the
  `#title`, `#header`, `#option` and `#footer` slots.
- Attributes such as `class` go on the trigger: `class="max-w-64"` keeps a
  long name from pushing the top bar.

<<< ./demos/FormRichSelect.vue

:::
