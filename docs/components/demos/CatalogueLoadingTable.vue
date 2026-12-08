<script setup lang="ts">
import { TableSkeleton } from "@aadalen/ui";
</script>

<template>
  <TableSkeleton
    :columns="4"
    :rows="4"
  />
</template>
