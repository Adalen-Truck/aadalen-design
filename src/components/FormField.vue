<script setup lang="ts">
import Message from "openvue/message";
import { computed } from "vue";

import { formFieldDescribedBy, formFieldIds } from "./form-field";

/**
 * A form field: its label, the control, an optional hint and the field's error,
 * wired together for assistive technology. The page puts the control in the
 * slot and binds what the slot hands it:
 *
 * ```vue
 * <FormField id="navn" label="Navn" :error="feil.navn">
 *   <template #default="{ describedBy, invalid }">
 *     <InputText id="navn" v-model="navn" :aria-describedby="describedBy" :invalid="invalid" />
 *   </template>
 * </FormField>
 * ```
 *
 * - `describedBy`: the hint's and the error's ids, for `aria-describedby`, so a
 *   screen reader reads them with the field.
 * - `invalid`: true while there is an error, for the control's `invalid` (its
 *   red border) and `aria-invalid`.
 * - `labelId`: for `aria-labelledby` on a control that is not an `<input>`.
 *   OpenVue's Select is a span with role="combobox", which `<label for>`
 *   cannot name; give it `:aria-labelledby="labelId"` (and `input-id` on the
 *   controls that take one, InputNumber and DatePicker).
 *
 * The error shows under the control, never only as a red border, and names
 * what to do («Skriv inn navnet.»). It is not a live alert: the form focuses
 * its first invalid field on a refused submit, and that field reads its error
 * through `aria-describedby`; five fields announcing at once read as noise.
 * From TryggJobb (0.9.0).
 */
const props = withDefaults(defineProps<{
    /** The control's id: the label's `for`, and the stem of the hint's and the error's ids. */
    id: string
    label: string
    /** A line under the control that helps fill it in: «Minst 8 tegn». */
    hint?: string
    /** The field's error; shown while set. */
    error?: string
}>(), {
    hint: undefined,
    error: undefined
});

const ids = computed(() => formFieldIds(props.id));
const describedBy = computed(() => formFieldDescribedBy(props.id, props));
</script>

<template>
  <div class="flex min-w-0 flex-col gap-1">
    <label
      :id="ids.label"
      class="text-sm font-normal text-text"
      :for="id"
    >{{ label }}</label>
    <slot
      :described-by="describedBy"
      :invalid="Boolean(error)"
      :label-id="ids.label"
    />
    <small
      v-if="hint"
      :id="ids.hint"
      class="text-xs text-text-2"
    >{{ hint }}</small>
    <Message
      v-if="error"
      :id="ids.error"
      :pt="{ root: { role: null, 'aria-live': null, 'aria-atomic': null } }"
      severity="error"
      size="small"
      variant="simple"
    >
      {{ error }}
    </Message>
  </div>
</template>
