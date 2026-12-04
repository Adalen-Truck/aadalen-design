<script setup lang="ts">
import { computed } from "vue";
import Skeleton from "primevue/skeleton";

import { listRowBudget, listRowFoldAttrs, listRowGridClass, type ListRowColumn } from "./list-row";

/**
 * Loading rows for a ListRowCard list: the same surface, the same frame and
 * the same line boxes, so the list does not jump when the cards arrive. It
 * folds at the same width as the cards it stands in for, given the same
 * columns. Renders `count` list items — put it in a ListRowGroup with `busy`:
 *
 *   <ListRowGroup v-if="isLoading" busy>
 *     <ListRowSkeleton :count="6" lead="landscape" :figures="1" />
 *   </ListRowGroup>
 *
 * Match the card: `lead` (square — also for an icon or a date —, landscape
 * or none), `lines` (3 with an eyebrow line, 2 without), `figures` (how many
 * figure columns) and `status` (whether it has a status column).
 */
const props = withDefaults(defineProps<{
    count?: number
    lead?: "square" | "landscape" | "none"
    lines?: 2 | 3
    figures?: number
    status?: boolean
}>(), {
    count: 1,
    lead: "square",
    lines: 3,
    figures: 0,
    status: false
});

defineOptions({ inheritAttrs: false });

const columns = computed<ListRowColumn[]>(() =>
    Array.from({ length: props.figures }, () => ({ width: "md", repeatsMeta: false })));
const hasColumns = computed(() => props.figures > 0 || props.status);
const fold = computed(() => listRowFoldAttrs(listRowBudget(columns.value, props.status)));
const grid = computed(() => listRowGridClass(props.lead !== "none", hasColumns.value));
</script>

<template>
  <li
    v-for="n in count"
    :key="n"
    aria-hidden="true"
    class="surface-quiet flex min-w-0 items-stretch overflow-hidden p-0"
    data-list-row-skeleton
    v-bind="fold"
  >
    <span class="w-1 shrink-0" />
    <span class="@container/list-row min-w-0 flex-1">
      <span
        class="grid items-center gap-x-3 py-3 pr-3 pl-3 list-row-wide:gap-x-4 list-row-wide:pr-4"
        :class="grid"
      >
        <span
          v-if="lead !== 'none'"
          class="flex [grid-area:lead]"
        >
          <span
            class="block shrink-0"
            :class="lead === 'landscape' ? 'aspect-4/3 w-18 list-row-wide:w-24' : 'size-12'"
          >
            <Skeleton
              border-radius="var(--radius-control)"
              height="100%"
              width="100%"
            />
          </span>
        </span>

        <!-- Each bar in a box one line of its text tall (`h-lh` at that
             text's size), so the rows are exactly the cards' height. -->
        <span class="grid min-w-0 content-center gap-0.5 [grid-area:text]">
          <span
            v-if="lines === 3"
            class="flex h-lh items-center text-[12.5px]"
          >
            <Skeleton
              height="0.75rem"
              width="30%"
            />
          </span>
          <span class="flex h-lh items-center">
            <Skeleton
              height="1rem"
              width="65%"
            />
          </span>
          <span class="flex h-lh items-center text-[13px]">
            <Skeleton
              height="0.8125rem"
              width="45%"
            />
          </span>
        </span>

        <span
          v-if="hasColumns"
          class="flex min-w-0 flex-wrap items-center gap-x-3 [grid-area:cols] list-row-wide:flex-nowrap list-row-wide:gap-x-4"
        >
          <span
            v-for="f in figures"
            :key="f"
            class="grid justify-items-end text-[13px] list-row-folded:mt-1 list-row-wide:w-28 list-row-wide:gap-0.5"
          >
            <span class="hidden h-lh items-center text-[11.5px] list-row-wide:flex">
              <Skeleton
                height="0.625rem"
                width="4rem"
              />
            </span>
            <span class="flex h-lh items-center list-row-wide:text-sm">
              <Skeleton
                height="0.875rem"
                width="6rem"
              />
            </span>
          </span>
          <span
            v-if="status"
            class="order-first flex list-row-folded:mt-1 list-row-wide:order-none list-row-wide:w-36"
          >
            <Skeleton
              border-radius="var(--radius-control)"
              height="25px"
              width="6rem"
            />
          </span>
        </span>

        <span class="flex w-3 items-center [grid-area:trail]" />
      </span>
    </span>
  </li>
</template>
