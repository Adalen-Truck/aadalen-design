<script setup lang="ts">
import Button from "openvue/button";

import { DetailNavBar } from "@aadalen/ui";
</script>

<template>
  <div class="mx-auto max-w-[390px] overflow-hidden rounded-card border border-border bg-canvas pb-4">
    <DetailNavBar
      back-label="Maskiner"
      inline
      title="Linde H25"
      title-shown
    >
      <Button
        aria-label="Del"
        icon="pi pi-share-alt"
        rounded
        variant="text"
      />
    </DetailNavBar>
    <p class="mt-4 px-4 font-display text-[17px] font-semibold text-text">
      Maskindetaljer
    </p>
  </div>
</template>
