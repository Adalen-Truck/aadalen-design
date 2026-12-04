<script setup lang="ts">
import { computed, inject, ref } from "vue";
import { DETAIL_FACTS_LAYOUT } from "./detail-facts";
import { useDetailAside } from "./detail-aside";

/**
 * One labelled fact inside DetailFacts. The value is the default slot (or
 * `value`); `mono` sets it in the identifier face, `empty` marks it as an
 * absence ("Not specified") in the muted colour. In the desktop side column the
 * `rows` layout drops its hairlines and is spaced instead.
 */
withDefaults(defineProps<{
    label: string
    value?: string | number
    mono?: boolean
    empty?: boolean
}>(), {
    value: undefined,
    mono: false,
    empty: false
});

const layout = inject(DETAIL_FACTS_LAYOUT, ref("stack"));
const inAside = useDetailAside();

const rowClass = computed(() => {
    if (layout.value !== "rows") return "grid gap-0.5 mobile:border-b mobile:border-border-2 mobile:py-2.5 mobile:last:border-b-0";
    return inAside
        ? "flex items-baseline justify-between gap-4 py-1.5"
        : "flex items-baseline justify-between gap-4 border-b border-border-2 py-2.5 last:border-b-0 mobile:min-h-11 mobile:items-center";
});
</script>

<template>
  <!-- grid: dt and dd are cells of the parent grid, so no wrapper. -->
  <template v-if="layout === 'grid'">
    <dt class="text-text-3 mobile:flex mobile:min-h-11 mobile:items-center mobile:border-b mobile:border-border-2">
      {{ label }}
    </dt>
    <dd
      class="min-w-0 wrap-break-word mobile:flex mobile:min-h-11 mobile:items-center mobile:justify-end mobile:border-b mobile:border-border-2 mobile:text-right"
      :class="[empty ? 'text-text-3' : 'text-text', mono ? 'font-mono text-[13px]' : 'tabular-nums']"
    >
      <slot>{{ value }}</slot>
    </dd>
  </template>
  <!-- rows: a long label wraps within its share rather than squeezing the value
       (nb labels like "Merke påmontert utstyr" at 320px); a phone row is at
       least 44px, as the handoff's mobile rows are. -->
  <div
    v-else
    :class="rowClass"
  >
    <dt :class="layout === 'rows' ? 'max-w-[55%] text-text-2' : 'text-[13px] font-medium text-text-2'">
      {{ label }}
    </dt>
    <dd
      class="min-w-0 wrap-break-word"
      :class="[
        layout === 'rows' ? 'text-right font-medium' : 'text-[14.5px]',
        empty ? 'text-text-3' : 'text-text',
        mono ? 'font-mono text-[13.5px]' : 'tabular-nums'
      ]"
    >
      <slot>{{ value }}</slot>
    </dd>
  </div>
</template>
