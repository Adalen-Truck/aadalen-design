<script setup lang="ts">
import Skeleton from "openvue/skeleton";
</script>

<template>
  <div
    aria-busy="true"
    class="flex max-w-md items-start gap-3"
  >
    <span class="sr-only">Laster</span>
    <Skeleton
      aria-hidden="true"
      border-radius="var(--radius-control)"
      height="3rem"
      width="3rem"
    />
    <div
      aria-hidden="true"
      class="flex flex-1 flex-col gap-2 pt-1"
    >
      <Skeleton width="60%" />
      <Skeleton width="85%" />
      <Skeleton width="40%" />
    </div>
  </div>
</template>
