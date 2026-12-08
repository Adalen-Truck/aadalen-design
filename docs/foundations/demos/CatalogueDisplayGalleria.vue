<script setup lang="ts">
import { GALLERY_PHOTOS } from "./gallery-photos";
</script>

<template>
  <ul class="grid grid-cols-2 gap-2 p-2">
    <li
      v-for="bilde in GALLERY_PHOTOS"
      :key="bilde.src"
    >
      <img
        :alt="bilde.alt"
        class="aspect-[4/3] w-full rounded-control object-cover"
        :src="bilde.src"
      >
    </li>
  </ul>
</template>
