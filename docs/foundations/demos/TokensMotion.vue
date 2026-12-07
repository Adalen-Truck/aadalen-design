<script setup lang="ts">
import Button from "openvue/button";
import { ref } from "vue";

const curves = [
    { name: "ease-out", use: "Entering, leaving, every press: fast at the start, where the eye is." },
    { name: "ease-in-out", use: "Something already on screen that moves or resizes." },
    { name: "ease-drawer", use: "The sheet and the drawer sliding in (iOS's curve)." }
];
const moved = ref(false);
</script>

<template>
  <div class="flex flex-col gap-4">
    <div
      v-for="curve in curves"
      :key="curve.name"
      class="flex flex-col gap-1.5"
    >
      <div class="flex items-baseline gap-2">
        <code class="font-mono text-xs text-text">{{ curve.name }}</code>
        <span class="text-xs text-text-3">{{ curve.use }}</span>
      </div>
      <div class="@container relative h-10 rounded-control bg-sunken">
        <div
          class="absolute top-1 left-1 size-8 rounded-control bg-accent transition-transform duration-500"
          :class="[curve.name, moved ? 'translate-x-[calc(100cqw-2.5rem)]' : 'translate-x-0']"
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
