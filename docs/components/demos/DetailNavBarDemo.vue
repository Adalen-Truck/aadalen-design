<script setup lang="ts">
import Button from "openvue/button";

import { DetailNavBar, notifyInfo } from "@aadalen/ui";
</script>

<template>
  <div class="grid divide-y-8 divide-sunken">
    <!-- At the top of the page: the h1 is in view, the bar shows only the way back. -->
    <div class="pb-6">
      <DetailNavBar
        back-label="Maskiner"
        inline
        title="Linde H25"
        @back="notifyInfo('Tilbake til Maskiner')"
      >
        <Button
          aria-label="Del"
          icon="pi pi-share-alt"
          rounded
          variant="text"
        />
      </DetailNavBar>
      <p class="mt-1 px-4 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-text">
        Linde H25
      </p>
    </div>
    <!-- Scrolled: the h1 has gone under the bar, which takes the title and a hairline. -->
    <div class="pb-6">
      <DetailNavBar
        back-label="Maskiner"
        inline
        title="Linde H25"
        title-shown
        @back="notifyInfo('Tilbake til Maskiner')"
      >
        <Button
          aria-label="Del"
          icon="pi pi-share-alt"
          rounded
          variant="text"
        />
      </DetailNavBar>
      <p class="mt-5 px-4 font-display text-[17px] font-semibold text-text">
        Maskindetaljer
      </p>
    </div>
  </div>
</template>
