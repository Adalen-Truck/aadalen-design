<script setup lang="ts">
import { provide, toRef } from "vue";
import { DETAIL_FACTS_LAYOUT, type DetailFactsLayout } from "./detail-facts";

/**
 * A list of labelled facts (DetailFact) on a flat detail page.
 *
 *   stack  label over value, rows spaced — side columns ("Ordreinformasjon")
 *   rows   label left, value right, solid hairlines between — main-column
 *          summaries ("Invoice summary")
 *   grid   a fixed label column beside the values — dense side panels
 *          ("Machine details", "Om rollen"); `labelWidth` sets the column
 *
 * On a phone every layout becomes 44px rows between hairlines.
 */
const props = withDefaults(defineProps<{
    layout?: DetailFactsLayout
    /** Width of the label column in `grid` layout, in px. */
    labelWidth?: number
}>(), {
    layout: "stack",
    labelWidth: 112
});

provide(DETAIL_FACTS_LAYOUT, toRef(props, "layout"));
</script>

<template>
  <dl
    class="min-w-0 text-sm"
    :class="{
      'grid gap-3 mobile:gap-0': layout === 'stack',
      'grid': layout === 'rows',
      'grid grid-cols-[var(--fact-label)_minmax(0,1fr)] items-baseline gap-x-3 gap-y-[11px] mobile:gap-y-0': layout === 'grid'
    }"
    :style="layout === 'grid' ? { '--fact-label': `${labelWidth}px` } : undefined"
  >
    <slot />
  </dl>
</template>
