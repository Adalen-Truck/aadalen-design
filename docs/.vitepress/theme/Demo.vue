<script setup lang="ts">
/**
 * A live example: the kit's component running on the surface an app gives it.
 * The source sits under it in the page (`<<< ./demos/X.vue`), so what you see
 * and what you copy are one file.
 */
withDefaults(defineProps<{
    /** What the example shows, above the frame. */
    title?: string
    /** The app's backdrop (canvas) or a card's white (paper). */
    surface?: "canvas" | "paper"
    /** Narrow the frame to a phone's width, for the mobile parts. */
    phone?: boolean
    /** No padding: for a part that fills its container (the shell, a table). */
    flush?: boolean
}>(), { title: undefined, surface: "canvas", phone: false, flush: false });
</script>

<template>
  <figure class="demo not-doc my-5">
    <figcaption
      v-if="title"
      class="mb-2 text-xs font-semibold uppercase tracking-wider text-text-3"
    >
      {{ title }}
    </figcaption>
    <div
      class="demo-frame overflow-hidden rounded-card border border-border"
      :class="[
        surface === 'paper' ? 'bg-paper' : 'bg-canvas',
        phone ? 'mx-auto w-full max-w-[390px] shadow-sm' : '',
        flush ? '' : 'p-5 mobile:p-3',
      ]"
    >
      <slot />
    </div>
  </figure>
</template>

<style scoped>
/* A demo is the app's own type, not the page's prose. */
.demo-frame {
  font-size: 0.875rem;
  line-height: 1.5;
  /* Contain fixed-position parts (a bottom bar, a sheet) inside the frame. */
  transform: translateZ(0);
}
</style>
