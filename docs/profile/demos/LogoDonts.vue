<script setup lang="ts">
/**
 * What never to do with the logo, each wrong version made from the real file
 * with a CSS transform or filter (CLAUDE.md «The logo is a file»: never draw,
 * trace or type it; tokens.json `logo.clearSpace`). The typed one is the only
 * one not made from the file, which is the point.
 */
import tokens from "../../../profil/tokens.json";
import PillCrop from "./PillCrop.vue";
import RuleTile from "./RuleTile.vue";

const c = tokens.color;
const H = 40;
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(13.5rem,1fr))] gap-3">
    <RuleTile
      caption="The file, as it is."
      ok
    >
      <PillCrop :height="H" />
    </RuleTile>

    <RuleTile
      caption="Stretched or squeezed."
      :ok="false"
    >
      <div class="scale-x-[1.45] scale-y-[0.8]">
        <PillCrop :height="H" />
      </div>
    </RuleTile>

    <RuleTile
      caption="Recoloured. Other colours come from the manual's owner, as files."
      :ok="false"
    >
      <div class="[filter:hue-rotate(200deg)_saturate(0.8)]">
        <PillCrop :height="H" />
      </div>
    </RuleTile>

    <RuleTile
      caption="Rotated or tilted."
      :ok="false"
    >
      <div class="-rotate-12">
        <PillCrop :height="H" />
      </div>
    </RuleTile>

    <RuleTile
      caption="With a shadow, a glow, an outline or any other effect."
      :ok="false"
    >
      <div class="[filter:drop-shadow(4px_6px_3px_rgb(0_0_0/0.45))_drop-shadow(0_0_10px_rgb(255_200_0/0.9))]">
        <PillCrop :height="H" />
      </div>
    </RuleTile>

    <RuleTile
      caption="Typed: the name set in a typeface to stand in for the logo."
      :ok="false"
    >
      <span
        class="rounded-full px-5 py-1.5 text-[1.5rem] font-bold leading-none tracking-wide [font-family:Montserrat,sans-serif]"
        :style="{ background: c.red.hex, color: c.white.hex }"
      >ÅDALEN</span>
    </RuleTile>

    <RuleTile
      caption="Crowded: text or pictures inside its clear space."
      :ok="false"
    >
      <div
        class="flex flex-col items-start [font-family:Montserrat,sans-serif]"
        :style="{ color: c.graphite.hex }"
      >
        <PillCrop :height="H" />
        <span class="text-lg font-bold leading-tight">Utleie og service</span>
      </div>
    </RuleTile>

    <RuleTile
      caption="Cut off by the edge, or closer to it than its clear space."
      :ok="false"
    >
      <div class="absolute -left-12 top-1/2 -translate-y-1/2">
        <PillCrop :height="H * 1.4" />
      </div>
    </RuleTile>
  </div>
</template>
