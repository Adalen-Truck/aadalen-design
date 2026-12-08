<script setup lang="ts">
import Button from "openvue/button";
import Dialog from "openvue/dialog";
import { ref } from "vue";

const synlig = ref(false);
</script>

<template>
  <Button
    icon="pi pi-calendar"
    label="Se leieperioden"
    severity="secondary"
    variant="outlined"
    @click="synlig = true"
  />
  <Dialog
    v-model:visible="synlig"
    :breakpoints="{ '640px': '94vw' }"
    :draggable="false"
    header="Leieperiode"
    modal
    :style="{ width: '28rem' }"
  >
    <p class="text-text-2">
      Genie GS-1932 er leid ut til Bygg & Anlegg AS fra 11. til 22. januar
      2027, og hentes i Moelv.
    </p>
    <template #footer>
      <Button
        label="Lukk"
        severity="secondary"
        variant="text"
        @click="synlig = false"
      />
      <Button
        label="Forleng leien"
        @click="synlig = false"
      />
    </template>
  </Dialog>
</template>
