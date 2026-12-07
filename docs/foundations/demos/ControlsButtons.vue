<script setup lang="ts">
import Button from "openvue/button";
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-wrap items-center gap-2">
      <Button label="Opprett serviceordre" />
      <Button
        label="Lagre utkast"
        severity="secondary"
      />
      <Button
        label="Rediger"
        outlined
        severity="secondary"
      />
      <Button
        label="Se detaljer"
        text
      />
      <Button
        label="Avbryt"
        severity="secondary"
        text
      />
      <Button
        label="Spor ordren"
        link
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button
        icon="pi pi-trash"
        label="Slett"
        severity="danger"
      />
      <Button
        icon="pi pi-trash"
        label="Slett"
        outlined
        severity="danger"
      />
      <Button
        disabled
        label="Lagre"
      />
    </div>
  </div>
</template>
