<script setup lang="ts">
/**
 * A ListRowCard's `#lead` as a date block, 48px: the day large, the month
 * under it — for lists read by when (service visits, partner orders). The
 * page formats both (this package has no locale):
 *
 *   <template #lead><ListRowDate :day="dayOf(visit.date)" :month="monthOf(visit.date)" /></template>
 *
 * It is read as text ("14 sep"), so it needs no label of its own.
 */
defineProps<{
    day: string | number
    /** Short month name, e.g. "sep". Rendered in small caps. */
    month: string
    /**
     * The year, under the month (0.18.0): a list that spans the turn of a year
     * — a workshop's jobs — read «17 DES» for two different Decembers.
     */
    year?: string | number
}>();
</script>

<template>
  <span
    class="flex w-12 shrink-0 flex-col items-center justify-center rounded-control bg-sunken leading-none"
    :class="year ? 'h-14' : 'h-12'"
    data-list-row-date
  >
    <span class="text-lead font-semibold text-text tabular-nums">{{ day }}</span>
    <span class="mt-0.5 text-micro font-semibold tracking-wide text-text-3 uppercase">{{ month }}</span>
    <span
      v-if="year"
      class="mt-0.5 text-micro text-text-3 tabular-nums"
    >{{ year }}</span>
  </span>
</template>
