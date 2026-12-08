<script setup lang="ts">
import { computed } from "vue";
import Skeleton from "openvue/skeleton";

import SkeletonLine from "./SkeletonLine.vue";
import { skeletonWidth, useSkeletonRegion, type TextSkeletonLead } from "./skeleton";

/**
 * Lines of text while they load: a note, a description, or a feed of
 * entries (an activity log, comments), each with a round avatar or a square
 * icon before it. Lines vary in width and the last is short, as text is.
 * The lines take the size of the text around them: set the text class the
 * real text will have on it or its parent.
 *
 *   <TextSkeleton :lines="3" />                              a paragraph
 *   <TextSkeleton :items="5" :lines="2" lead="avatar" />     an activity feed
 *
 * Announced once (`aria-busy`, one visually hidden «Laster»); the bars are
 * hidden from a screen reader. Inside a SkeletonRegion it stays quiet.
 */
const props = withDefaults(defineProps<{
    /** Lines per item. */
    lines?: number
    /** Items in the feed; 1 for a single block of text. */
    items?: number
    /** Before each item: `avatar` (a circle), `icon` (a small rounded square) or `none`. */
    lead?: TextSkeletonLead
    /** What the status label says; `UI_LABELS.loading` («Laster») by default. */
    label?: string
}>(), {
    lines: 3,
    items: 1,
    lead: "none",
    label: undefined
});

const { announce, statusLabel } = useSkeletonRegion(() => props.label);

const itemCount = computed(() => Math.max(0, props.items));
const lineCount = computed(() => Math.max(1, props.lines));

/** The last line of a block of more than one is short, as a paragraph's is. */
function lineWidth (item: number, line: number): string {
    if (lineCount.value > 1 && line === lineCount.value) return "40%";
    return lineCount.value === 1 ? skeletonWidth(item) : skeletonWidth(item + line * 3);
}
</script>

<template>
  <div
    :aria-busy="announce || undefined"
    class="grid min-w-0"
    :class="itemCount > 1 ? 'gap-4' : undefined"
    data-text-skeleton
  >
    <span
      v-if="announce"
      class="sr-only"
    >{{ statusLabel }}</span>
    <div
      v-for="i in itemCount"
      :key="i"
      aria-hidden="true"
      class="flex min-w-0 items-start gap-3"
      data-text-skeleton-item
    >
      <Skeleton
        v-if="lead === 'avatar'"
        class="shrink-0"
        shape="circle"
        size="2.5rem"
      />
      <Skeleton
        v-else-if="lead === 'icon'"
        class="shrink-0"
        size="2rem"
      />
      <span class="grid min-w-0 flex-1">
        <SkeletonLine
          v-for="l in lineCount"
          :key="l"
          :width="lineWidth(i, l)"
        />
      </span>
    </div>
  </div>
</template>
