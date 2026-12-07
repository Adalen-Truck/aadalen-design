<script setup lang="ts">
import Button from "openvue/button";

import { FilterRange } from "@aadalen/ui";
</script>

<template>
  <!-- A still of DataTable's «Flere filtre» with its panel open: the real panel is a popover. -->
  <div class="grid max-w-[22rem] justify-items-start gap-2">
    <Button
      icon="pi pi-sliders-h"
      label="Flere filtre (1)"
      variant="outlined"
    />
    <div class="grid w-full gap-4 rounded-card border border-border bg-paper p-4 shadow-hero">
      <FilterRange
        from="2019"
        label="Årsmodell"
        to=""
      />
      <FilterRange
        from=""
        label="Timer"
        to=""
      />
      <Button
        class="justify-self-end"
        label="Vis treff"
        size="small"
      />
    </div>
  </div>
</template>
