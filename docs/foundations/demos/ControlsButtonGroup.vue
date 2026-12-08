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
      outlined
      severity="secondary"
    />
    <Button
      icon="pi pi-download"
      label="Last ned PDF"
      outlined
      severity="secondary"
    />
    <Button
      icon="pi pi-envelope"
      label="Send på e-post"
      outlined
      severity="secondary"
    />
  </ButtonGroup>
</template>
