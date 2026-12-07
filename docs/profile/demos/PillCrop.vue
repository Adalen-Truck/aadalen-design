<script setup lang="ts">
/**
 * The logo file cropped to the pill itself. aadalen-pille.svg has a margin
 * around the pill (its viewBox is 814.37 × 227.99, the red pill spans
 * x 24.69–793.37 and y 27.17–208.45); a clear-space diagram or a size has to
 * measure from the pill, not from the file's edge.
 */
import { computed } from "vue";
import pill from "../../../logo/aadalen-pille.svg";

const props = withDefaults(defineProps<{
    /** The pill's height in px. */
    height: number
    alt?: string
}>(), { alt: "Ådalen" });

const VIEW = { w: 814.37, h: 227.99 };
const PILL = { x0: 24.69, y0: 27.17, x1: 793.37, y1: 208.45 };

const box = computed(() => {
    const scale = props.height / (PILL.y1 - PILL.y0);
    return {
        box: { width: `${(PILL.x1 - PILL.x0) * scale}px`, height: `${props.height}px` },
        img: {
            width: `${VIEW.w * scale}px`,
            height: `${VIEW.h * scale}px`,
            marginLeft: `${-PILL.x0 * scale}px`,
            marginTop: `${-PILL.y0 * scale}px`
        }
    };
});
</script>

<template>
  <span
    class="block shrink-0 overflow-hidden"
    :style="box.box"
  >
    <img
      :alt="alt"
      class="block max-w-none"
      :src="pill"
      :style="box.img"
    >
  </span>
</template>
