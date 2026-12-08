<script setup lang="ts">
import { computed, provide } from "vue";

import { useUiLabels } from "../../labels";
import { SKELETON_REGION } from "./skeleton";

/**
 * One loading announcement around placeholders the page puts together
 * itself: a row of the app's own key-figure tiles with a SkeletonLine in
 * each, or an OpenVue DataTable showing skeletonRows. While `busy`, the
 * region has `aria-busy` and one visually hidden «Laster» (`UI_LABELS.loading`,
 * or `label`); the kit's skeletons inside it stay quiet, so a screen reader
 * hears it once, not once per tile.
 *
 *   <SkeletonRegion :busy="isLoading">
 *     <DataTable :value="isLoading ? skeletonRows(12) : rows" …>
 *   </SkeletonRegion>
 *
 * A plain block `div`: it holds the layout of what is inside it, and stays
 * when `busy` turns false, so nothing moves when the data arrives.
 */
const props = withDefaults(defineProps<{
    /** Loading: `aria-busy` and the status label. Follow the first load, not a refetch. */
    busy?: boolean
    /** What the status label says; `UI_LABELS.loading` («Laster») by default. */
    label?: string
}>(), {
    busy: true,
    label: undefined
});

const uiLabels = useUiLabels();
provide(SKELETON_REGION, computed(() => props.busy));
</script>

<template>
  <div
    :aria-busy="busy || undefined"
    data-skeleton-region
  >
    <span
      v-if="busy"
      class="sr-only"
    >{{ label ?? uiLabels.loading }}</span>
    <slot />
  </div>
</template>
