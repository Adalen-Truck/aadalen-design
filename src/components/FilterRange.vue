<script setup lang="ts">
/**
 * A range filter — year from/to, price min/max — as one caption over two
 * fields. Built for DataTable's `#more-filters` panel, and fluid so it fits
 * wherever it lands: the two fields split the width they are given (a 2-column
 * grid of `w-full min-w-0` inputs) instead of each claiming an input's
 * intrinsic ~180px, which is what scrolled a 320px phone sideways when a page
 * hand-rolled the pair in a flex row.
 *
 *   <FilterRange
 *     v-model:from="yearMin"
 *     v-model:to="yearMax"
 *     :label="t('tradeIn.list.yearRange')"
 *   />
 *
 * Values are strings, as typed; the page decides what an empty end means and
 * debounces before querying. The caption names the group, each field names its
 * end ("Fra" / "Til" unless `from-label` / `to-label` say otherwise).
 *
 * `error` is the page's verdict on the pair ("«Fra» kan ikke være høyere enn
 * «til»"): it renders under the fields, marks both invalid and is tied to them
 * with aria-describedby. The component never judges or corrects the values.
 */
import { computed, useId } from "vue";
import InputText from "primevue/inputtext";

import { useUiLabels } from "../labels";

const props = withDefaults(defineProps<{
    /** The caption: what is being ranged ("Årsmodell", "Forventet pris"). */
    label: string
    /** Accessible name and placeholder of the lower field. */
    fromLabel?: string
    /** Accessible name and placeholder of the upper field. */
    toLabel?: string
    /** Keyboard hint for both fields. */
    inputmode?: "numeric" | "decimal" | "text"
    /** Native input type of both fields. */
    type?: "number" | "text"
    /** Why the range does not apply, shown under it; unset while it is fine. */
    error?: string
}>(), {
    fromLabel: undefined,
    toLabel: undefined,
    inputmode: "numeric",
    type: "number",
    error: undefined
});

const from = defineModel<string>("from", { default: "" });
const to = defineModel<string>("to", { default: "" });

const uiLabels = useUiLabels();
const captionId = useId();
const errorId = useId();

const fromName = computed(() => props.fromLabel ?? uiLabels.value.rangeFrom);
const toName = computed(() => props.toLabel ?? uiLabels.value.rangeTo);
const describedBy = computed(() => (props.error ? errorId : undefined));
</script>

<template>
  <div
    :aria-labelledby="captionId"
    class="grid min-w-0 gap-2"
    role="group"
  >
    <span
      :id="captionId"
      class="text-xs font-semibold uppercase text-text-2"
    >{{ label }}</span>
    <div class="min-w-0">
      <div class="grid grid-cols-2 gap-2">
        <InputText
          v-model="from"
          :aria-describedby="describedBy"
          :aria-invalid="error ? true : undefined"
          :aria-label="fromName"
          class="w-full min-w-0"
          :inputmode="inputmode"
          :invalid="Boolean(error)"
          :placeholder="fromName"
          :type="type"
        />
        <InputText
          v-model="to"
          :aria-describedby="describedBy"
          :aria-invalid="error ? true : undefined"
          :aria-label="toName"
          class="w-full min-w-0"
          :inputmode="inputmode"
          :invalid="Boolean(error)"
          :placeholder="toName"
          :type="type"
        />
      </div>
      <!-- Always rendered (a live region that is display:none is not
           announced when it fills), and no height while it is empty. -->
      <p
        :id="errorId"
        aria-live="polite"
        class="mt-1.5 text-xs text-status-danger-fg empty:mt-0"
      >
        <template v-if="error">
          {{ error }}
        </template>
      </p>
    </div>
  </div>
</template>
