<script setup lang="ts">
const shadows = [
    { name: "Card", token: "shadow-card", use: "Quiet content: a hairline under the card." },
    { name: "Raised", token: "shadow-hero", use: "A featured surface, a record page's hero." },
    { name: "Floating", token: "shadow-glass", use: "Chrome over content. It casts upward, like the phone's bottom bars." }
];
</script>

<template>
  <div class="grid gap-6 md:grid-cols-3">
    <div
      v-for="shadow in shadows"
      :key="shadow.token"
      class="rounded-card bg-paper p-5"
      :class="shadow.token"
    >
      <p class="text-h4 text-text">
        {{ shadow.name }}
      </p>
      <p class="text-caption text-text-2">
        {{ shadow.use }}
      </p>
      <p class="mt-1 font-mono text-xs text-text-3">
        {{ shadow.token }}
      </p>
    </div>
  </div>
</template>
