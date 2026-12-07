<script setup lang="ts">
/** A list of files to download: a preview, what it is for, and the link. */
defineProps<{
    files: Array<{ name: string; href: string; what: string; format: string; preview?: string; dark?: boolean }>
}>();
</script>

<template>
  <ul class="not-doc grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
    <li
      v-for="file in files"
      :key="file.href"
      class="surface-quiet flex flex-col overflow-hidden"
    >
      <div
        v-if="file.preview"
        class="flex h-28 items-center justify-center border-b border-border p-4"
        :class="file.dark ? 'bg-ink' : 'bg-canvas'"
      >
        <img
          alt=""
          class="max-h-full max-w-full"
          :src="file.preview"
        >
      </div>
      <div class="flex flex-1 flex-col gap-1 p-4">
        <span class="text-h4 text-text">{{ file.name }}</span>
        <span class="text-caption text-text-2">{{ file.what }}</span>
        <a
          class="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent-strong hover:underline"
          download
          :href="file.href"
        >
          <i
            aria-hidden="true"
            class="pi pi-download text-xs"
          />
          Download {{ file.format }}
        </a>
      </div>
    </li>
  </ul>
</template>
