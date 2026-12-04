<script setup lang="ts">
import { provide } from "vue";
import { DETAIL_IN_ASIDE } from "./detail-aside";

/**
 * Marks its content as the desktop side column (see detail-aside.ts). Renders
 * no element of its own, so the content stays the column's direct children.
 */
provide(DETAIL_IN_ASIDE, true);
</script>

<template>
  <slot />
</template>
