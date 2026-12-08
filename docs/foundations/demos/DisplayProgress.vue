<script setup lang="ts">
import ProgressBar from "openvue/progressbar";

const ferdig = 14;
const totalt = 20;
</script>

<template>
  <div class="flex max-w-md flex-col gap-2">
    <div class="flex items-baseline justify-between text-sm">
      <span
        id="demo-sjekkliste"
        class="font-semibold text-text"
      >Sikkerhetsrunde, lageret</span>
      <span class="tabular-nums text-text-2">{{ ferdig }} av {{ totalt }} punkter</span>
    </div>
    <ProgressBar
      aria-labelledby="demo-sjekkliste"
      class="h-2"
      :show-value="false"
      :value="Math.round((ferdig / totalt) * 100)"
    />
  </div>
</template>
