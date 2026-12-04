<script setup lang="ts">
import { computed, provide, useId, type VNode } from "vue";

import { useUiLabels } from "../../labels";
import { LIST_ROW_UNIFORM } from "./list-row";

/**
 * A list of ListRowCards: `ul.grid.gap-2.grid-cols-[minmax(0,1fr)]` (the
 * track pinned to a zero minimum, so a long title ellipsizes instead of
 * widening the page), with an optional heading in the service overview's
 * style — a small caps label, its count, and a hairline to the edge.
 *
 *   <ListRowGroup :heading="t('tradeIn.status.offerGiven')" :count="group.machines.length">
 *     <ListRowItem v-for="m in group.machines" :key="m.id">
 *       <ListRowCard … />
 *     </ListRowItem>
 *   </ListRowGroup>
 *
 * Children are `li`s: ListRowItem (needed for a `#control`), or a plain
 * `<li class="min-w-0">`. The list is named by the heading
 * (`aria-labelledby`), else by `label`.
 *
 * Loading: `busy` marks the list as loading (named "Laster" unless `label`
 * says otherwise); fill it with ListRowSkeleton rows, shaped like the cards:
 *
 *   <ListRowGroup v-if="isLoading" busy>
 *     <ListRowSkeleton :count="6" lead="landscape" :figures="1" />
 *   </ListRowGroup>
 *
 * `#action` sits at the end of the heading's hairline ("Vis alle"). Groups
 * stack with `grid gap-6` (or the page's own section spacing) between them.
 */
const props = withDefaults(defineProps<{
    heading?: string
    /** Shown beside the heading. */
    count?: number
    headingLevel?: 2 | 3
    /** The list's accessible name when there is no heading. */
    label?: string
    /** Loading: skeleton rows inside, `aria-busy` on the list. */
    busy?: boolean
    /** Every row the same height: rows reserve the reference and meta lines they lack (LIST_ROW_UNIFORM). */
    uniform?: boolean
}>(), {
    heading: undefined,
    count: undefined,
    headingLevel: 2,
    label: undefined,
    busy: false,
    uniform: false
});

provide(LIST_ROW_UNIFORM, props.uniform);

const slots = defineSlots<{
    default?: () => VNode[]
    action?: () => VNode[]
}>();

const headingId = useId();
const uiLabels = useUiLabels();

const listLabel = computed(() => {
    if (props.heading) return undefined;
    return props.label ?? (props.busy ? uiLabels.value.loading : undefined);
});
</script>

<template>
  <div
    class="grid min-w-0 gap-2"
    data-list-row-group
  >
    <div
      v-if="heading"
      class="flex min-w-0 items-center gap-3 px-1"
    >
      <!-- Text, a space, then the count: the list's accessible name reads
           "Tilbud gitt 2", not "Tilbud gitt2". -->
      <component
        :is="`h${headingLevel}`"
        :id="headingId"
        class="min-w-0 truncate text-[11px] font-semibold tracking-[0.14em] text-text-3 uppercase"
      >
        {{ heading }}
        <span
          v-if="count !== undefined"
          class="ml-2 font-medium tracking-normal tabular-nums"
        >{{ count }}</span>
      </component>
      <span
        aria-hidden="true"
        class="h-px min-w-4 flex-1 bg-border"
      />
      <slot
        v-if="slots.action"
        name="action"
      />
    </div>
    <ul
      :aria-busy="busy || undefined"
      :aria-label="listLabel"
      :aria-labelledby="heading ? headingId : undefined"
      class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2"
    >
      <slot />
    </ul>
  </div>
</template>
