<script setup lang="ts">
/**
 * Not part of any example: a still of the phone's face (an open sheet, the
 * action bar) beside the live demo, so the page shows it before anyone
 * presses a button or narrows the window.
 */
defineSlots<{
    still(): unknown
    default(): unknown
}>();
</script>

<template>
  <div class="grid items-center gap-5 md:grid-cols-2">
    <slot name="still" />
    <div class="flex flex-col gap-2">
      <slot />
    </div>
  </div>
</template>
