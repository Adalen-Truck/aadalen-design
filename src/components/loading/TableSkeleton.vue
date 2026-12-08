<script setup lang="ts">
import { computed } from "vue";
import Skeleton from "openvue/skeleton";

import SkeletonLine from "./SkeletonLine.vue";
import { skeletonWidth, useSkeletonRegion, type TableSkeletonDensity } from "./skeleton";

/**
 * A table's first load, before the table itself is drawn: grey bars in a
 * table of the same rows, cells and frame, shown in its place. DataTable uses
 * it for its own table view. Each cell is one line of the table's text tall,
 * so with the same `density` the rows are the real rows' height.
 *
 *   <TableSkeleton v-if="isLoading && !rows" :columns="5" :rows="8" />
 *   <table v-else …>
 *
 * For an OpenVue DataTable, prefer skeletonRows with a SkeletonLine in the
 * body slot (see SkeletonLine): the table keeps its own header, filter row
 * and column widths, which a table drawn beside it cannot know.
 *
 * Announced once (`aria-busy`, one visually hidden «Laster»); the bars are
 * hidden from a screen reader. Inside a SkeletonRegion it stays quiet.
 */
const props = withDefaults(defineProps<{
    /** How many columns, or each column's width (CSS lengths: "8rem", "30%"). */
    columns?: number | string[]
    /** How many body rows. Enough to fill what the table will show. */
    rows?: number
    /** The header row; off for a table that has none. */
    header?: boolean
    /**
     * `comfortable` is DataTable's cells (16px across, 12px down); `compact`
     * is OpenVue's `size="small"` DataTable, read from its own padding tokens,
     * so an app's preset that makes it denser applies here too.
     */
    density?: TableSkeletonDensity
    /** DataTable's narrow status mark before the first column. */
    status?: boolean
    /** The card frame (border, corners, shadow); off inside a frame of the page's own. */
    framed?: boolean
    /** What the status label says; `UI_LABELS.loading` («Laster») by default. */
    label?: string
}>(), {
    columns: 4,
    rows: 5,
    header: true,
    density: "comfortable",
    status: false,
    framed: true,
    label: undefined
});

const { announce, statusLabel } = useSkeletonRegion(() => props.label);

const widths = computed(() => (Array.isArray(props.columns) ? props.columns : undefined));
const columnCount = computed(() => (Array.isArray(props.columns) ? props.columns.length : Math.max(1, props.columns)));
const rowCount = computed(() => Math.max(0, props.rows));

const headCell = computed(() => (props.density === "compact"
    ? "p-[var(--p-datatable-header-cell-sm-padding,0.375rem_0.5rem)]"
    : "px-4 py-3 text-xs"));
const bodyCell = computed(() => (props.density === "compact"
    ? "p-[var(--p-datatable-body-cell-sm-padding,0.375rem_0.5rem)]"
    : "px-4 py-3"));
</script>

<template>
  <div
    :aria-busy="announce || undefined"
    class="overflow-hidden"
    :class="framed ? 'rounded-[var(--radius-card)] border border-border bg-paper shadow-[var(--shadow-card)]' : undefined"
    data-table-skeleton
  >
    <span
      v-if="announce"
      class="sr-only"
    >{{ statusLabel }}</span>
    <table
      aria-hidden="true"
      class="min-w-full text-sm"
      :class="widths ? 'table-fixed' : undefined"
    >
      <colgroup v-if="widths">
        <col
          v-if="status"
          class="w-5"
        >
        <col
          v-for="(width, ci) in widths"
          :key="ci"
          :style="{ width }"
        >
      </colgroup>
      <thead v-if="header">
        <tr>
          <th
            v-if="status"
            class="w-1 border-b border-border bg-paper py-3 pl-4 pr-0"
          />
          <th
            v-for="c in columnCount"
            :key="c"
            class="border-b border-border bg-paper text-left font-normal"
            :class="headCell"
          >
            <SkeletonLine width="5rem" />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="r in rowCount"
          :key="r"
          class="bg-paper"
          data-table-skeleton-row
        >
          <td
            v-if="status"
            class="border-b border-border-2 py-3 pl-4 pr-0"
          >
            <Skeleton
              height="1.5rem"
              width="0.25rem"
            />
          </td>
          <td
            v-for="c in columnCount"
            :key="c"
            class="border-b border-border-2"
            :class="bodyCell"
          >
            <SkeletonLine :width="skeletonWidth(r + c * 2)" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
