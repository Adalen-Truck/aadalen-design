<script setup lang="ts">
/**
 * The clear space, drawn to scale (tokens.json `logo.clearSpace`): half the
 * pill's height on every side of the pill; a quarter of the diameter around
 * the symbol. The hatched band is the space nothing else may enter.
 */
import { onMounted, ref } from "vue";
import symbol from "../../../logo/aadalen-symbol.png";
import PillCrop from "./PillCrop.vue";

/** The pill's height and the symbol's diameter, smaller on a phone so the drawing fits. */
const H = ref(64);
const D = ref(96);

onMounted(() => {
    if (window.matchMedia("(max-width: 639px)").matches) {
        H.value = 44;
        D.value = 72;
    }
});

const hatch = { backgroundImage: "repeating-linear-gradient(135deg, var(--color-accent-soft) 0 6px, transparent 6px 12px)" };
</script>

<template>
  <div class="flex flex-wrap items-start justify-center gap-x-14 gap-y-10 py-2">
    <figure class="flex flex-col items-center gap-3">
      <div class="flex items-start">
        <div
          class="relative border border-dashed border-accent"
          :style="{ ...hatch, padding: `${H / 2}px` }"
        >
          <div class="bg-paper">
            <PillCrop :height="H" />
          </div>
          <!-- ½ H above -->
          <span
            class="absolute left-1/2 top-0 flex flex-col items-center"
            :style="{ height: `${H / 2}px` }"
          >
            <span class="w-px flex-1 bg-accent" />
          </span>
          <span
            class="absolute top-0 flex items-center pl-1.5 text-xs font-semibold text-accent-ink"
            :style="{ left: 'calc(50% + 2px)', height: `${H / 2}px` }"
          >½ H</span>
          <!-- ½ H to the left -->
          <span
            class="absolute left-0 h-px bg-accent"
            :style="{ top: `${H}px`, width: `${H / 2}px` }"
          />
        </div>
        <!-- H, the pill's height -->
        <div
          class="ml-2 flex items-center gap-1.5"
          :style="{ marginTop: `${H / 2 + 1}px`, height: `${H}px` }"
        >
          <span class="h-full w-2 border-y border-r border-accent" />
          <span class="text-xs font-semibold text-accent-ink">H</span>
        </div>
      </div>
      <figcaption class="max-w-72 text-center text-sm text-text-2">
        The logo: half the pill's height free on every side.
      </figcaption>
    </figure>

    <figure class="flex flex-col items-center gap-3">
      <div class="flex items-start">
        <div
          class="relative border border-dashed border-accent"
          :style="{ ...hatch, padding: `${D / 4}px` }"
        >
          <img
            alt="The Ådalen symbol"
            class="block rounded-full bg-paper"
            :src="symbol"
            :style="{ width: `${D}px`, height: `${D}px` }"
          >
          <span
            class="absolute left-1/2 top-0 w-px bg-accent"
            :style="{ height: `${D / 4}px` }"
          />
          <span
            class="absolute top-0 flex items-center pl-1.5 text-xs font-semibold text-accent-ink"
            :style="{ left: 'calc(50% + 2px)', height: `${D / 4}px` }"
          >¼ D</span>
        </div>
        <div
          class="ml-2 flex items-center gap-1.5"
          :style="{ marginTop: `${D / 4 + 1}px`, height: `${D}px` }"
        >
          <span class="h-full w-2 border-y border-r border-accent" />
          <span class="text-xs font-semibold text-accent-ink">D</span>
        </div>
      </div>
      <figcaption class="max-w-72 text-center text-sm text-text-2">
        The symbol: a quarter of its diameter free all round.
      </figcaption>
    </figure>
  </div>
</template>
