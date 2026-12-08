<script setup lang="ts">
import SelectButton from "openvue/selectbutton";
import { ref } from "vue";

const HASTER = [
    { label: "Kan vente", value: "lav" },
    { label: "Denne uka", value: "normal" },
    { label: "Står stille", value: "hoy" }
];

const hast = ref("normal");
</script>

<template>
  <div class="flex flex-col gap-2">
    <span
      id="demo-hast-label"
      class="text-sm font-semibold text-text"
    >Hvor fort må det fikses?</span>
    <SelectButton
      v-model="hast"
      :allow-empty="false"
      aria-labelledby="demo-hast-label"
      option-label="label"
      option-value="value"
      :options="HASTER"
    />
  </div>
</template>
