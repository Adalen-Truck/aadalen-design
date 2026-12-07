<script setup lang="ts">
import Tag from "openvue/tag";
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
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
    <Tag
      icon="pi pi-wrench"
      severity="warn"
      value="På verkstedet"
    />
  </div>
</template>
