<script setup lang="ts">
import SafeImage from "../SafeImage.vue";

/**
 * A ListRowCard's `#lead` as a picture: the record's small thumbnail (never
 * the full image), lazy and decoded off the main thread. With none — or one
 * that fails, through SafeImage — a quiet placeholder keeps the column
 * aligned. Decorative (`alt=""`): the card's title names the thing.
 *
 *   <template #lead><ListRowThumb :src="machine.thumbnailUrl" placeholder-icon="pi pi-truck" /></template>
 *
 * `shape`: `square` (48px, the default) for most lists; `landscape` (4:3,
 * 72px wide folded, 96px wide) where the photos are landscape and the picture
 * is how the thing is chosen — the marketplace.
 */
withDefaults(defineProps<{
    src?: string | null
    shape?: "square" | "landscape"
    /** A PrimeIcons class for the no-picture placeholder. */
    placeholderIcon?: string
}>(), {
    src: undefined,
    shape: "square",
    placeholderIcon: "pi pi-image"
});
</script>

<template>
  <span
    class="grid shrink-0 place-items-center overflow-hidden rounded-control border border-border-2 bg-sunken text-text-3/60"
    :class="shape === 'landscape' ? 'aspect-4/3 w-18 list-row-wide:w-24' : 'size-12'"
    data-list-row-thumb
  >
    <SafeImage
      v-if="src"
      alt=""
      class="size-full min-w-0 object-cover"
      decoding="async"
      loading="lazy"
      :src="src"
    />
    <i
      v-else
      aria-hidden="true"
      class="text-lg"
      :class="placeholderIcon"
    />
  </span>
</template>
