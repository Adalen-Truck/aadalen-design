<script setup lang="ts">
import type { DetailStatusTone } from "../../types/detail";

/**
 * A ListRowCard's `#lead` as an icon in a 48px well — for things without a
 * picture (a location, a document, a person without a photo).
 *
 *   <template #lead><ListRowIcon icon="pi pi-map-marker" /></template>
 *
 * `tone`: `accent` (the default) for a kind of thing; a status tone only when
 * the icon itself says the state (a failed sync) — the rail and the badge
 * usually say that already, and three signals for one state is noise.
 */
withDefaults(defineProps<{
    /** A PrimeIcons class. */
    icon: string
    tone?: "accent" | DetailStatusTone
}>(), {
    tone: "accent"
});

const TONES = {
    accent: "bg-accent-soft text-accent",
    ok: "bg-status-ok-bg text-status-ok-fg",
    warn: "bg-status-warn-bg text-status-warn-fg",
    info: "bg-status-info-bg text-status-info-fg",
    danger: "bg-status-danger-bg text-status-danger-fg",
    neutral: "bg-sunken text-text-2"
} as const;
</script>

<template>
  <span
    aria-hidden="true"
    class="grid size-12 shrink-0 place-items-center rounded-control"
    :class="TONES[tone]"
    data-list-row-icon
  >
    <i
      class="text-lg"
      :class="icon"
    />
  </span>
</template>
