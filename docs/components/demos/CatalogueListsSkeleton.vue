<script setup lang="ts">
import { ListRowGroup, ListRowSkeleton } from "@aadalen/ui";
</script>

<template>
  <ListRowGroup busy>
    <ListRowSkeleton
      :count="3"
      :figures="1"
      status
    />
  </ListRowGroup>
</template>
