<script setup lang="ts">
/**
 * An empty state on a flat detail page: one quiet line, no box. For a first-run
 * state that should say what to do, use a title plus a sentence instead.
 */
withDefaults(defineProps<{
    icon?: string
    text: string
}>(), {
    icon: undefined
});
</script>

<template>
  <p class="flex items-start gap-2 py-1 text-sm text-text-3">
    <i
      v-if="icon"
      aria-hidden="true"
      class="mt-[3px] text-[13px]"
      :class="icon"
    />
    <span>{{ text }}</span>
  </p>
</template>
