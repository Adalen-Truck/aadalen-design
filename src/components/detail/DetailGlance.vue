<script setup lang="ts">
/**
 * The overview strip under a detail page's title: a row of 2–4 headline facts
 * (DetailGlanceItem), transparent, between hairlines, each after the first
 * divided off by a fainter one.
 *
 * A strip of four folds into a 2×2 grid below 1180px, phones included (one per
 * row would spend a screen-height on four figures); a strip of two or three
 * stays one row at every width (short figures fit, and a 2+1 fold reads as a
 * mistake). The fold keys off the item count with :has(), so pages don't have
 * to say how many they passed.
 *
 * Under a record page's title it keeps its own space above (mt-5); placed
 * straight in PageLayout it takes the layout's gap instead, as every other row
 * there does, rather than both (0.9.2).
 *
 * `fit` sizes the items to their content instead of sharing the width equally,
 * for strips that mix short figures with a name that must not be cut off. Below
 * 640px such a strip becomes label/value rows, since no phone fits a name and
 * two figures side by side — four items too, over the 2×2 fold.
 */
import { provide } from "vue";
import { DETAIL_GLANCE_VARIANT, type DetailGlanceVariant } from "./glance-tone";

const props = withDefaults(defineProps<{
    /** A rule above the strip; off when the title block already draws one. */
    ruleTop?: boolean
    fit?: boolean
    /**
     * `cards` (0.10.0): one card per figure, in a row of up to four (two across
     * on a phone), as TryggJobb's summaries: for a page whose figures are the
     * first thing read (a status page, a statistics page). `ruleTop` and `fit`
     * do not apply.
     */
    variant?: DetailGlanceVariant
}>(), {
    ruleTop: true,
    fit: false,
    variant: "strip"
});

// Read once: a glance does not change its kind while it is shown.
provide(DETAIL_GLANCE_VARIANT, props.variant);
</script>

<template>
  <dl
    v-if="variant === 'cards'"
    class="mt-5 grid grid-cols-2 gap-3 [.aadalen-page-stack>&]:mt-0 lg:flex lg:[&>*]:flex-1 lg:[&>*]:basis-0"
  >
    <slot />
  </dl>
  <dl
    v-else
    class="mt-5 flex border-b [.aadalen-page-stack>&]:mt-0 border-border [&>*]:min-w-0 [&>*]:py-[18px] [&>*]:pr-5 [&>*+*]:border-l [&>*+*]:border-border-2 [&>*+*]:pl-5 [&:has(>:nth-child(4))]:max-[1180px]:grid [&:has(>:nth-child(4))]:max-[1180px]:grid-cols-2 [&:has(>:nth-child(4))]:max-[1180px]:[&>*:nth-child(odd)]:border-l-0 [&:has(>:nth-child(4))]:max-[1180px]:[&>*:nth-child(odd)]:pl-0 [&:has(>:nth-child(4))]:max-[1180px]:[&>*:nth-child(n+3)]:border-t"
    :class="[
      ruleTop ? 'border-t' : '',
      fit
        ? '[&>*]:flex-auto max-[640px]:flex! max-[640px]:flex-col max-[640px]:[&>*]:flex max-[640px]:[&>*]:items-baseline max-[640px]:[&>*]:justify-between max-[640px]:[&>*]:gap-4 max-[640px]:[&>*]:py-2.5 max-[640px]:[&>*]:pr-0 max-[640px]:[&>*+*]:border-l-0 max-[640px]:[&>*+*]:border-t max-[640px]:[&>*+*]:pl-0 max-[640px]:[&_dt]:mb-0 max-[640px]:[&_dd]:text-right'
        : '[&>*]:flex-1 [&>*]:basis-0'
    ]"
  >
    <slot />
  </dl>
</template>
