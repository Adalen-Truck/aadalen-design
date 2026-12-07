<script setup lang="ts">
/**
 * The logo as there are files of it: the red pill on white, and on graphite
 * (the apps' dark menu, as the manual's web page draws it), and the Å symbol.
 * The manual's other versions (a white pill on petrol, a graphite pill on light
 * grey) have no files yet: shown as outlines, not drawn.
 */
import tokens from "../../../profil/tokens.json";
import symbol from "../../../logo/aadalen-symbol.png";
import PillCrop from "./PillCrop.vue";

const PENDING = [
    { name: "White pill on petrol", hex: tokens.color.petrol.hex, ink: "rgba(255,255,255,0.55)" },
    { name: "Graphite pill on light grey", hex: tokens.color.lightGrey.hex, ink: "rgba(45,44,44,0.45)" }
];
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
    <figure class="flex flex-col overflow-hidden rounded-card border border-border bg-paper">
      <div class="flex h-44 items-center justify-center border-b border-border px-8">
        <PillCrop :height="44" />
      </div>
      <figcaption class="flex items-baseline justify-between gap-2 p-3 text-sm">
        <span class="font-semibold text-text">The logo</span>
        <span class="text-caption text-text-3">On white</span>
      </figcaption>
    </figure>
    <figure class="flex flex-col overflow-hidden rounded-card border border-border bg-paper">
      <div
        class="flex h-44 items-center justify-center px-8"
        :style="{ background: tokens.color.graphite.hex }"
      >
        <PillCrop :height="44" />
      </div>
      <figcaption class="flex items-baseline justify-between gap-2 p-3 text-sm">
        <span class="font-semibold text-text">The logo</span>
        <span class="text-caption text-text-3">On graphite</span>
      </figcaption>
    </figure>
    <figure
      v-for="version in PENDING"
      :key="version.name"
      class="flex flex-col overflow-hidden rounded-card border border-border bg-paper"
    >
      <div
        class="flex h-44 items-center justify-center px-8"
        :style="{ background: version.hex }"
      >
        <span
          class="flex h-11 w-44 items-center justify-center rounded-full border-2 border-dashed text-xs font-semibold"
          :style="{ borderColor: version.ink, color: version.ink }"
        >No file yet</span>
      </div>
      <figcaption class="flex items-baseline justify-between gap-2 p-3 text-sm">
        <span class="font-semibold text-text">{{ version.name }}</span>
        <span class="text-caption text-text-3">Ask IT</span>
      </figcaption>
    </figure>
    <figure class="flex flex-col overflow-hidden rounded-card border border-border bg-paper">
      <div class="flex h-44 items-center justify-center border-b border-border">
        <img
          alt="The Ådalen symbol"
          class="size-24"
          :src="symbol"
        >
      </div>
      <figcaption class="flex items-baseline justify-between gap-2 p-3 text-sm">
        <span class="font-semibold text-text">The Å symbol</span>
        <span class="text-caption text-text-3">For a small space</span>
      </figcaption>
    </figure>
  </div>
</template>
