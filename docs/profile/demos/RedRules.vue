<script setup lang="ts">
/**
 * The red's rules as pictures (tokens.json `color.red.use`): the logo and
 * small marks only; never a background, a button, a link or a large title,
 * except signs, vehicles and banners; text on red is white and large.
 */
import tokens from "../../../profil/tokens.json";
import pill from "../../../logo/aadalen-pille.svg";
import RuleTile from "./RuleTile.vue";

const c = tokens.color;
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 [&_.mock]:[font-family:Montserrat,sans-serif]">
    <RuleTile
      caption="Red for the logo and a few small marks: a page number, a thin rule, a small eyebrow."
      ok
    >
      <div
        class="mock flex aspect-video w-full max-w-56 flex-col rounded-[4px] border border-border p-3 shadow-card"
        :style="{ background: c.white.hex, color: c.graphite.hex }"
      >
        <img
          alt="Ådalen"
          class="h-3 w-auto self-end"
          :src="pill"
        >
        <span
          class="mt-auto text-[0.5rem] font-semibold uppercase tracking-widest"
          :style="{ color: c.red.hex }"
        >Service</span>
        <span class="text-sm font-bold leading-tight">Serviceavtale</span>
        <div class="mt-auto flex items-center gap-2">
          <span
            class="h-px flex-1"
            :style="{ background: c.red.hex }"
          />
          <span
            class="text-[0.5rem] font-semibold"
            :style="{ color: c.red.hex }"
          >7</span>
        </div>
      </div>
    </RuleTile>

    <RuleTile
      caption="A red background behind a slide, a page or a post."
      :ground="c.white.hex"
      :ok="false"
    >
      <div
        class="mock flex aspect-video w-full max-w-56 flex-col justify-end rounded-[4px] p-3 shadow-card"
        :style="{ background: c.red.hex, color: c.white.hex }"
      >
        <span class="text-base font-bold leading-tight">Vårkampanje</span>
        <span class="text-[0.625rem]">Gjelder ut april</span>
      </div>
    </RuleTile>

    <RuleTile
      caption="A red button or link. On aadalen.no the action colour is orange."
      :ok="false"
    >
      <div
        class="mock flex flex-col items-start gap-3"
        :style="{ color: c.graphite.hex }"
      >
        <span
          class="rounded-full px-4 py-2 text-sm font-semibold"
          :style="{ background: c.red.hex, color: c.white.hex }"
        >Bestill service</span>
        <span
          class="text-sm underline underline-offset-2"
          :style="{ color: c.red.hex }"
        >Se alle maskiner</span>
      </div>
    </RuleTile>

    <RuleTile
      caption="A large title in red."
      :ok="false"
    >
      <div class="mock flex flex-col items-start">
        <span
          class="text-[1.75rem] font-bold leading-tight"
          :style="{ color: c.red.hex }"
        >Nye Linde-trucker</span>
        <span
          class="text-xs"
          :style="{ color: c.graphite.hex }"
        >Nå på lager</span>
      </div>
    </RuleTile>

    <RuleTile
      caption="Signs, vehicles and banners may be red. Text on red is white and large: at least 18 px, or 14 pt semibold."
      :ground="c.lightGrey.hex"
      ok
    >
      <div
        class="mock flex w-full max-w-56 items-center justify-center rounded-[4px] px-4 py-5 shadow-card"
        :style="{ background: c.red.hex, color: c.white.hex }"
      >
        <span class="text-xl font-semibold">Varelevering</span>
      </div>
    </RuleTile>

    <RuleTile
      caption="Small text, or dark text, on red."
      :ground="c.lightGrey.hex"
      :ok="false"
    >
      <div
        class="mock flex w-full max-w-56 flex-col gap-0.5 rounded-[4px] px-4 py-5 shadow-card"
        :style="{ background: c.red.hex, color: c.graphite.hex }"
      >
        <span class="text-xs font-semibold">Åpningstider</span>
        <span class="text-[0.625rem]">Mandag til fredag 07–16</span>
      </div>
    </RuleTile>
  </div>
</template>
