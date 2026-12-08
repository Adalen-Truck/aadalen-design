<script setup lang="ts">
import Galleria from "openvue/galleria";
import { ref } from "vue";

import { GALLERY_PHOTOS } from "./gallery-photos";

const apen = ref(false);
const aktiv = ref(0);

function vis (index: number) {
    aktiv.value = index;
    apen.value = true;
}
</script>

<template>
  <ul class="grid grid-cols-2 gap-2 sm:grid-cols-4">
    <li
      v-for="(bilde, index) in GALLERY_PHOTOS"
      :key="bilde.src"
    >
      <button
        :aria-label="`Vis bildet: ${bilde.alt}`"
        class="block w-full overflow-hidden rounded-control"
        type="button"
        @click="vis(index)"
      >
        <img
          :alt="bilde.alt"
          class="aspect-[4/3] w-full object-cover"
          :src="bilde.src"
        >
      </button>
    </li>
  </ul>
  <Galleria
    v-model:active-index="aktiv"
    v-model:visible="apen"
    circular
    full-screen
    :show-item-navigators="GALLERY_PHOTOS.length > 1"
    :show-thumbnails="false"
    :value="GALLERY_PHOTOS"
  >
    <template #item="{ item }">
      <figure class="flex flex-col items-center gap-3">
        <img
          :alt="item.alt"
          class="max-h-[80vh] max-w-full"
          :src="item.src"
        >
        <figcaption class="text-sm text-paper">
          {{ item.alt }}
        </figcaption>
      </figure>
    </template>
  </Galleria>
</template>
