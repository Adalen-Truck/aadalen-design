<script setup lang="ts">
/** The app type scale from theme.css, each step set live with its own class. A step that
    holds its size on a computer says so; the others are a tablet's px, an eighth less on a computer. */
const STEPS = [
    { cls: "text-display font-display", size: "34 px (30 on a computer)", weight: "700", use: "Page hero, dashboard headline", sample: "God morgen, Kari" },
    { cls: "text-h1 font-display", size: "28 px (24.5 on a computer)", weight: "700", use: "The page's title", sample: "Maskiner" },
    { cls: "text-h2 font-display", size: "22 px (19 on a computer)", weight: "600", use: "A section's title", sample: "Servicehistorikk" },
    { cls: "text-h3 font-display", size: "18 px (16 on a computer)", weight: "600", use: "A card's title, a sub-section", sample: "Neste service" },
    { cls: "text-h4 font-display", size: "15.5 px, every screen", weight: "600", use: "A small heading, a strong label", sample: "Leveringsadresse" },
    { cls: "text-body font-sans", size: "15 px, every screen", weight: "400", use: "Body text, line height 1.5", sample: "Maskinen er klar for henting fra mandag." },
    { cls: "text-caption font-sans text-text-3", size: "12.5 px, every screen", weight: "400", use: "Meta and secondary labels", sample: "Sist oppdatert 4. desember" }
] as const;
</script>

<template>
  <div class="flex flex-col divide-y divide-border">
    <div
      v-for="step in STEPS"
      :key="step.cls"
      class="grid grid-cols-[9rem_1fr] items-baseline gap-4 py-3 first:pt-0 last:pb-0 mobile:grid-cols-1 mobile:gap-1"
    >
      <div class="flex flex-col">
        <code class="self-start font-mono text-xs text-text">{{ step.cls.split(" ")[0] }}</code>
        <span class="text-xs tabular-nums text-text-3">{{ step.size }} · {{ step.weight }}</span>
      </div>
      <div class="flex min-w-0 flex-col gap-0.5">
        <span
          class="truncate"
          :class="step.cls"
        >{{ step.sample }}</span>
        <span class="text-xs text-text-3">{{ step.use }}</span>
      </div>
    </div>
  </div>
</template>
