<script setup lang="ts">
const shapes = [
    { token: "rounded-card", px: "14px", use: "Cards, tiles, list rows, this frame" },
    { token: "rounded-control", px: "10px", use: "Buttons, fields, chips, small controls" },
    { token: "rounded-sheet", px: "26px", use: "A bottom sheet's top corners on a phone" }
];
</script>

<template>
  <div class="grid gap-4 md:grid-cols-3">
    <div
      v-for="shape in shapes"
      :key="shape.token"
      class="flex flex-col gap-3"
    >
      <div
        class="h-24 border border-border bg-paper shadow-card"
        :class="shape.token"
      />
      <div>
        <code class="font-mono text-xs text-text">{{ shape.token }}</code>
        <span class="text-xs text-text-3"> · {{ shape.px }}</span>
        <p class="text-xs text-text-2">
          {{ shape.use }}
        </p>
      </div>
    </div>
  </div>
</template>
