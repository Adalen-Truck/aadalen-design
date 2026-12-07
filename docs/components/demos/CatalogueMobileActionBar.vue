<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of a flow page and its action bar: the live bar is fixed to the screen. -->
  <div class="relative mx-auto h-[250px] w-full max-w-[360px] overflow-hidden rounded-card border border-border bg-canvas">
    <div class="flex flex-col gap-1 p-4">
      <p class="text-sm text-accent">
        ‹ Linde H25
      </p>
      <p class="font-display text-h2 text-text">
        Bestill service
      </p>
      <p class="mt-2 text-sm font-semibold text-text">
        Hva gjelder det?
      </p>
      <div class="h-10 rounded-control border border-border bg-paper px-3 py-2 text-sm text-text">
        Reparasjon
      </div>
    </div>
    <div class="bottom-bar-surface absolute inset-x-0 bottom-0 flex gap-2.5 border-t px-5 py-3">
      <Button
        aria-label="Ring verkstedet"
        class="size-12 shrink-0"
        icon="pi pi-phone"
        severity="secondary"
        variant="outlined"
      />
      <Button
        class="h-12 flex-1"
        label="Send bestilling"
      />
    </div>
  </div>
</template>
