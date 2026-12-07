<script setup lang="ts">
/**
 * The three faces this site can show: Avenir Next (when it has the files),
 * Montserrat and JetBrains Mono. Says which one the Avenir sample really is.
 */
import { onMounted, ref } from "vue";

/** null until checked; false when the licensed files are not served here. */
const avenir = ref<boolean | null>(null);

onMounted(async () => {
    try {
        const faces = await document.fonts.load("16px \"Aadalen Avenir\"");
        avenir.value = faces.length > 0;
    } catch {
        avenir.value = false;
    }
});
</script>

<template>
  <div class="not-doc grid gap-3 md:grid-cols-3">
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4">
      <span class="text-xs font-semibold uppercase tracking-wider text-text-3">Avenir Next · the apps and the web</span>
      <span class="font-sans text-h1">Ådalen Truck</span>
      <span class="font-sans text-body text-text-2">Regular 400 for what you read. Maskinen er klar for henting fra mandag.</span>
      <span class="font-sans text-body font-semibold">Demi 600 for titles and labels.</span>
      <span
        v-if="avenir === false"
        class="mt-auto rounded-control bg-status-warn-bg px-2.5 py-1.5 text-xs text-status-warn-fg"
      >This copy of the site has no Avenir files: the sample is Montserrat, the fallback.</span>
    </div>
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4 [font-family:Montserrat,sans-serif]">
      <span class="font-sans text-xs font-semibold uppercase tracking-wider text-text-3">Montserrat · print, signs, presentations</span>
      <span class="text-[1.75rem] font-bold leading-tight tracking-tight">Ådalen Utleie</span>
      <span class="text-body text-text-2">Light 300 to bold 700. Body text at about 1.5 line height.</span>
      <span class="text-body font-semibold">Truck &amp; Marine · Utleie · Rental · Invest</span>
    </div>
    <div class="flex flex-col gap-3 rounded-card border border-border bg-paper p-4">
      <span class="text-xs font-semibold uppercase tracking-wider text-text-3">JetBrains Mono · identifiers only</span>
      <span class="font-mono text-[1.375rem] font-medium">SN 4F7K2-0Q81</span>
      <span class="font-sans text-body text-text-2">
        Ordre <span class="font-mono text-text">40213</span>, levert
        <span class="tabular-nums text-text">04.12.2026</span> for
        <span class="tabular-nums text-text">12 450,00 kr</span>
      </span>
      <span class="font-sans text-caption text-text-3">The serial and the order number are mono; the date and the price are Avenir with tabular figures.</span>
    </div>
  </div>
</template>
