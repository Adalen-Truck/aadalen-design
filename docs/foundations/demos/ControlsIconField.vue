<script setup lang="ts">
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";
import { ref } from "vue";

const serienummer = ref("");
</script>

<template>
  <div class="flex max-w-sm flex-col gap-2">
    <label
      class="text-sm font-semibold text-text"
      for="demo-serienummer"
    >Finn maskin på serienummer</label>
    <IconField>
      <InputIcon class="pi pi-search" />
      <InputText
        id="demo-serienummer"
        v-model="serienummer"
        class="w-full font-mono"
        placeholder="H2X391E01234"
      />
    </IconField>
  </div>
</template>
