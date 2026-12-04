<script setup lang="ts" generic="TChip extends { key: string; label: string }">
/**
 * The filters in force, as removable chips, and one "Nullstill filtre".
 *
 * DataTable renders it under its filter row; it is exported for list pages
 * that do not use DataTable. Each chip carries the filter and its value
 * together ("Status: Aktiv") and removes that one filter; the reset clears
 * them all. Nothing renders while `chips` is empty.
 *
 * Desktop: the chips wrap. Phone: one row that scrolls sideways, bleeding to
 * the screen edges like every other chip strip, so it costs a single line —
 * or, with `wrap`, wrapping there too, for a list with only a few filters,
 * where a strip would leave the reset scrolled off the edge.
 */
import { computed } from "vue";
import Button from "primevue/button";

import { useUiLabels } from "../labels";

const props = withDefaults(defineProps<{
    /** Each chip is handed back whole in `remove`, extra fields included. */
    chips: TChip[]
    /** Label of the reset; the app's "Reset filters" when omitted. */
    resetLabel?: string
    /**
     * Wrap on a phone as well, instead of scrolling sideways — every chip and
     * the reset stay in sight. For lists with only a few filters.
     */
    wrap?: boolean
}>(), {
    resetLabel: undefined,
    wrap: false
});

const emit = defineEmits<{
    (event: "remove", chip: TChip): void
    (event: "reset"): void
}>();

const uiLabels = useUiLabels();
const resetName = computed(() => props.resetLabel ?? uiLabels.value.resetFilters);
</script>

<template>
  <!-- py-1.5: room for the chips' 44px touch area inside the scroll strip,
       which would otherwise clip it and scroll vertically by a few pixels.
       Wrapped, the rows sit 12px apart so those areas never overlap. -->
  <div
    v-if="chips.length > 0"
    :aria-label="uiLabels.activeFilters"
    class="hide-scrollbar flex flex-wrap items-center gap-2"
    :class="wrap ? 'mobile:gap-y-3' : 'mobile:-mx-4 mobile:flex-nowrap mobile:overflow-x-auto mobile:px-4 mobile:py-1.5'"
    data-active-filters
    role="group"
  >
    <button
      v-for="(chip, index) in chips"
      :key="`${index}:${chip.key}`"
      :aria-label="`${uiLabels.removeFilter}: ${chip.label}`"
      class="tap-press tap-target relative flex h-8 max-w-full shrink-0 items-center gap-1.5 rounded-control border border-accent/25 bg-accent-soft pl-3 pr-2.5 text-[13px] font-semibold text-accent-ink transition-colors hover:border-accent"
      type="button"
      @click="emit('remove', chip)"
    >
      <span class="min-w-0 truncate">{{ chip.label }}</span>
      <i
        aria-hidden="true"
        class="pi pi-times shrink-0 text-[10px]"
      />
    </button>
    <span class="shrink-0">
      <Button
        :label="resetName"
        size="small"
        type="button"
        variant="text"
        @click="emit('reset')"
      />
    </span>
  </div>
</template>
