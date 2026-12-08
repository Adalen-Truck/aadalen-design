<script setup lang="ts" generic="T extends string">
/**
 * The app's one filter idiom: a row of mutually exclusive chips, each optionally
 * carrying a count. On a phone the row scrolls sideways, bleeding to the screen
 * edges; on wider screens it wraps, so no chip hides off the edge of a desktop
 * page behind a scrollbar nobody sees.
 *
 * Prefer this over a `<Select>` whenever the choices are a small, fixed set of
 * states the user picks between (all / planned / completed). A Select is still
 * right for open-ended or multi-value lists — locations, price buckets, anything
 * that would overflow the row.
 *
 * Counts are optional because they are not always honest: a count taken from one
 * page of a server-paginated list contradicts itself as soon as the user pages,
 * and a wrong number beside a filter is worse than no number. Pass `count` only
 * where the figure covers the whole set.
 *
 * Chips that match nothing are hidden by default — "Utløpt 0" on every skills
 * page is noise, not information. Pass `:hide-empty="false"` where the counts
 * move with the search box: a row that reflows while you type rearranges 34px
 * targets under your thumb. See visibleChips for the two chips it always keeps.
 *
 * A chip is 34px, sized for the phone's sticky header. Beside the inputs of a
 * desktop filter row it would sit a head shorter than them, so ListToolbar
 * sets `--filter-chip-height` to the form fields' height and the chips match.
 *
 * `attention` marks a count as something waiting on the reader (requests to
 * approve). It tints the count in the warn tone, but only while the count is
 * above zero and the chip isn't selected. A zero never draws the eye, and the
 * selected chip already has the ink.
 *
 * `color` puts a dot of that colour before the label (0.12.0): a category the user
 * gave its own colour («HMS», «Miljø»), as TryggJobb's avvik and årshjul show them.
 * The colour is data, not a token, so it is set inline; the label still says which
 * category it is. `ariaLabel` names the row as a group («Filtrer på kategori») where a
 * page has more than one row of chips.
 */
import { computed } from "vue";

import { visibleChips } from "./filter-chips-visibility";

type ChipOption = { label: string; value: T; count?: number; attention?: boolean; color?: string };

function countClass (option: ChipOption, selected: boolean): string {
    if (selected) return "text-white/70";
    return option.attention && (option.count ?? 0) > 0 ? "font-semibold text-status-warn-fg" : "text-text-3";
}

const props = withDefaults(defineProps<{
    modelValue: T
    options: ChipOption[]
    hideEmpty?: boolean
    ariaLabel?: string
}>(), {
    hideEmpty: true,
    ariaLabel: undefined
});

const shownOptions = computed(() => visibleChips(props.options, props.modelValue, props.hideEmpty));

const emit = defineEmits<{
    (event: "update:modelValue", value: T): void
}>();
</script>

<template>
  <div
    :aria-label="ariaLabel"
    class="hide-scrollbar flex flex-wrap gap-2 mobile:-mx-4 mobile:flex-nowrap mobile:overflow-x-auto mobile:px-4"
    :role="ariaLabel ? 'group' : undefined"
  >
    <button
      v-for="option in shownOptions"
      :key="option.value"
      :aria-pressed="modelValue === option.value"
      class="tap-press tap-target relative flex h-[var(--filter-chip-height,34px)] shrink-0 items-center gap-1.5 rounded-control border px-[15px] text-meta font-semibold transition-colors"
      :class="modelValue === option.value
        ? 'border-graphite bg-graphite text-white'
        : 'border-border bg-paper text-text-2 hover:border-accent hover:text-accent'"
      type="button"
      @click="emit('update:modelValue', option.value)"
    >
      <span
        v-if="option.color"
        aria-hidden="true"
        class="size-2 shrink-0 rounded-full"
        :style="{ backgroundColor: option.color }"
      />
      {{ option.label }}
      <span
        v-if="option.count !== undefined"
        class="tabular-nums"
        :class="countClass(option, modelValue === option.value)"
      >{{ option.count }}</span>
    </button>
  </div>
</template>
