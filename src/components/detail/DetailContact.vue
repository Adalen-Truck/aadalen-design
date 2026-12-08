<script setup lang="ts">
import { computed } from "vue";

/**
 * A person on a detail page: a round avatar with their initials (accent-tinted),
 * their name and their role. Ways to reach them follow as DetailActionRows.
 */
const props = withDefaults(defineProps<{
    name: string
    role?: string
}>(), {
    role: undefined
});

const initials = computed(() =>
    props.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]!.toUpperCase()).join("") || "?"
);
</script>

<template>
  <div class="flex min-w-0 items-center gap-3 py-1">
    <span
      aria-hidden="true"
      class="grid size-9 shrink-0 place-items-center rounded-full bg-accent/12 text-caption font-semibold text-accent-ink"
    >{{ initials }}</span>
    <span class="min-w-0">
      <span class="block truncate text-sm font-normal text-text">{{ name }}</span>
      <span
        v-if="role"
        class="block truncate text-meta text-text-3"
      >{{ role }}</span>
    </span>
  </div>
</template>
