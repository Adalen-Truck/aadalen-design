<script setup lang="ts">
/** A large link to the Downloads page, for the pages whose files are there. */
defineProps<{ title: string; text: string }>();
</script>

<template>
  <a
    class="not-doc group my-5 flex items-center gap-4 rounded-card border border-border bg-accent-soft p-5 text-accent-ink transition-colors duration-150 ease-out hover:border-accent"
    href="/profile/downloads.html"
  >
    <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-paper">
      <i
        aria-hidden="true"
        class="pi pi-download text-lg"
      />
    </span>
    <span class="flex min-w-0 flex-col gap-0.5">
      <span class="text-h3 font-display">{{ title }}</span>
      <span class="text-sm text-text-2">{{ text }}</span>
    </span>
    <i
      aria-hidden="true"
      class="pi pi-arrow-right ml-auto shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
    />
  </a>
</template>
