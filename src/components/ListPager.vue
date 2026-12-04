<script setup lang="ts">
/**
 * The app's one pagination strip: page context on the left, prev / numbered
 * pages / next on the right.
 *
 * Used both by `<DataTable>` for server-paginated tables and directly by list
 * pages that hold every row client-side (machines, locations, the catalogue)
 * because their filter chips carry whole-set counts. Either way the control is
 * the same, so it lives here rather than being re-rolled per page.
 *
 * `label` is the page context the caller renders ("Side 2 av 7 (134 totalt)");
 * without it, and for the prev/next buttons' accessible names, the strip uses
 * the app's translated labels (useUiLabels).
 *
 * On a touch screen every button is a full 44px, not a small one with
 * `tap-target`: the buttons sit 4px apart, so enlarged hit areas would overlap
 * and a tap between two pages could land on either. The phone shows one page
 * either side instead of two so the row still fits at 320px.
 */
import Button from "primevue/button";
import { computed } from "vue";
import { useIsMobile } from "../composables/useIsMobile";
import { useUiLabels } from "../labels";

const props = defineProps<{
    page: number
    totalPages: number
    /** Page context, e.g. "Side 2 av 7 (134 totalt)"; "Side 2 av 7" when omitted. */
    label?: string
    /** Accessible name for the strip, e.g. "Paginering". */
    ariaLabel?: string
    /** Overrides for the icon-only prev/next buttons' accessible names. */
    previousLabel?: string
    nextLabel?: string
}>();

const emit = defineEmits<{
    (event: "update:page", value: number): void
}>();

const isMobile = useIsMobile();
const labels = useUiLabels();
const contextLabel = computed(() => props.label ?? labels.value.pageContext(props.page, props.totalPages));

/** Pages either side of the current one (two, one on a phone), clamped to what exists. */
const pages = computed(() => {
    const delta = isMobile.value ? 1 : 2;
    const range: number[] = [];
    for (let i = Math.max(1, props.page - delta); i <= Math.min(props.totalPages, props.page + delta); i++) {
        range.push(i);
    }
    return range;
});

function goToPage (target: number): void {
    if (target < 1 || target > props.totalPages || target === props.page) return;
    emit("update:page", target);
}
</script>

<template>
  <nav
    :aria-label="ariaLabel"
    class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border pt-3"
  >
    <span class="min-w-0 truncate text-sm text-text-2">{{ contextLabel }}</span>
    <div class="flex shrink-0 gap-1 pointer-coarse:[&_.p-button]:min-h-11 pointer-coarse:[&_.p-button]:min-w-11">
      <Button
        :aria-label="previousLabel ?? labels.previousPage"
        :disabled="page <= 1"
        icon="pi pi-angle-left"
        severity="secondary"
        size="small"
        variant="text"
        @click="goToPage(page - 1)"
      />
      <Button
        v-for="p in pages"
        :key="p"
        :aria-current="p === page ? 'page' : undefined"
        :label="String(p)"
        :severity="p === page ? 'primary' : 'secondary'"
        size="small"
        :variant="p === page ? undefined : 'text'"
        @click="goToPage(p)"
      />
      <Button
        :aria-label="nextLabel ?? labels.nextPage"
        :disabled="page >= totalPages"
        icon="pi pi-angle-right"
        severity="secondary"
        size="small"
        variant="text"
        @click="goToPage(page + 1)"
      />
    </div>
  </nav>
</template>
