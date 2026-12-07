<script setup lang="ts">
import Tag from "openvue/tag";
</script>

<template>
  <div class="flex flex-wrap gap-2 p-2">
    <Tag
      severity="success"
      value="Ledig"
    />
    <Tag
      severity="info"
      value="Utleid"
    />
    <Tag
      severity="warn"
      value="Service om 5 dager"
    />
    <Tag
      severity="danger"
      value="Kontroll forfalt"
    />
    <Tag
      severity="secondary"
      value="Solgt"
    />
  </div>
</template>
