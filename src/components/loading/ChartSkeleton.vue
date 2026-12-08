<script setup lang="ts">
import Skeleton from "openvue/skeleton";

import SkeletonLine from "./SkeletonLine.vue";
import { useSkeletonRegion } from "./skeleton";

/**
 * A chart's place while its data loads: one block of the chart's height,
 * with a title line above and a row of legend keys under it when the chart
 * has them. Give it the chart's own height, so the page does not move when
 * the chart draws.
 *
 *   <ChartSkeleton v-if="isLoading" height="18rem" title legend />
 *   <Chart v-else … style="height: 18rem" />
 *
 * Announced once (`aria-busy`, one visually hidden «Laster»); the block is
 * hidden from a screen reader. Inside a SkeletonRegion it stays quiet.
 */
const props = withDefaults(defineProps<{
    /** The plot's height, as the chart is given it: "16rem", "320px". */
    height?: string
    /** A title line above the plot. */
    title?: boolean
    /** A row of legend keys under the plot. */
    legend?: boolean
    /** How many legend keys. */
    legendItems?: number
    /** What the status label says; `UI_LABELS.loading` («Laster») by default. */
    label?: string
}>(), {
    height: "16rem",
    title: false,
    legend: false,
    legendItems: 3,
    label: undefined
});

const { announce, statusLabel } = useSkeletonRegion(() => props.label);
</script>

<template>
  <div
    :aria-busy="announce || undefined"
    class="flex min-w-0 flex-col gap-3"
    data-chart-skeleton
  >
    <span
      v-if="announce"
      class="sr-only"
    >{{ statusLabel }}</span>
    <span
      v-if="title"
      class="text-h4"
    >
      <SkeletonLine width="12rem" />
    </span>
    <Skeleton
      data-chart-skeleton-plot
      :height="height"
      width="100%"
    />
    <span
      v-if="legend"
      aria-hidden="true"
      class="flex flex-wrap gap-x-4 gap-y-1 text-meta"
      data-chart-skeleton-legend
    >
      <span
        v-for="n in Math.max(1, legendItems)"
        :key="n"
        class="flex items-center gap-1.5"
      >
        <Skeleton
          size="0.75rem"
        />
        <SkeletonLine width="4rem" />
      </span>
    </span>
  </div>
</template>
