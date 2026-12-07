<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of a sheet over the page: the live one slides up from the bottom. -->
  <div class="relative mx-auto h-[290px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="p-4">
      <p class="font-mono text-xs text-accent">
        0388
      </p>
      <p class="font-display text-h2 text-text">
        Genie GS-1932
      </p>
    </div>
    <div class="absolute inset-0 bg-ink/40" />
    <div class="absolute inset-x-0 bottom-0 flex flex-col rounded-t-sheet bg-paper px-4 pb-4">
      <span class="mx-auto mt-[11px] mb-1 h-[5px] w-10 rounded-full bg-border" />
      <div class="flex items-center justify-between pb-2">
        <p class="font-display text-h3 text-text">
          Meld feil
        </p>
        <i
          aria-hidden="true"
          class="pi pi-times text-sm text-text-3"
        />
      </div>
      <p class="mb-1.5 text-sm font-semibold text-text">
        Hva er galt med Genie GS-1932?
      </p>
      <div class="mb-3 h-20 rounded-control border border-border bg-paper px-3 py-2 text-sm text-text-2">
        Plattformen senker seg sakte av seg selv.
      </div>
      <Button
        class="w-full"
        label="Send til verkstedet"
      />
    </div>
  </div>
</template>
