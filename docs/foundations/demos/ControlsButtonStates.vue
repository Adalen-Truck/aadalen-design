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
      <Button
        label="Liten"
        size="small"
      />
      <Button label="Standard" />
      <Button
        label="Stor"
        size="large"
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button
        icon="pi pi-plus"
        label="Ny maskin"
      />
      <Button
        icon="pi pi-arrow-right"
        icon-pos="right"
        label="Neste"
        severity="secondary"
      />
      <Button
        aria-label="Rediger maskinen"
        icon="pi pi-pencil"
        outlined
        severity="secondary"
        size="small"
      />
      <Button
        aria-label="Flere valg"
        icon="pi pi-ellipsis-h"
        severity="secondary"
        text
      />
      <Button
        icon="pi pi-send"
        label="Send tilbud"
        :loading="sender"
        @click="send"
      />
    </div>
  </div>
</template>
