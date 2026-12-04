<script setup lang="ts">
/**
 * The way to a list's secondary filters: a "Flere filtre (n)" control that
 * opens a panel holding the page's own controls (the default slot).
 *
 * - Desktop: an outlined button that opens a Popover under it.
 * - Phone (`mobile`): a pill for the chip strip of the sticky header, opening a
 *   BottomSheet — the header itself never grows to hold range inputs.
 *
 * `count` is how many secondary filters are set; it is shown in the label and
 * turns the control accent. The filters apply as they change, so the panel's
 * primary button only closes it ("Vis treff"); `reset` asks the owner to clear
 * the filters, and the panel stays open to show them cleared.
 *
 * DataTable renders this for its `#more-filters` slot; it is not meant to be
 * used on its own.
 */
import { computed, shallowRef, useTemplateRef } from "vue";
import Button from "primevue/button";
import Popover from "primevue/popover";

import BottomSheet from "./BottomSheet.vue";
import { useUiLabels } from "../labels";

const props = withDefaults(defineProps<{
    /** What the control and the panel are called ("Flere filtre" / "Filtre"). */
    label: string
    /** Active secondary filters; 0 hides the "(n)". */
    count?: number
    /** Render the phone pill + BottomSheet instead of the button + Popover. */
    mobile?: boolean
    /** Offer the reset in the panel (only while something is filtered). */
    canReset?: boolean
    resetLabel?: string
    doneLabel?: string
}>(), {
    count: 0,
    mobile: false,
    canReset: false,
    resetLabel: undefined,
    doneLabel: undefined
});

const emit = defineEmits<{
    (event: "reset"): void
}>();

const uiLabels = useUiLabels();

const triggerText = computed(() => (props.count > 0 ? `${props.label} (${props.count})` : props.label));
const resetName = computed(() => props.resetLabel ?? uiLabels.value.resetFilters);
const doneName = computed(() => props.doneLabel ?? uiLabels.value.showResults);
const isActive = computed(() => props.count > 0);

const open = shallowRef(false);
const popover = useTemplateRef<InstanceType<typeof Popover>>("popover");

function toggleDesktop (event: Event): void {
    popover.value?.toggle(event);
}

function close (): void {
    if (props.mobile) {
        open.value = false;
        return;
    }
    popover.value?.hide();
}
</script>

<template>
  <template v-if="mobile">
    <button
      :aria-expanded="open"
      aria-haspopup="dialog"
      class="tap-press tap-target relative flex h-[34px] shrink-0 items-center gap-1.5 rounded-control border bg-paper px-[15px] text-[13.5px] font-semibold"
      :class="isActive ? 'border-accent text-accent' : 'border-border text-text-2'"
      data-more-filters-trigger
      type="button"
      @click="open = true"
    >
      <i
        aria-hidden="true"
        class="pi pi-sliders-h text-[12px]"
      />
      {{ triggerText }}
    </button>

    <BottomSheet
      v-model="open"
      :title="label"
    >
      <div class="grid gap-5 py-2">
        <slot />
      </div>
      <template #footer>
        <div class="flex gap-2">
          <Button
            v-if="canReset"
            class="flex-1"
            :label="resetName"
            severity="secondary"
            type="button"
            variant="outlined"
            @click="emit('reset')"
          />
          <Button
            class="flex-1"
            :label="doneName"
            type="button"
            @click="close"
          />
        </div>
      </template>
    </BottomSheet>
  </template>

  <template v-else>
    <Button
      :aria-expanded="open"
      aria-haspopup="dialog"
      data-more-filters-trigger
      icon="pi pi-sliders-h"
      :label="triggerText"
      :severity="isActive ? undefined : 'secondary'"
      type="button"
      variant="outlined"
      @click="toggleDesktop"
    />

    <Popover
      ref="popover"
      :aria-label="label"
      @hide="open = false"
      @show="open = true"
    >
      <div class="grid w-[min(24rem,calc(100vw-2rem))] gap-4">
        <p class="font-display text-base font-semibold text-text">
          {{ label }}
        </p>
        <div class="grid gap-4">
          <slot />
        </div>
        <div class="flex items-center justify-end gap-2">
          <span
            v-if="canReset"
            class="mr-auto"
          >
            <Button
              :label="resetName"
              size="small"
              type="button"
              variant="text"
              @click="emit('reset')"
            />
          </span>
          <Button
            :label="doneName"
            size="small"
            type="button"
            @click="close"
          />
        </div>
      </div>
    </Popover>
  </template>
</template>
