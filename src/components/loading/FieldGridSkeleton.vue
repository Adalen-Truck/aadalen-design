<script setup lang="ts">
import { computed } from "vue";
import Skeleton from "openvue/skeleton";

import SkeletonLine from "./SkeletonLine.vue";
import { skeletonWidth, useSkeletonRegion, type FieldGridSkeletonVariant } from "./skeleton";

/**
 * A dialog's or a panel's body while its record loads: label and value pairs
 * in a grid. `facts` is a read-only grid (a short label line over a value
 * line, DetailFact's sizes); `inputs` is a form (FormField's label over a
 * field of the form's height). Every column folds to one on a phone.
 *
 *   <Dialog …>
 *     <FieldGridSkeleton v-if="isLoading" :fields="8" :columns="2" />
 *     <MachineFacts v-else :machine="data" />
 *   </Dialog>
 *
 * Announced once (`aria-busy`, one visually hidden «Laster»); the bars are
 * hidden from a screen reader. Inside a SkeletonRegion it stays quiet.
 */
const props = withDefaults(defineProps<{
    /** How many label and value pairs. */
    fields?: number
    /** How many side by side (1–4); one on a phone. */
    columns?: 1 | 2 | 3 | 4
    /** `facts` (read-only values) or `inputs` (form fields). */
    variant?: FieldGridSkeletonVariant
    /** What the status label says; `UI_LABELS.loading` («Laster») by default. */
    label?: string
}>(), {
    fields: 6,
    columns: 2,
    variant: "facts",
    label: undefined
});

const { announce, statusLabel } = useSkeletonRegion(() => props.label);

const GRID: Record<1 | 2 | 3 | 4, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2 mobile:grid-cols-1",
    3: "grid-cols-3 mobile:grid-cols-1",
    4: "grid-cols-4 mobile:grid-cols-1"
};
const grid = computed(() => GRID[props.columns] ?? GRID[2]);
const count = computed(() => Math.max(0, props.fields));
</script>

<template>
  <div
    :aria-busy="announce || undefined"
    class="grid gap-x-4"
    :class="[grid, variant === 'inputs' ? 'gap-y-4' : 'gap-y-3']"
    data-field-grid-skeleton
  >
    <span
      v-if="announce"
      class="sr-only"
    >{{ statusLabel }}</span>
    <div
      v-for="n in count"
      :key="n"
      aria-hidden="true"
      class="flex min-w-0 flex-col gap-1"
      data-field-skeleton
    >
      <span :class="variant === 'inputs' ? 'text-sm' : 'text-meta'">
        <SkeletonLine :width="variant === 'inputs' ? '6rem' : '5rem'" />
      </span>
      <Skeleton
        v-if="variant === 'inputs'"
        height="var(--control-height)"
        width="100%"
      />
      <span
        v-else
        class="text-sm"
      >
        <SkeletonLine :width="skeletonWidth(n)" />
      </span>
    </div>
  </div>
</template>
