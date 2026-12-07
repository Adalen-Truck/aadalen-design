<script setup lang="ts">
/**
 * How much of each colour: a bar where only the red share is the rule (about
 * 10 % or less, logo included, tokens.json `color.red.use`), then a slide and
 * a poster that keep to it.
 */
import tokens from "../../../profil/tokens.json";
import pill from "../../../logo/aadalen-pille.svg";

const c = tokens.color;

/** The widths are an example; only red's share is a rule. */
const SHARES = [
    { name: "White", hex: c.white.hex, width: 48, ink: c.graphite.hex },
    { name: "Graphite", hex: c.graphite.hex, width: 26, ink: c.white.hex },
    { name: "Petrol", hex: c.petrol.hex, width: 12, ink: c.white.hex },
    { name: "Light grey", hex: c.lightGrey.hex, width: 8, ink: c.graphite.hex },
    { name: "Red", hex: c.red.hex, width: 6, ink: c.white.hex }
];
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <div class="flex h-14 overflow-hidden rounded-control border border-border">
        <div
          v-for="share in SHARES"
          :key="share.name"
          class="flex min-w-0 items-end px-2 pb-1.5 text-xs font-semibold"
          :style="{ background: share.hex, color: share.ink, width: `${share.width}%` }"
        >
          <span
            v-if="share.width > 12"
            class="truncate"
          >{{ share.name }}</span>
        </div>
      </div>
      <div class="flex items-start justify-end gap-2 text-right text-sm text-text">
        <span>
          <strong class="font-semibold">Red: about 10 % or less</strong>, the logo included.<br>
          <span class="text-caption text-text-3">The other shares are an example: white and graphite carry the surface, petrol and light grey support.</span>
        </span>
      </div>
    </div>

    <div class="grid items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <figure class="flex flex-col gap-2">
        <div
          class="flex aspect-video flex-col overflow-hidden rounded-[6px] border border-border p-[6%] shadow-card [font-family:Montserrat,sans-serif]"
          :style="{ background: c.white.hex, color: c.graphite.hex }"
        >
          <img
            alt="Ådalen"
            class="h-[clamp(0.75rem,2.2vw,1.375rem)] w-auto self-end"
            :src="pill"
          >
          <span
            class="mt-auto text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
            :style="{ color: c.red.hex }"
          >Utleie</span>
          <span class="mt-1 text-[clamp(1.125rem,3.2vw,1.75rem)] font-bold leading-tight">Langtidsleie av truck</span>
          <span class="mt-1.5 max-w-[80%] text-[0.75rem] leading-normal">Fra én maskin til hele parken, med service på stedet.</span>
          <span
            class="mt-3 self-start rounded-full px-3 py-1 text-[0.6875rem] font-semibold"
            :style="{ background: c.graphite.hex, color: c.white.hex }"
          >Truck &amp; Marine</span>
          <div
            class="mt-auto flex items-center gap-3 pt-3 text-[0.6875rem]"
          >
            <span
              class="h-px flex-1"
              :style="{ background: c.red.hex }"
            />
            <span
              class="font-semibold tabular-nums"
              :style="{ color: c.red.hex }"
            >4</span>
          </div>
        </div>
        <figcaption class="text-caption text-text-3">
          A slide: white and graphite, a petrol tag, red only in the logo, the eyebrow, a thin rule and the page number.
        </figcaption>
      </figure>

      <figure class="flex flex-col gap-2">
        <div
          class="mx-auto flex aspect-[3/4] w-full max-w-72 flex-col overflow-hidden rounded-[6px] p-[8%] shadow-card [font-family:Montserrat,sans-serif] md:max-w-none"
          :style="{ background: c.graphite.hex, color: c.white.hex }"
        >
          <img
            alt="Ådalen"
            class="h-[6%] w-auto self-start"
            :src="pill"
          >
          <span class="mt-auto text-[clamp(1.25rem,3vw,1.75rem)] font-bold leading-tight">Vinterklar maskin?</span>
          <span
            class="mt-2 text-[0.75rem] leading-normal"
            :style="{ color: c.lightGrey.hex }"
          >Bestill service før kulda kommer.</span>
          <span
            class="mt-4 self-start rounded-full px-3 py-1 text-[0.6875rem] font-semibold"
            :style="{ background: c.white.hex, color: c.graphite.hex }"
          >aadalen.no</span>
        </div>
        <figcaption class="text-caption text-text-3">
          A poster on graphite: the logo is the only red.
        </figcaption>
      </figure>
    </div>
  </div>
</template>
