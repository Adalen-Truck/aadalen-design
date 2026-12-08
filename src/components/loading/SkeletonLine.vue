<script setup lang="ts">
import Skeleton from "openvue/skeleton";

import type { SkeletonLineAlign } from "./skeleton";

/**
 * One line of placeholder text, exactly as tall as one line of the text
 * around it: the bar sits in a box `1lh` high at the inherited font size. So
 * the same part fits a 13px table cell, a form's label and a key figure's
 * 22px value, and the box does not change height when the text arrives.
 *
 *   <Column …><template #body="{ data }">
 *     <SkeletonLine v-if="isSkeletonRow(data)" />
 *     <template v-else>{{ data.name }}</template>
 *   </template></Column>
 *
 *   <div class="kpi-value"><SkeletonLine v-if="loading" width="5rem" /> …</div>
 *
 * It says nothing to a screen reader (hidden): put it inside a SkeletonRegion,
 * or a kit skeleton, which announces the loading once.
 */
withDefaults(defineProps<{
    /** The bar's width: a CSS length or a percentage of the line. */
    width?: string
    /** `end` for a right-aligned column (amounts, dates in a number column). */
    align?: SkeletonLineAlign
}>(), {
    width: "70%",
    align: "start"
});
</script>

<template>
  <span
    aria-hidden="true"
    class="flex h-lh min-w-0 items-center"
    :class="align === 'end' ? 'justify-end' : undefined"
    data-skeleton-line
  >
    <Skeleton
      class="max-w-full"
      height="1em"
      :width="width"
    />
  </span>
</template>
