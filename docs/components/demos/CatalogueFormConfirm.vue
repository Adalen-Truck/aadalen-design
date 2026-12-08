<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <!-- A still of ConfirmDialog over a dimmed page: the live one is fixed to the window. -->
  <div class="flex justify-center rounded-card bg-ink/40 px-8 py-8">
    <div class="w-full max-w-md rounded-card bg-paper shadow-hero">
      <p class="px-5 pb-2 pt-4 text-h3 text-text">
        Slett serviceordre 40213?
      </p>
      <p class="px-5 text-text-2">
        Ordren, timene og delene som er ført på den, slettes for godt.
      </p>
      <div class="flex justify-end gap-2 px-5 pb-4 pt-5">
        <Button
          label="Avbryt"
          severity="secondary"
          variant="text"
        />
        <Button
          label="Slett"
          severity="danger"
        />
      </div>
    </div>
  </div>
</template>
