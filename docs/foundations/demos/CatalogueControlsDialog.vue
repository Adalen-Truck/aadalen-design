<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of a dialog over a dimmed page: the live one is fixed to the window. -->
  <div class="flex justify-center rounded-card bg-ink/40 px-8 py-8">
    <div class="w-full max-w-md rounded-card bg-paper shadow-hero">
      <p class="px-5 pb-2 pt-4 text-h3 text-text">
        Leieperiode
      </p>
      <p class="px-5 text-text-2">
        Genie GS-1932 er leid ut til Bygg & Anlegg AS fra 11. til 22. januar 2027.
      </p>
      <div class="flex justify-end gap-2 px-5 pb-4 pt-5">
        <Button
          label="Lukk"
          severity="secondary"
          variant="text"
        />
        <Button label="Forleng leien" />
      </div>
    </div>
  </div>
</template>
