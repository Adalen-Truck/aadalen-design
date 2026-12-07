<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

const curves = [
    { name: "Enter, leave, press", token: "ease-out", use: "Fast at the start, where the eye is." },
    { name: "Move or resize", token: "ease-in-out", use: "Something already on screen." },
    { name: "Sheets and drawers", token: "ease-drawer", use: "Sliding in, as on an iPhone." }
];
const moved = ref(false);
</script>

<template>
  <div class="flex flex-col gap-4">
    <div
      v-for="curve in curves"
      :key="curve.token"
      class="flex flex-col gap-1.5"
    >
      <div class="flex flex-wrap items-baseline gap-x-2">
        <span class="text-h4 text-text">{{ curve.name }}</span>
        <span class="text-caption text-text-2">{{ curve.use }}</span>
        <code class="font-mono text-xs text-text-3">{{ curve.token }}</code>
      </div>
      <div class="@container relative h-10 rounded-control bg-sunken">
        <div
          class="absolute top-1 left-1 size-8 rounded-control bg-accent transition-transform duration-500"
          :class="[curve.token, moved ? 'translate-x-[calc(100cqw-2.5rem)]' : 'translate-x-0']"
        />
      </div>
    </div>
    <div>
      <Button
        :label="moved ? 'Tilbake' : 'Kjør'"
        severity="secondary"
        @click="moved = !moved"
      />
    </div>
  </div>
</template>
