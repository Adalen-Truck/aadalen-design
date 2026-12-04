<script setup lang="ts">
import { ref, watch } from "vue";

/**
 * Drop-in replacement for a data-bound <img>: remote URLs (S3 presigned,
 * Dataverse) expire, and a bare <img> then renders the browser's broken-image
 * glyph. This swaps to a quiet placeholder instead. Attrs (class, style, …)
 * apply to whichever branch renders, so existing sizing/object-fit classes
 * carry over unchanged.
 *
 * `error` fires when the image fails to load, for a caller that shows its own
 * placeholder rather than this generic one (the catalogue product hero).
 */
const props = defineProps<{
    src?: string | null
    alt?: string
}>();

const emit = defineEmits<{
    (event: "error"): void
}>();

defineOptions({ inheritAttrs: false });

const failed = ref(false);

function onError (): void {
    failed.value = true;
    emit("error");
}
// A new source deserves a new attempt (e.g. refreshed presigned URL).
watch(() => props.src, () => {
    failed.value = false;
});
</script>

<template>
  <img
    v-if="src && !failed"
    :alt="alt ?? ''"
    :src="src"
    v-bind="$attrs"
    @error="onError"
  >
  <div
    v-else
    aria-hidden="true"
    class="flex items-center justify-center bg-sunken text-text-3"
    v-bind="$attrs"
  >
    <i class="pi pi-image text-xl" />
  </div>
</template>
