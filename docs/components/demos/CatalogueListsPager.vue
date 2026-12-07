<script setup lang="ts">
import { ListPager } from "@aadalen/ui";
</script>

<template>
  <ListPager
    aria-label="Sider"
    label="Side 2 av 5 (18 totalt)"
    next-label="Neste side"
    :page="2"
    previous-label="Forrige side"
    :total-pages="5"
  />
</template>
