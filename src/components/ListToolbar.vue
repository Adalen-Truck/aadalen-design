<script setup lang="ts">
/**
 * The row above a list: its filters on the left, the search and the page's
 * actions ending the row on the right.
 *
 * One row where it fits. The filters take the width they need, but never
 * more than leaves the search and the count their 23rem; the search takes
 * what is left, between 15rem and 28rem, at the row's end. So three chips and
 * a select keep their search beside them (a fixed 28rem search used to drop to
 * a second row with 20px to spare), and a page with one filter still gets the
 * full 28rem. The search is bounded both ways on purpose: stretched across
 * whatever was left it made the row read as unfinished, and a long chip row
 * squeezed it to nothing. A long chip row (the catalogue's categories) wraps
 * inside its own column and grows downwards while the search stays at the top
 * right. When the end of the row cannot fit beside the filters at all (wide
 * actions, a box under 40rem), it wraps under them, still on the right.
 *
 * On a phone it stacks, search first: the search is the anchor of a list page
 * there. Most pages show this row on desktop only, because the phone's sticky
 * header carries the search and the chips.
 *
 * `align="end"` lines the row up on its bottom edge, for filters with a
 * caption above the control (FilterRange). Chips centre.
 *
 * Chips in the row are as tall as its fields, set through `--filter-chip-height`,
 * so "Alle · Åpne · Sendt" does not sit a head shorter than the Select beside
 * it. That is `--toolbar-control-height` (theme.css, "Control density"): 32px on
 * a computer, where the row's chips, search, selects and buttons are all
 * denser than a form's; 40px on a tablet. On a phone the chips keep their 34px.
 *
 * `count` ("124 kommandoer") sits right before the search, muted: it says how
 * much the search and the filters are working over. Not in the filter row,
 * where it read as one more filter. Orienting, not informing, so a phone
 * leaves it out.
 */
import { computed, useSlots } from "vue";
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";

const props = withDefaults(defineProps<{
    /** Leave it undefined for no search box. */
    search?: string
    searchPlaceholder?: string
    /** The accessible name; the placeholder when not given. */
    searchLabel?: string
    /** How many there are, worded ("124 kommandoer"); shown before the search. */
    count?: string
    align?: "center" | "end"
}>(), {
    search: undefined,
    searchPlaceholder: undefined,
    searchLabel: undefined,
    count: undefined,
    align: "center"
});

const emit = defineEmits<{
    (event: "update:search", value: string): void
}>();

const slots = useSlots();
/** The end of the row: the count, the search and the page's actions. */
const hasEnd = computed(() => props.search !== undefined || Boolean(props.count) || Boolean(slots.actions));
</script>

<template>
  <!-- The outer box is only the container the row asks its width of. -->
  <div
    class="@container min-w-0"
    data-list-toolbar
  >
    <div
      class="flex min-w-0 flex-wrap gap-3 [--filter-chip-height:var(--toolbar-control-height)] mobile:grid mobile:grid-cols-[minmax(0,1fr)] mobile:[--filter-chip-height:34px]"
      :class="align === 'end' ? 'items-end' : 'items-baseline'"
    >
      <div
        v-if="$slots.default"
        class="flex min-w-0 flex-[0_1_auto] flex-wrap gap-3 mobile:max-w-full"
        :class="[
          align === 'end' ? 'items-end' : 'items-baseline',
          hasEnd ? 'max-w-[calc(100%-23rem)] @max-[40rem]:max-w-full' : ''
        ]"
      >
        <slot />
      </div>

      <div
        v-if="hasEnd"
        class="ml-auto flex min-w-0 max-w-full flex-[1_1_auto] items-center justify-end gap-3 mobile:order-first mobile:ml-0"
      >
        <span
          v-if="count"
          class="min-w-0 truncate text-sm text-text-2 tabular-nums mobile:hidden"
          data-list-toolbar-count
        >{{ count }}</span>

        <IconField
          v-if="search !== undefined"
          class="max-w-[28rem] min-w-[15rem] flex-[1_1_16rem] mobile:max-w-full mobile:min-w-0"
        >
          <InputIcon class="pi pi-search" />
          <InputText
            :aria-label="searchLabel ?? searchPlaceholder"
            class="w-full"
            :model-value="search"
            :placeholder="searchPlaceholder"
            @update:model-value="value => emit('update:search', value ?? '')"
          />
        </IconField>

        <div
          v-if="$slots.actions"
          class="flex shrink-0 items-center gap-2"
        >
          <slot name="actions" />
        </div>
      </div>
    </div>
  </div>
</template>
