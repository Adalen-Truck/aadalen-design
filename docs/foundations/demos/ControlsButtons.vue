<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

const sender = ref(false);
function send () {
    sender.value = true;
    setTimeout(() => { sender.value = false; }, 1500);
}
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
        severity="secondary"
        variant="outlined"
      />
      <Button
        label="Avbryt"
        severity="secondary"
        variant="text"
      />
      <Button
        label="Spor ordren"
        link
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button
        icon="pi pi-plus"
        label="Ny maskin"
      />
      <Button
        icon="pi pi-send"
        label="Send tilbud"
        :loading="sender"
        severity="secondary"
        variant="outlined"
        @click="send"
      />
      <Button
        aria-label="Rediger maskinen"
        icon="pi pi-pencil"
        severity="secondary"
        size="small"
        variant="outlined"
      />
      <Button
        aria-label="Flere valg"
        icon="pi pi-ellipsis-h"
        severity="secondary"
        variant="text"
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
        severity="danger"
        variant="outlined"
      />
      <Button
        disabled
        label="Lagre"
      />
    </div>
  </div>
</template>
