<script setup lang="ts">
/**
 * One fact in a DetailGlance: a sentence-case label, the value in the display
 * face at 17px, and an optional muted sub-line (`sub` slot). A value that is an
 * absence ("Not scheduled") passes `muted`.
 */
withDefaults(defineProps<{
    label: string
    value?: string
    muted?: boolean
}>(), {
    value: undefined,
    muted: false
});
</script>

<template>
  <div>
    <dt class="mb-[5px] flex items-center gap-1.5 text-[12.5px] text-text-3">
      <slot name="label">
        {{ label }}
      </slot>
    </dt>
    <dd class="min-w-0">
      <!-- The value truncates in a narrow strip; the title keeps it readable. -->
      <span
        class="block truncate font-display text-[17px] font-semibold tabular-nums"
        :class="muted ? 'text-text-3' : 'text-text'"
        :title="value"
      >
        <slot>{{ value }}</slot>
      </span>
      <span
        v-if="$slots.sub"
        class="mt-[3px] block truncate text-[13px] text-text-3"
      ><slot name="sub" /></span>
    </dd>
  </div>
</template>
