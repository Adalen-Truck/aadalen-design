<script setup lang="ts">
/** A colour: its patch, its name and its value, with what it is for. */
defineProps<{
    /** Any CSS colour: a hex, or `var(--color-accent)`. */
    color: string
    name: string
    value?: string
    use?: string
    /** Draw the patch's edge, for a colour close to white. */
    edge?: boolean
}>();
</script>

<template>
  <div class="flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-paper">
    <div
      class="h-20"
      :class="edge ? 'border-b border-border' : ''"
      :style="{ background: color }"
    />
    <div class="flex flex-col gap-0.5 p-3">
      <span class="text-sm font-semibold text-text">{{ name }}</span>
      <code
        v-if="value"
        class="font-mono text-xs text-text-2"
      >{{ value }}</code>
      <span
        v-if="use"
        class="mt-1 text-xs leading-snug text-text-3"
      >{{ use }}</span>
    </div>
  </div>
</template>
