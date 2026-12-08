<script setup lang="ts">
import { SkeletonLine, SkeletonRegion } from "@aadalen/ui";
</script>

<template>
  <SkeletonRegion class="grid gap-1 rounded-card border border-border bg-paper p-3 text-sm">
    <div
      v-for="n in 4"
      :key="n"
      class="grid grid-cols-3 gap-3"
    >
      <SkeletonLine width="80%" />
      <SkeletonLine width="60%" />
      <SkeletonLine
        align="end"
        width="40%"
      />
    </div>
  </SkeletonRegion>
</template>
