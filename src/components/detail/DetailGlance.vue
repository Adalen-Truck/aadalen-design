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
 *
 * `loading` (0.15.0): the figures are on their way. Each item keeps its label
 * and icon, and a grey bar stands in for its figure, one line of the figure's
 * size, so nothing moves when the numbers arrive. The strip is announced once
 * (`aria-busy`, one visually hidden «Laster»), and stays quiet inside a
 * SkeletonRegion. Only for the first load: a refetch keeps the old figures.
 */
import { computed, provide } from "vue";
import { useSkeletonRegion } from "../loading/skeleton";
import { DETAIL_GLANCE_LOADING, DETAIL_GLANCE_VARIANT, type DetailGlanceVariant } from "./glance-tone";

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
    /** The figures are loading: a bar in place of each figure, announced once. */
    loading?: boolean
    /** What the status label says while loading; `UI_LABELS.loading` («Laster») by default. */
    loadingLabel?: string
}>(), {
    ruleTop: true,
    fit: false,
    variant: "strip",
    loading: false,
    loadingLabel: undefined
});

// The status label is a sibling of the <dl>, which may only hold its groups.
defineOptions({ inheritAttrs: false });

// Read once: a glance does not change its kind while it is shown.
provide(DETAIL_GLANCE_VARIANT, props.variant);
provide(DETAIL_GLANCE_LOADING, computed(() => props.loading));

const { announce, statusLabel } = useSkeletonRegion(() => props.loadingLabel);
</script>

<template>
  <span
    v-if="loading && announce"
    class="sr-only"
  >{{ statusLabel }}</span>
  <dl
    v-if="variant === 'cards'"
    v-bind="$attrs"
    :aria-busy="loading || undefined"
    class="mt-5 grid grid-cols-2 gap-3 [.aadalen-page-stack>&]:mt-0 lg:flex lg:[&>*]:flex-1 lg:[&>*]:basis-0"
  >
    <slot />
  </dl>
  <dl
    v-else
    v-bind="$attrs"
    :aria-busy="loading || undefined"
    class="mt-5 flex border-b [.aadalen-page-stack>&]:mt-0 border-border [&>*]:min-w-0 [&>*]:py-[18px] [&>*]:pr-5 [&>*+*]:border-l [&>*+*]:border-border-2 [&>*+*]:pl-5 [&:has(>:nth-child(4))]:max-glance:grid [&:has(>:nth-child(4))]:max-glance:grid-cols-2 [&:has(>:nth-child(4))]:max-glance:[&>*:nth-child(odd)]:border-l-0 [&:has(>:nth-child(4))]:max-glance:[&>*:nth-child(odd)]:pl-0 [&:has(>:nth-child(4))]:max-glance:[&>*:nth-child(n+3)]:border-t"
    :class="[
      ruleTop ? 'border-t' : '',
      fit
        ? '[&>*]:flex-auto max-sm:flex! max-sm:flex-col max-sm:[&>*]:flex max-sm:[&>*]:items-baseline max-sm:[&>*]:justify-between max-sm:[&>*]:gap-4 max-sm:[&>*]:py-2.5 max-sm:[&>*]:pr-0 max-sm:[&>*+*]:border-l-0 max-sm:[&>*+*]:border-t max-sm:[&>*+*]:pl-0 max-sm:[&_dt]:mb-0 max-sm:[&_dd]:text-right'
        : '[&>*]:flex-1 [&>*]:basis-0'
    ]"
  >
    <slot />
  </dl>
</template>
