<script setup lang="ts">
import type { VNode } from "vue";

import { LIST_ROW_FIGURE_WIDTH_CLASS, useListRowColumn, type ListRowFigureWidth } from "./list-row";

/**
 * One labelled figure in a ListRowCard's `#figures` slot. Wide, a fixed-width
 * column — the label small over the value — so the figures line up down the
 * list; folded, one "Label value" under the card's text.
 *
 *   <template #figures>
 *     <ListRowFigure :label="t('bids.list.columns.bid')" :value="bidText" emphasis="strong" />
 *     <ListRowFigure :label="t('bids.list.columns.asking')" :value="askingText" emphasis="quiet" />
 *   </template>
 *
 * - `width`: xs 4.5rem (a year) · sm 6rem · md 7rem (a price, the default) ·
 *   lg 9rem (the headline price, with `emphasis="lead"`) · xl 10rem (a place).
 * - `emphasis`: `lead` is set large on a wide card — at most one per card, and
 *   only for the figure the list is for (the asking price when shopping);
 *   `strong` a figure that is settled (an offer, your bid); `normal`; `quiet`
 *   one that is only indicative (an expected price).
 * - `mono` for identifiers only (a serial, an order number). Figures are already
 *   set in tabular figures, so years, hour meters and quantities need no flag.
 * - No value: a quiet dash in the column, and nothing when folded. Give
 *   `empty` to say it instead ("Pris ikke oppgitt"), folded too.
 * - `repeats-meta`: a column the card's meta line already carries ("2019 ·
 *   6 850 timer · Sandnes"). It shows only when every column fits, and then
 *   the meta line steps aside; it never folds.
 * - The default slot replaces the value text (e.g. a HighlightText).
 *
 * Render the same figures on every card of a list, value or not: the card
 * learns its column widths from them, and the columns must line up.
 */
const props = withDefaults(defineProps<{
    label: string
    value?: string | number | null
    /** Said, muted, when there is no value ("Pris ikke oppgitt"). */
    empty?: string
    width?: ListRowFigureWidth
    align?: "end" | "start"
    emphasis?: "lead" | "strong" | "normal" | "quiet"
    mono?: boolean
    repeatsMeta?: boolean
}>(), {
    value: undefined,
    empty: undefined,
    width: "md",
    align: "end",
    emphasis: "normal",
    mono: false,
    repeatsMeta: false
});

const slots = defineSlots<{
    default?: () => VNode[]
}>();

useListRowColumn(() => ({ width: props.width, repeatsMeta: props.repeatsMeta }));

// Read at render time: `slots` is not reactive, so a computed would miss a
// value slot that appears later.
const hasValue = () => Boolean(slots.default)
    || (props.value !== undefined && props.value !== null && String(props.value).trim() !== "");

const EMPHASIS = {
    lead: "font-semibold text-text list-row-wide:font-display list-row-wide:text-[17px] list-row-wide:leading-snug",
    strong: "font-semibold text-text",
    normal: "font-medium text-text",
    quiet: "font-medium text-text-2"
} as const;

/** Display, per state: never two display utilities racing on one element. */
function display (): string {
    if (props.repeatsMeta) return "hidden list-row-full:block";
    if (!hasValue() && !props.empty) return "hidden list-row-wide:block";
    return "inline-flex list-row-wide:block";
}

function valueClass (): string[] {
    return [
        hasValue() ? EMPHASIS[props.emphasis] : "font-medium text-text-3",
        props.mono ? "font-mono text-[13px]" : ""
    ];
}
</script>

<template>
  <span
    class="max-w-full min-w-0 flex-wrap items-baseline gap-x-1.5 text-[13px] list-row-folded:mt-1 list-row-wide:shrink-0 list-row-wide:text-sm"
    :class="[display(), LIST_ROW_FIGURE_WIDTH_CLASS[width], align === 'end' ? 'list-row-wide:text-right' : '']"
    data-list-row-figure
  >
    <span class="text-text-3 list-row-wide:block list-row-wide:truncate list-row-wide:text-[11.5px]">{{ label }}</span>
    <span
      class="whitespace-nowrap tabular-nums list-row-wide:block list-row-wide:truncate"
      :class="valueClass()"
      :title="align === 'start' && typeof value === 'string' ? value : undefined"
    >
      <slot>{{ hasValue() ? value : empty ?? "–" }}</slot>
    </span>
  </span>
</template>
