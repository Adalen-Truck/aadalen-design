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
}>();
</script>

<template>
  <span
    class="flex size-12 shrink-0 flex-col items-center justify-center rounded-control bg-sunken leading-none"
    data-list-row-date
  >
    <span class="text-lead font-semibold text-text tabular-nums">{{ day }}</span>
    <span class="mt-0.5 text-micro font-semibold tracking-wide text-text-3 uppercase">{{ month }}</span>
  </span>
</template>
