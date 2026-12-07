<script setup lang="ts">
import { SafeImage } from "@aadalen/ui";

import forklift from "./ListsForklift.svg";

// A presigned link that has run out, as a stored record still carries it.
const expired = "https://files.aadalen.invalid/maskiner/UT-2041/forside.jpg?X-Amz-Expires=900";
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <figure class="grid gap-2">
      <SafeImage
        alt="Linde H25T, sett fra siden"
        class="aspect-4/3 w-56 rounded-card border border-border-2 object-cover"
        :src="forklift"
      />
      <figcaption class="text-[13px] text-text-2">
        The link works: the picture.
      </figcaption>
    </figure>
    <figure class="grid gap-2">
      <SafeImage
        alt="Linde H25T, sett fra siden"
        class="aspect-4/3 w-56 rounded-card border border-border-2"
        :src="expired"
      />
      <figcaption class="text-[13px] text-text-2">
        The link has expired: a quiet placeholder, same size.
      </figcaption>
    </figure>
  </div>
</template>
