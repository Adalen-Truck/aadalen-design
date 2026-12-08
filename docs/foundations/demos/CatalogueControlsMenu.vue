<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of an open menu under its button: the live one is placed over the page. -->
  <div class="flex flex-col items-start gap-2 p-2">
    <Button
      icon="pi pi-angle-down"
      icon-pos="right"
      label="Mer"
      severity="secondary"
      variant="outlined"
    />
    <ul class="flex w-60 flex-col rounded-control border border-border bg-paper py-1 text-sm text-text shadow-hero">
      <li class="flex items-center gap-2 px-3 py-2">
        <i class="pi pi-copy text-text-3" />Kopier ordren
      </li>
      <li class="flex items-center gap-2 bg-sunken px-3 py-2">
        <i class="pi pi-print text-text-3" />Skriv ut arbeidsordre
      </li>
      <li class="flex items-center gap-2 px-3 py-2">
        <i class="pi pi-arrow-right-arrow-left text-text-3" />Flytt til en annen maskin
      </li>
    </ul>
  </div>
</template>
