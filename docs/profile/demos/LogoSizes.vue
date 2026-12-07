<script setup lang="ts">
/**
 * The smallest sizes on a screen, drawn at that size (tokens.json
 * `logo.minimumWidth`): the pill 100 px wide, the symbol 24 px.
 */
import tokens from "../../../profil/tokens.json";
import symbol from "../../../logo/aadalen-symbol.png";
import PillCrop from "./PillCrop.vue";

const min = tokens.logo.minimumWidth;
const px = (value: string) => Number.parseFloat(value);
/** The pill is 768.68 × 181.28 in the SVG: its height at a given width. */
const pillHeight = px(min.pill.screen) * 181.28 / 768.68;
</script>

<template>
  <div class="flex flex-wrap items-end gap-x-12 gap-y-6">
    <figure class="flex flex-col items-start gap-2">
      <PillCrop :height="pillHeight" />
      <figcaption class="text-caption text-text-3">
        The logo at {{ min.pill.screen }} wide
      </figcaption>
    </figure>
    <figure class="flex flex-col items-start gap-2">
      <img
        alt="The Ådalen symbol"
        :src="symbol"
        :style="{ width: `${px(min.symbol.screen)}px`, height: `${px(min.symbol.screen)}px` }"
      >
      <figcaption class="text-caption text-text-3">
        The symbol at {{ min.symbol.screen }}
      </figcaption>
    </figure>
  </div>
</template>
