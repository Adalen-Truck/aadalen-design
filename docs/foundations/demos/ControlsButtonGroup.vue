<script setup lang="ts">
import Button from "openvue/button";
import ButtonGroup from "openvue/buttongroup";
</script>

<template>
  <ButtonGroup
    aria-label="Dokumentet"
    role="group"
  >
    <Button
      icon="pi pi-print"
      label="Skriv ut"
      severity="secondary"
      variant="outlined"
    />
    <Button
      icon="pi pi-download"
      label="Last ned PDF"
      severity="secondary"
      variant="outlined"
    />
    <Button
      icon="pi pi-envelope"
      label="Send på e-post"
      severity="secondary"
      variant="outlined"
    />
  </ButtonGroup>
</template>
