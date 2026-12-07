<script setup lang="ts">
import CatalogueMobileActionBar from "./CatalogueMobileActionBar.vue";
import CatalogueMobileTabBar from "./CatalogueMobileTabBar.vue";
</script>

<template>
  <!-- Two stills: a top-level list keeps the dock; a page with a parent and
       actions swaps it for its own bar. -->
  <div class="grid gap-5 sm:grid-cols-2">
    <figure class="flex flex-col gap-2">
      <CatalogueMobileTabBar />
      <figcaption class="text-center text-sm text-text-2">
        A list: the dock
      </figcaption>
    </figure>
    <figure class="flex flex-col gap-2">
      <CatalogueMobileActionBar />
      <figcaption class="text-center text-sm text-text-2">
        A page with a parent: its own actions
      </figcaption>
    </figure>
  </div>
</template>
