<script setup lang="ts">
import Button from "openvue/button";
import Divider from "openvue/divider";
</script>

<template>
  <div class="flex max-w-sm flex-col gap-1">
    <Button
      icon="pi pi-microsoft"
      label="Logg inn med Microsoft"
      severity="secondary"
      variant="outlined"
    />
    <Divider align="center">
      <span class="text-sm text-text-2">eller med passord</span>
    </Divider>
    <Button label="Logg inn med e-post og passord" />
  </div>
</template>
