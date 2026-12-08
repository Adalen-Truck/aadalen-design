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
 * category it is. `ariaLabel` names the row («Filtrer på kategori»); give it wherever a
 * page has more than one row of chips.
 *
 * The row is a radio group (0.14.0), because it is one: exactly one chip is on. A screen
 * reader hears «Fullført, radio button, 2 of 4, checked», where `aria-pressed` made each chip
 * an independent toggle and picking one silently released another. One Tab stop for the
 * row, on the chip that is on; the arrow keys move along it and pick, Home and End jump to
 * the ends, as every radio group does.
 */
import { computed, nextTick, useTemplateRef } from "vue";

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

const chips = useTemplateRef<HTMLButtonElement[]>("chips");

/** The chip that takes the row's Tab stop: the one that is on, or the first if it is hidden. */
const tabStop = computed(() =>
    shownOptions.value.some(option => option.value === props.modelValue)
        ? props.modelValue
        : shownOptions.value[0]?.value);

const STEPS: Record<string, (index: number, last: number) => number> = {
    ArrowRight: (index, last) => (index === last ? 0 : index + 1),
    ArrowDown: (index, last) => (index === last ? 0 : index + 1),
    ArrowLeft: (index, last) => (index === 0 ? last : index - 1),
    ArrowUp: (index, last) => (index === 0 ? last : index - 1),
    Home: () => 0,
    End: (_index, last) => last
};

/** Arrow keys move along the row and pick, as in any radio group. */
async function onKeydown (event: KeyboardEvent, index: number): Promise<void> {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(index, shownOptions.value.length - 1);
    const option = shownOptions.value[next];
    if (!option) return;
    emit("update:modelValue", option.value);
    await nextTick();
    chips.value?.[next]?.focus();
}
</script>

<template>
  <div
    :aria-label="ariaLabel"
    class="hide-scrollbar flex flex-wrap gap-2 mobile:-mx-4 mobile:flex-nowrap mobile:overflow-x-auto mobile:px-4"
    role="radiogroup"
  >
    <button
      v-for="(option, index) in shownOptions"
      :key="option.value"
      ref="chips"
      :aria-checked="modelValue === option.value"
      class="tap-press tap-target relative flex h-[var(--filter-chip-height,34px)] shrink-0 items-center gap-1.5 rounded-control border px-[15px] text-meta font-semibold transition-colors"
      :class="modelValue === option.value
        ? 'border-graphite bg-graphite text-white'
        : 'border-border bg-paper text-text-2 hover:border-accent hover:text-accent'"
      role="radio"
      :tabindex="option.value === tabStop ? 0 : -1"
      type="button"
      @click="emit('update:modelValue', option.value)"
      @keydown="onKeydown($event, index)"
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
