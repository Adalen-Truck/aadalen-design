<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of a popover under its button: the live one is placed over the page. -->
  <div class="flex flex-col items-start gap-2 p-2">
    <div class="flex items-center gap-2">
      <span class="font-medium text-text">Linde H25</span>
      <Button
        aria-label="Om maskinen"
        icon="pi pi-info-circle"
        severity="secondary"
        size="small"
        variant="text"
      />
    </div>
    <div class="flex w-64 flex-col gap-2 rounded-control border border-border bg-paper p-4 text-sm shadow-hero">
      <p class="font-semibold text-text">
        Linde H25
      </p>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt class="text-text-3">
          Serienummer
        </dt>
        <dd class="font-mono text-text">
          H2X391E01234
        </dd>
        <dt class="text-text-3">
          Driftstimer
        </dt>
        <dd class="text-text tabular-nums">
          4 312
        </dd>
      </dl>
    </div>
  </div>
</template>
