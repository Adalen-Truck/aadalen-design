<script setup lang="ts">
import { useUiLabels } from "../labels";
withDefaults(defineProps<{
    /** Logo shown pulsing in the center. */
    logoSrc?: string
    /** Optional status text under the logo. */
    label?: string
}>(), {
    logoSrc: "/aadalen-logo.svg",
    label: undefined
});

const uiLabels = useUiLabels();
</script>

<template>
  <div
    :aria-label="uiLabels.loading"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-canvas"
    role="status"
  >
    <!-- Explicit width/height: the logo SVG has no intrinsic size (viewBox
         only), so the attributes pin the layout size for any frame where the
         utility classes haven't applied yet. -->
    <img
      alt=""
      class="app-loader-logo h-14 w-auto"
      height="56"
      :src="logoSrc"
      width="200"
    >
    <p
      v-if="label"
      class="text-sm text-text-3"
    >
      {{ label }}
    </p>
  </div>
</template>

<style scoped>
/* Calm breathing pulse — mirrors the pre-mount loader in each app's
   index.html so the handoff at mount is invisible. Reduced-motion users
   get a static logo. */
@media (prefers-reduced-motion: no-preference) {
  .app-loader-logo {
    animation: app-loader-pulse 1.6s ease-in-out infinite alternate;
  }
}

@keyframes app-loader-pulse {
  from {
    opacity: 0.45;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1.03);
  }
}
</style>
