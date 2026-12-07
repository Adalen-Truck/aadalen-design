<script setup lang="ts">
import { SafeImage } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
</script>

<template>
  <!-- A picture, and the placeholder a lost one gets: the same size. -->
  <div class="flex gap-4">
    <SafeImage
      alt="Linde H25T"
      class="aspect-4/3 w-56 rounded-card border border-border-2 object-cover"
      :src="forklift"
    />
    <SafeImage
      alt="Linde H25T"
      class="aspect-4/3 w-56 rounded-card border border-border-2"
      :src="null"
    />
  </div>
</template>
