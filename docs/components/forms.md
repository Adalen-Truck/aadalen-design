---
title: Forms and dialogs
description: How a form is built from FormField and OpenVue's controls, where its errors go, when it opens in a dialog, and the question ConfirmDialog asks before something hard to take back.
---

<script setup>
import FormFieldAnatomy from "./demos/FormFieldAnatomy.vue";
import FormRadioGroup from "./demos/FormRadioGroup.vue";
import FormServiceOrder from "./demos/FormServiceOrder.vue";
import FormDialog from "./demos/FormDialog.vue";
import FormConfirm from "./demos/FormConfirm.vue";
</script>

## Which one

| The form has to say… | Use |
| --- | --- |
| What a field is, how to fill it in, and what is wrong with it | `FormField` around the control |
| That saving failed for a reason no single field owns | an OpenVue `Message` at the top of the form, which stays open |
| "Are you sure?" before something hard to take back: deleting, taking access away, sending to a customer | `ConfirmDialog` |
| That the save worked | a notification (`notifySuccess`, see [Feedback](./feedback.html)), and the form closes |

The controls themselves (InputText, Select, DatePicker …) are OpenVue's,
styled by the kit's preset: see [OpenVue controls](../foundations/controls.html).

## FormField

A label, the control, an optional hint and the field's error, wired together
for assistive technology. The page puts the control in the default slot and
binds what the slot hands it:

- `describedBy`: the hint's and the error's ids, for `aria-describedby`, so a
  screen reader reads them with the field. It is `undefined` while neither
  shows, so the attribute is left off rather than pointing at nothing.
- `invalid`: true while there is an error, for the control's `invalid` (its
  red border) and `aria-invalid`.
- `labelId`: for `aria-labelledby` on a control that is not an `<input>`.

`id` is the control's own id: the label's `for`, and the stem of the hint's
and the error's ids. `hint` is one line under the control that helps fill it
in; `error` shows while it is set.

<Demo title="Hint, error, a Select and a DatePicker" surface="paper">
  <FormFieldAnatomy />
</Demo>

::: details Source

<<< ./demos/FormFieldAnatomy.vue

:::

OpenVue's `Select` and `MultiSelect` are a span with `role="combobox"`, which
`<label for>` cannot name: give them `:aria-labelledby="field.labelId"`. The
controls that take an `input-id` (`InputNumber`, `DatePicker`, `MultiSelect`,
`Checkbox`) get the FormField's `id` there, so the label's `for` finds the
input inside.

::: tip Do
Write the error as what to do: «Skriv inn navnet.», «Velg maskinen.». It
shows under the control in the dulled error red, never only as a red border.
:::

::: danger Don't
Put a field's error in a callout or a notification. It belongs under the
field it is about.
:::

### Required fields

`FormField` has no `required` prop and draws no asterisk. A required field
says so when it matters: left empty, its error names what to fill in.

### Your own group: `formFieldIds` and `formFieldDescribedBy`

A group of radio buttons has no single control for `<label for>` to name.
`formFieldIds(id)` gives the ids a FormField would use (`label`, `hint`,
`error`), and `formFieldDescribedBy(id, { hint, error })` the
`aria-describedby` for what is shown, so a hand-built group is wired the same
way: the group's `aria-labelledby` is the label's id.

<Demo title="A radio group, wired by hand" surface="paper">
  <FormRadioGroup />
</Demo>

::: details Source

<<< ./demos/FormRadioGroup.vue

:::

## A form, laid out

The fields stack in one column with a 16px gap (`flex flex-col gap-4`); short
fields that belong together (dates, contact details) pair up in a
`grid gap-4 sm:grid-cols-2`, which folds to one column on a phone. A long
text field and a checkbox take the full width. The actions close the form:
Cancel as a quiet text button, then the primary action, named for what it
does («Opprett serviceordre»), at the right.

The form is a `<form novalidate @submit.prevent>`: the page validates, not
the browser. As the apps' `useForm` does, validation runs on submit, then
again on every change until the form is valid, so errors appear when they
are useful and disappear as soon as they are fixed. While it saves, the
primary button carries `loading`, so it cannot be pressed twice.

This one has been submitted once: three fields are still wrong. Fix them and
create the order.

<Demo title="Ny serviceordre, after a first try">
  <FormServiceOrder />
</Demo>

::: details Source

<<< ./demos/FormServiceOrder.vue

:::

::: tip Do
Name the primary button for the action, and keep one per form. Cancel sits
before it as `severity="secondary" text`.
:::

::: danger Don't
Disable the submit button until the form is valid: the reader cannot find
out what is missing. Let them submit, and show the errors.
:::

## In a dialog or on the page

A short form that adds one thing to what the reader is looking at (a contact
person, an employee, a note) opens in a `Dialog` over the page, so they stay
where they were. A form with many fields, or one the reader works through
over time, is a page of its own, or a section of the record's page.

In a dialog the form is the body and the buttons are the dialog's footer;
the submit button reaches the form through `form="…"`. The dialog is
`modal`, not draggable, and nearly full width on a phone
(`:breakpoints="{ '640px': '94vw' }"`). When the save fails, the message goes
at the top of the form and the dialog stays open, so nothing typed is lost.
The first save in this demo fails, to show it.

<Demo title="Legg til kontaktperson">
  <FormDialog />
</Demo>

::: details Source

<<< ./demos/FormDialog.vue

:::

## ConfirmDialog

The question before something hard to take back: deleting, taking access
away, sending to a customer. The header asks it («Slett serviceordre
40213?»), the body says what will happen, and the action's own name is on
its button («Slett», «Send tilbud»), with Cancel beside it. `danger` makes
the action's button red, for deleting and the like.

The page owns the action. On `@confirm` it runs it with `loading` set, closes
the dialog when it has succeeded, and on a failure hands the message back as
`error`: it shows in the dialog, which stays open, so the reader can try
again or cancel. Here the first delete fails.

<Demo title="Delete, and send to a customer">
  <FormConfirm />
</Demo>

::: details Source

<<< ./demos/FormConfirm.vue

:::

::: tip Do
Something that is easy to undo needs no question: do it, and offer «Angre»
in the notification (see [Feedback](./feedback.html#notifications)).
:::

::: danger Don't
Label the action «OK» or «Ja». And don't make a red button of an action that
destroys nothing: sending a quote is confirmed, but in petrol.
:::

Cancel's label comes from the app's `UI_LABELS.cancel`; `cancel-label`
overrides it for one dialog.
