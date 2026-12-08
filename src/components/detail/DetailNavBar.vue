<script setup lang="ts">
import { useUiLabels } from "../../labels";

/**
 * The phone's nav bar on every page that has a parent (0.11.0): a round «‹» on
 * the left, the page's actions on the right, and, once the page's h1 has
 * scrolled under it (`titleShown`, from useTitleUnderNav), the title beside
 * the «‹» and a hairline under the bar.
 *
 * The same round 40px buttons as the list bar's search and «⋯», so a list and
 * the record it opens share one header. The back button names the parent page
 * to a screen reader only ("Tilbake til Maskiner"): on a phone the chevron
 * alone is the convention, and the label only repeated the page the reader
 * came from. That leaves the title the whole middle once it shows, left-aligned
 * as a list page's title is.
 *
 * Actions (the default slot): the page's secondary actions in MoreActions,
 * plus at most one icon button for an action used very often (the machine
 * page's camera). An icon-only button placed here takes the round outlined
 * shape. The page's primary actions are in the action bar at the bottom.
 *
 * DetailPageLayout renders it for record pages and PageLayout for a flow page
 * with a parent, so the two read as one kind of screen. It is sticky and bleeds
 * over the app shell's content padding, so it has to be a direct child of the
 * page's full-height container: a sticky box only sticks inside its parent.
 */
withDefaults(defineProps<{
    /** The page title, echoed in the bar; "" while the record loads. */
    title: string
    /** The parent page's name. Without it the left side stays empty. */
    backLabel?: string
    /** The page's h1 has scrolled under the bar: show the title and the hairline. */
    titleShown?: boolean
    /**
     * A bar at the head of a container with its own scroller (the service job
     * drawer), not over the page: not sticky, no bleed to the page edges, and
     * no background of its own.
     */
    inline?: boolean
}>(), {
    backLabel: undefined,
    titleShown: false,
    inline: false
});

defineEmits<{
    (event: "back"): void
}>();

const labels = useUiLabels();
</script>

<template>
  <nav
    class="flex min-h-[52px] items-center gap-2.5 border-b px-3 pb-1.5 pt-1.5 transition-[border-color] duration-200 motion-reduce:transition-none"
    :class="[
      inline ? 'relative shrink-0' : 'sticky top-0 z-30 -mx-4 -mt-6 bg-(--detail-surface)',
      titleShown ? 'border-border' : 'border-transparent'
    ]"
    data-detail-nav
    :style="{ paddingTop: 'max(0.375rem, env(safe-area-inset-top))' }"
  >
    <button
      v-if="backLabel"
      :aria-label="labels.backTo(backLabel)"
      class="tap-press tap-target relative flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-paper text-text-2 transition-colors hover:border-accent hover:text-accent"
      data-detail-nav-back
      type="button"
      @click="$emit('back')"
    >
      <i
        aria-hidden="true"
        class="pi pi-chevron-left text-base"
      />
    </button>
    <!-- A visual echo of the h1 (which stays the page's heading), so hidden
         from assistive tech. -->
    <span
      aria-hidden="true"
      class="min-w-0 flex-1 truncate font-display text-[17px] font-semibold text-text transition-opacity duration-200 motion-reduce:transition-none"
      :class="titleShown ? 'opacity-100' : 'opacity-0'"
      data-detail-nav-title
    >{{ title }}</span>
    <!-- An icon-only button here takes the round outlined shape of «‹» and «⋯». -->
    <div class="flex shrink-0 items-center gap-1.5 [&_.p-button.p-button-icon-only]:size-10! [&_.p-button.p-button-icon-only]:rounded-full! [&_.p-button.p-button-icon-only]:border! [&_.p-button.p-button-icon-only]:border-border! [&_.p-button.p-button-icon-only]:bg-paper! [&_.p-button.p-button-icon-only]:text-text-2!">
      <slot />
    </div>
  </nav>
</template>
