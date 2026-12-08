<script setup lang="ts">
import Button from "openvue/button";
import { onBeforeUnmount, ref } from "vue";

import { BusyNote } from "@aadalen/ui";

const total = 5;
const done = ref(0);
const uploading = ref(false);
let timer: ReturnType<typeof setInterval> | undefined;

function upload (): void {
    done.value = 0;
    uploading.value = true;
    timer = setInterval(() => {
        done.value += 1;
        if (done.value === total) {
            uploading.value = false;
            clearInterval(timer);
        }
    }, 900);
}

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <Button
      :disabled="uploading"
      icon="pi pi-upload"
      label="Last opp 5 bilder"
      severity="secondary"
      variant="outlined"
      @click="upload"
    />
    <!-- Always there; it shows, and is read out, while the upload runs. -->
    <BusyNote
      :busy="uploading"
      :label="`Laster opp ${done + 1} av ${total} …`"
    />
  </div>
</template>
