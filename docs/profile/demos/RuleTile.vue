<script setup lang="ts">
/**
 * One picture of a rule, marked right or wrong: the example on its ground,
 * a ✓ Do or ✗ Don't, and one line saying what it shows.
 */
withDefaults(defineProps<{
    ok: boolean
    caption: string
    /** The example's background, any CSS colour. White when left out. */
    ground?: string
}>(), { ground: "#FFFFFF" });
</script>

<template>
  <figure class="flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-paper">
    <div
      class="relative flex h-40 items-center justify-center overflow-hidden border-b border-border p-4"
      :style="{ background: ground }"
    >
      <slot />
    </div>
    <figcaption class="flex flex-col items-start gap-1.5 p-3 text-sm leading-snug text-text">
      <span
        class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
        :class="ok ? 'bg-status-ok-bg text-status-ok-fg' : 'bg-status-danger-bg text-status-danger-fg'"
      >
        <span aria-hidden="true">{{ ok ? "✓" : "✗" }}</span>
        {{ ok ? "Do" : "Don't" }}
      </span>
      {{ caption }}
    </figcaption>
  </figure>
</template>
