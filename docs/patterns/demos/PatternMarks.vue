<script setup lang="ts">
/**
 * Numbered markers over a whole-screen demo, matched by number to the list of
 * parts under it on the page. The site's own helper, not part of a pattern:
 * the demo inside stays the code an app copies.
 *
 * Each mark finds its element in the demo (a CSS selector or a function) and
 * sits in the margin to its left, level with its middle. The marks follow the demo as it changes (a
 * filter, a page, a narrower window), and a part that is not on screen has no
 * mark. They are decoration: the list on the page carries the words.
 */
import { onBeforeUnmount, onMounted, ref } from "vue";

import { useIsMobile } from "@aadalen/ui";

interface PatternMark {
    n: number
    find: string | ((root: HTMLElement) => Element | null | undefined)
}

const props = defineProps<{
    marks: PatternMark[]
    /** Mark the computer's layout only: in a phone-wide window the demo is the phone's, which the list does not describe. */
    computer?: boolean
}>();

const isMobile = useIsMobile();

const root = ref<HTMLElement>();
/** The demo itself, watched apart from the marks so placing them does not re-trigger. */
const content = ref<HTMLElement>();

/** The marker's size, and the gap to its part, where the margin has room. */
const SIZE = 22;
const GAP = 4;
/** In a narrow margin (a phone's 16px) the marker shrinks to fit it. */
const SMALL = 16;

interface Placed { n: number; x: number; y: number; size: number }
const placed = ref<Placed[]>([]);

let frame = 0;
function place (): void {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
        const el = root.value;
        const demo = content.value;
        if (!el || !demo) return;
        const box = el.getBoundingClientRect();
        const next: Placed[] = [];
        for (const mark of props.marks) {
            const target = typeof mark.find === "string" ? demo.querySelector(mark.find) : mark.find(demo);
            if (!target) continue;
            const r = target.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            const margin = r.left - box.left;
            const size = margin >= SIZE + GAP ? SIZE : SMALL;
            const middle = r.top - box.top + r.height / 2;
            // Scrolled out of a demo that scrolls inside its frame: no mark.
            if (middle < size / 2 || middle > box.height - size / 2) continue;
            next.push({
                n: mark.n,
                x: Math.max(margin - size - (size === SIZE ? GAP : 0), 0),
                y: middle - size / 2,
                size
            });
        }
        placed.value = next;
    });
}

let resize: ResizeObserver | undefined;
let mutation: MutationObserver | undefined;
onMounted(() => {
    if (!content.value) return;
    resize = new ResizeObserver(place);
    resize.observe(content.value);
    mutation = new MutationObserver(place);
    mutation.observe(content.value, { childList: true, subtree: true, characterData: true });
    // Capture: the phone demos scroll inside their frame.
    window.addEventListener("scroll", place, { capture: true, passive: true });
    window.addEventListener("resize", place);
    place();
});
onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    resize?.disconnect();
    mutation?.disconnect();
    window.removeEventListener("scroll", place, { capture: true });
    window.removeEventListener("resize", place);
});
</script>

<template>
  <div
    ref="root"
    class="relative"
  >
    <div ref="content">
      <slot />
    </div>
    <span
      v-for="mark in computer && isMobile ? [] : placed"
      :key="mark.n"
      aria-hidden="true"
      class="pointer-events-none absolute z-50 grid place-items-center rounded-full bg-ink font-semibold text-paper tabular-nums shadow-card ring-2 ring-paper"
      :class="mark.size === SIZE ? 'text-[11px]' : 'text-[9px]'"
      :style="{ left: `${mark.x}px`, top: `${mark.y}px`, width: `${mark.size}px`, height: `${mark.size}px` }"
    >{{ mark.n }}</span>
  </div>
</template>
