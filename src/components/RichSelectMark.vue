<script setup lang="ts">
/**
 * The mark that leads a RichSelect option (and an OptionPickerSheet row): the
 * option's image, or its initials in a dark tile. Decorative: the option's
 * title names it. Draws nothing for an option with neither.
 */
withDefaults(defineProps<{
    image?: string | null
    initials?: string
    /** `sm` in the trigger (24px), `md` in the list (28px). */
    size?: "sm" | "md"
}>(), {
    image: null,
    initials: undefined,
    size: "md"
});
</script>

<template>
  <img
    v-if="image"
    alt=""
    class="shrink-0 rounded-control object-contain"
    :class="size === 'sm' ? 'size-6' : 'size-7'"
    :src="image"
  >
  <!-- The letters are drawn, not written (CSS content), so they are no part of the
       trigger's text: its visible text stays the title its name contains (WCAG 2.5.3). -->
  <span
    v-else-if="initials"
    aria-hidden="true"
    class="flex shrink-0 items-center justify-center rounded-control bg-ink text-micro font-semibold text-paper rich-select-initials"
    :class="size === 'sm' ? 'size-6' : 'size-7'"
    :data-initials="initials"
  />
</template>
