<script setup lang="ts">
import type { VNode } from "vue";

/**
 * A detail section with nothing in it yet: a small, light row that says so,
 * what goes here (`hint`) and, in `#action`, the one way to add it. It keeps
 * the section's heading — every section keeps its place on the page — but
 * reads as a slot waiting to be filled, not as missing content.
 *
 *   <DetailSection :title="t('lines')">
 *     <DetailEmpty icon="pi pi-list" :text="t('noLines')" :hint="t('linesHint')">
 *       <template #action><Button size="small" variant="text" … /></template>
 *     </DetailEmpty>
 *   </DetailSection>
 *
 * Before 0.18.0 this was one grey line, which, under a heading and inside a
 * section's padding, read as a gap rather than a state (portal QA,
 * 2026-12-23). For a whole page or list with nothing in it, use EmptyState.
 */
withDefaults(defineProps<{
    /** A PrimeIcons class for what the section holds; a neutral mark without. */
    icon?: string
    text: string
    /** One short line on what goes here, under the text. */
    hint?: string
}>(), {
    icon: undefined,
    hint: undefined
});

const slots = defineSlots<{ action?: () => VNode[] }>();
</script>

<template>
  <div
    class="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-control border border-dashed border-border bg-paper px-3.5 py-2.5 text-sm"
    data-detail-empty
  >
    <span
      aria-hidden="true"
      class="grid size-7 shrink-0 place-items-center rounded-full bg-sunken text-text-3"
    >
      <i
        class="text-[13px]"
        :class="icon ?? 'pi pi-minus'"
      />
    </span>
    <span class="grid min-w-0 flex-[1_1_12rem] gap-0.5">
      <span class="text-text-2">{{ text }}</span>
      <span
        v-if="hint"
        class="text-meta text-text-3"
      >{{ hint }}</span>
    </span>
    <span
      v-if="slots.action"
      class="-my-1 flex shrink-0 items-center gap-2"
    >
      <slot name="action" />
    </span>
  </div>
</template>
