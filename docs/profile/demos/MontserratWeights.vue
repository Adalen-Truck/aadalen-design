<script setup lang="ts">
/** Montserrat, the profile's typeface, in the five weights tokens.json `font.profile` names, then body text at about 1.5 line height. */
import tokens from "../../../profil/tokens.json";

const NAMES: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" };
const weights = tokens.font.profile.weights.map(weight => ({ weight, name: NAMES[weight] ?? String(weight) }));
</script>

<template>
  <div class="grid gap-6 text-text [font-family:Montserrat,sans-serif] md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
    <div class="flex flex-col divide-y divide-border">
      <div
        v-for="w in weights"
        :key="w.weight"
        class="flex items-baseline justify-between gap-4 py-2 first:pt-0"
      >
        <span
          class="truncate text-[1.625rem] leading-tight"
          :style="{ fontWeight: w.weight }"
        >Truck &amp; Marine</span>
        <span class="shrink-0 text-caption text-text-3">{{ w.name }} {{ w.weight }}</span>
      </div>
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-[1.375rem] font-bold leading-tight">Service på stedet</span>
      <p class="text-[0.9375rem] leading-normal text-text-2">
        Teknikerne våre kommer til deg, med deler og verktøy i bilen. Vi tar
        årlig kontroll, reparasjoner og vedlikehold, slik at maskinen står minst
        mulig stille.
      </p>
      <span class="text-caption text-text-3">Body text at about 1.5 line height.</span>
    </div>
  </div>
</template>
