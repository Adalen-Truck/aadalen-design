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
    class="shrink-0 rounded-md object-contain"
    :class="size === 'sm' ? 'size-6' : 'size-7'"
    :src="image"
  >
  <span
    v-else-if="initials"
    aria-hidden="true"
    class="flex shrink-0 items-center justify-center rounded-md bg-ink text-micro font-semibold text-paper"
    :class="size === 'sm' ? 'size-6' : 'size-7'"
  >{{ initials }}</span>
</template>
