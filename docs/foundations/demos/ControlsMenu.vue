<script setup lang="ts">
import Button from "openvue/button";
import Menu from "openvue/menu";
import type { MenuItem } from "openvue/menuitem";
import { ref } from "vue";

const meny = ref<InstanceType<typeof Menu>>();
const sist = ref("");

const valg: MenuItem[] = [
    { label: "Kopier ordren", icon: "pi pi-copy", command: () => { sist.value = "Kopier ordren"; } },
    { label: "Skriv ut arbeidsordre", icon: "pi pi-print", command: () => { sist.value = "Skriv ut arbeidsordre"; } },
    { label: "Flytt til en annen maskin", icon: "pi pi-arrow-right-arrow-left", command: () => { sist.value = "Flytt til en annen maskin"; } }
];
</script>

<template>
  <div class="flex items-center gap-4">
    <Button
      aria-controls="demo-ordre-meny"
      aria-haspopup="true"
      icon="pi pi-angle-down"
      icon-pos="right"
      label="Mer"
      severity="secondary"
      variant="outlined"
      @click="meny?.toggle($event)"
    />
    <Menu
      id="demo-ordre-meny"
      ref="meny"
      :model="valg"
      popup
    />
    <span
      v-if="sist"
      class="text-sm text-text-2"
    >Valgt: «{{ sist }}»</span>
  </div>
</template>
