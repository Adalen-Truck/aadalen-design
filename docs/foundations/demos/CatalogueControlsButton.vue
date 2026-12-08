<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <div class="flex flex-col items-start gap-3 rounded-card bg-paper p-5">
    <div class="flex flex-wrap gap-2">
      <Button
        icon="pi pi-plus"
        label="Ny maskin"
      />
      <Button
        label="Rediger"
        severity="secondary"
        variant="outlined"
      />
    </div>
    <div class="flex flex-wrap gap-2">
      <Button
        label="Avbryt"
        severity="secondary"
        variant="text"
      />
      <Button
        icon="pi pi-trash"
        label="Slett"
        severity="danger"
      />
    </div>
  </div>
</template>
