<script setup lang="ts">
import { computed } from "vue";
import type { DetailStatusTone } from "../../types/detail";
import { statusBadgeView, type StatusBadgeMark, type StatusBadgeSize } from "./status-badge";

/**
 * THE status badge — the one way the app says a status: list rows
 * (ListRowCard's `#status`), detail sublines, table cells. It replaces the
 * dot pill, the custom tinted pills, `TradeInStatusBadge`'s own look and
 * PrimeVue `Tag` for statuses.
 *
 * A filled tag in the status's colour pair — pale fill, dark text and mark,
 * a hairline of the same colour — chosen over the outlined tag with only a
 * coloured mark (the dev tweak that compared them, 2026-09-30), because the
 * state reads at a glance down a list. A neutral status (skipped, cancelled,
 * a category) has no colour: a faint fill with no icon, or an outline when it
 * carries a mark. `data-tone` names the tone, for tests and page CSS.
 *
 *   <DetailStatusBadge tone="warn" :label="t('tradeIn.status.offerGiven')" />
 *   <DetailStatusBadge tone="info" label="Planlagt" icon="pi pi-calendar" />
 *   <DetailStatusBadge tone="ok" label="Sendt" mark="dot" size="sm" />   // a dense table
 *
 * - `tone` carries health, not progress: `warn` is "needs attention" (due
 *   soon, waiting on the reader), never a normal step such as "assigned" or
 *   "in progress" — those are `info`. `danger` is overdue or failed.
 * - `icon` overrides the tone's default icon (a PrimeIcons class). Pass one
 *   that says the state ("pi pi-send" for submitted), never decoration.
 * - `mark="dot"` swaps the icon for a 6px dot — the admin tables' dot pill.
 * - `size="sm"` (21px) for dense rows and table cells; the default `md`
 *   (25px) everywhere else, list-row status columns included.
 *
 * Don't: recolour it by hand, or put a Tag beside it. Don't use it for a
 * count or a category chip (ListRowCard's `chip` is that).
 */
const props = withDefaults(defineProps<{
    tone: DetailStatusTone
    label: string
    icon?: string
    mark?: StatusBadgeMark
    size?: StatusBadgeSize
}>(), {
    icon: undefined,
    mark: "icon",
    size: "md"
});

const view = computed(() => statusBadgeView(props));
</script>

<template>
  <!-- Tall by line-height, not a fixed height, and baseline-aligned inside:
       the badge's baseline is then its label's, so in a subline (badge ·
       AO number · text) every word sits on one line of type instead of each
       box being centred on its own font metrics. The mark alone is centred. -->
  <span
    class="inline-flex min-w-0 items-baseline rounded-control font-medium whitespace-nowrap"
    :class="view.badge"
    data-status-badge
    :data-tone="tone"
  >
    <span
      v-if="view.dot"
      aria-hidden="true"
      :class="view.dot"
    />
    <i
      v-else-if="view.icon"
      aria-hidden="true"
      :class="[view.icon, view.iconClass]"
    />
    <span class="truncate">{{ label }}</span>
  </span>
</template>
