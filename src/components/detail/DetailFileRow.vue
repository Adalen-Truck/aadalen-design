<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useUiLabels } from "../../labels";

/**
 * One file in a flat list: a paper "page" glyph naming the format, the name and
 * a meta line, and a download mark that lights up with the row. The whole row is
 * the link. Used for documents on every flat detail page (and the job drawer).
 *
 * `action` is an optional per-row control (delete), shown beside the download
 * mark on desktop.
 *
 * `thumbnail` shows a photo in place of the format glyph; a photo the browser
 * cannot draw (HEIC outside Safari, a removed file) falls back to the glyph.
 */
const props = withDefaults(defineProps<{
    href?: string
    name: string
    meta?: string
    /** File name or MIME type — only used to pick the format label. */
    format?: string
    /** Tooltip and accessible name of the download mark (the app's "Download" when omitted). */
    downloadLabel?: string
    /** A small image of the file itself, for photos. */
    thumbnail?: string
}>(), {
    href: undefined,
    thumbnail: undefined,
    meta: undefined,
    format: undefined,
    downloadLabel: undefined
});

const uiLabels = useUiLabels();
const downloadName = computed(() => props.downloadLabel ?? uiLabels.value.download);

defineSlots<{ action?: () => unknown }>();

const label = computed(() => {
    const source = (props.format ?? props.name).toLowerCase();
    if (source.includes("pdf")) return "PDF";
    if (/jpe?g/.test(source)) return "JPG";
    if (source.includes("png")) return "PNG";
    if (source.includes("heic")) return "HEIC";
    if (/word|docx?\b/.test(source)) return "DOC";
    if (/sheet|excel|xlsx?\b|csv/.test(source)) return "XLS";
    return "FIL";
});

const isImage = computed(() => ["JPG", "PNG", "HEIC"].includes(label.value));

const thumbnailFailed = ref(false);
watch(() => props.thumbnail, () => {
    thumbnailFailed.value = false;
});
</script>

<template>
  <div class="group relative -mx-2 flex items-center rounded-control hover:bg-text/4 mobile:mx-0 mobile:rounded-none">
    <a
      class="grid min-h-12 min-w-0 flex-1 grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-[11px] rounded-control px-2 py-[7px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent mobile:min-h-14 mobile:px-0"
      :href="href"
      rel="noopener"
      target="_blank"
    >
      <img
        v-if="thumbnail && !thumbnailFailed"
        alt=""
        class="h-9 w-8 rounded-control border border-border bg-sunken object-cover"
        decoding="async"
        loading="lazy"
        :src="thumbnail"
        @error="thumbnailFailed = true"
      >
      <span
        v-else
        aria-hidden="true"
        class="grid h-9 w-8 place-items-center rounded-control border border-border bg-paper text-[9px] font-semibold tracking-[0.04em]"
        :class="isImage ? 'text-accent' : 'text-status-danger-mark'"
      >{{ label }}</span>
      <!-- With an action, the text stops short of it: the action sits over the
           row (below), and a long name would otherwise run underneath. -->
      <span
        class="min-w-0"
        :class="$slots.action ? 'pr-9 mobile:pr-0' : ''"
      >
        <span class="block truncate text-sm font-normal text-text">{{ name }}</span>
        <span
          v-if="meta"
          class="mt-px block truncate text-caption text-text-3"
        >{{ meta }}</span>
      </span>
      <span
        class="grid size-[30px] place-items-center rounded-control text-text-3 group-hover:text-accent"
        :title="downloadName"
      >
        <i
          aria-hidden="true"
          class="pi pi-download text-[14px]"
        />
        <!-- A title on a span is never announced; this is. -->
        <span class="sr-only">{{ downloadName }}</span>
      </span>
    </a>
    <!-- Beside the download mark on desktop, over the row rather than in a column
         of its own, so rows with and without an action line up. -->
    <span
      v-if="$slots.action"
      class="absolute right-10 top-1/2 -translate-y-1/2 mobile:static mobile:translate-y-0"
    >
      <slot name="action" />
    </span>
  </div>
</template>
