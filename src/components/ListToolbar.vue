<script setup lang="ts">
/**
 * The row above a list: its filters on the left, the search and the page's
 * actions ending the row on the right.
 *
 * The search has a fixed width. Stretched across whatever the filters left
 * over, it made the row read as unfinished, and a long chip row squeezed it
 * to nothing. The filters get a column of their own that wraps inside itself,
 * so a long chip row (the catalogue's categories) grows downwards while the
 * search stays at the top right. Only when the filters' 24rem and the search
 * cannot share a line does the search move under them, still on the right.
 *
 * On a phone it stacks, search first: the search is the anchor of a list page
 * there. Most pages show this row on desktop only, because the phone's sticky
 * header carries the search and the chips.
 *
 * `align="end"` lines the row up on its bottom edge, for filters with a
 * caption above the control (FilterRange). Chips centre.
 *
 * Chips in the row are as tall as its form fields (`--control-height`: 40px
 * on a desktop; theme.css, "Control density"), set through `--filter-chip-height`, so
 * "Alle · Åpne · Sendt" does not sit a head shorter than the Select beside it.
 * On a phone they keep their 34px.
 *
 * `count` ("124 kommandoer") sits right before the search, muted: it says how
 * much the search and the filters are working over. Not in the filter row,
 * where it read as one more filter. Orienting, not informing, so a phone
 * leaves it out.
 */
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";

withDefaults(defineProps<{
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
</script>

<template>
  <div
    class="flex min-w-0 flex-wrap gap-3 [--filter-chip-height:var(--control-height)] mobile:grid mobile:grid-cols-[minmax(0,1fr)] mobile:[--filter-chip-height:34px]"
    :class="align === 'end' ? 'items-end' : 'items-baseline'"
    data-list-toolbar
  >
    <div
      v-if="$slots.default"
      class="flex min-w-0 flex-[1_1_24rem] flex-wrap gap-3"
      :class="align === 'end' ? 'items-end' : 'items-baseline'"
    >
      <slot />
    </div>

    <div
      v-if="search !== undefined || count || $slots.actions"
      class="ml-auto flex min-w-0 max-w-full items-center gap-3 mobile:order-first mobile:ml-0"
    >
      <span
        v-if="count"
        class="min-w-0 truncate text-sm text-text-2 tabular-nums mobile:hidden"
        data-list-toolbar-count
      >{{ count }}</span>

      <IconField
        v-if="search !== undefined"
        class="w-[28rem] min-w-0 max-w-full mobile:w-full"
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
</template>
