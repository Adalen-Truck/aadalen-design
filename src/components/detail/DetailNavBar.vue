<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

/**
 * The phone's nav bar on every page that has a parent (design handoffs
 * design_handoff_flat_details "Mobile detail pattern" and
 * design_handoff_machine_details "Nav bar"): "‹ Parent" on the left, the page's
 * own icon actions on the right, and — once the page's h1 has scrolled under it
 * (`titleShown`, from useTitleUnderNav) — the title in the middle and a hairline
 * under the bar.
 *
 * DetailPageLayout renders it for record pages and PageLayout for a flow page
 * with a parent, so the two read as one kind of screen. It is sticky and bleeds
 * over the app shell's content padding, so it has to be a direct child of the
 * page's full-height container: a sticky box only sticks inside its parent.
 *
 * Room, once the title shows: the back label is the only way out of the page.
 * It takes everything the centred title leaves on its side, and against a long
 * title it keeps a floor of `BACK_FLOOR` (7.5rem, capped at a third of the
 * bar): the title, only an echo of the h1, gives way first. Before, a narrow
 * phone cut "Alt varemottak" to "Alt v…" beside a title with room to spare.
 */
const BACK_FLOOR = "max(min(7.5rem, 33%), calc(50% - 108px))";
/** The back side's floor, mirrored on the right, plus 16px of air each side. */
const titleMaxWidth = `min(200px, calc(100% - 2 * ${BACK_FLOOR} - 32px))`;

// The title's rendered width, so the back label can run up to it. Measured,
// not guessed from the text: it is centred on the bar, so what is left on the
// left is half of (bar − title).
const titleEcho = useTemplateRef<HTMLElement>("titleEcho");
const titleWidth = ref(0);
let observer: ResizeObserver | undefined;
onMounted(() => {
    if (!titleEcho.value || typeof ResizeObserver === "undefined") return;
    observer = new ResizeObserver(([entry]) => {
        titleWidth.value = entry?.borderBoxSize?.[0]?.inlineSize ?? titleEcho.value?.offsetWidth ?? 0;
    });
    observer.observe(titleEcho.value);
});
onBeforeUnmount(() => observer?.disconnect());

/**
 * The back button's width while the title shows: up to 4px short of the
 * title's left edge (`50%` is of the bar's content box, which starts 8px in),
 * and never under the floor. 4px, not more: Montserrat sets "Varemottak" about
 * a tenth wider than the face this was drawn for, and at 320px every pixel of
 * the label counts.
 */
const backMaxWidth = computed(() => `max(${BACK_FLOOR}, calc(50% - ${Math.ceil(titleWidth.value / 2) + 4}px))`);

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
</script>

<template>
  <nav
    class="flex min-h-[52px] items-center justify-between gap-2 border-b px-2 pb-1 transition-[border-color] duration-200 motion-reduce:transition-none"
    :class="[
      inline ? 'relative shrink-0' : 'sticky top-0 z-30 -mx-4 -mt-6 bg-(--detail-surface)',
      titleShown ? 'border-border' : 'border-transparent'
    ]"
    data-detail-nav
    :style="{ paddingTop: 'env(safe-area-inset-top)' }"
  >
    <button
      v-if="backLabel"
      class="tap-press flex h-11 min-w-11 items-center gap-0.5 rounded-control px-1 text-[14px] font-medium text-accent"
      :class="titleShown ? '' : 'max-w-[70%]'"
      :style="titleShown ? { maxWidth: backMaxWidth } : undefined"
      type="button"
      @click="$emit('back')"
    >
      <i
        aria-hidden="true"
        class="pi pi-chevron-left text-[17px]"
      />
      <span class="truncate">{{ backLabel }}</span>
    </button>
    <span v-else />
    <!-- A visual echo of the h1 (which stays the page's heading), so hidden
         from assistive tech. -->
    <span
      ref="titleEcho"
      aria-hidden="true"
      class="pointer-events-none absolute bottom-1.5 left-1/2 flex h-11 -translate-x-1/2 items-center text-[14px] font-semibold text-text transition-opacity duration-200 motion-reduce:transition-none"
      :class="titleShown ? 'opacity-100' : 'opacity-0'"
      data-detail-nav-title
      :style="{ maxWidth: titleMaxWidth }"
    ><span class="truncate">{{ title }}</span></span>
    <div class="flex shrink-0 items-center gap-1">
      <slot />
    </div>
  </nav>
</template>
