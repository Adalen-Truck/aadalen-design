<script setup lang="ts">
import { computed, ref } from "vue";

import { CATALOGUE_GROUPS, type CatalogueEntry } from "./catalogue";

const files = import.meta.glob<{ default: CatalogueEntry[] }>("../../components/catalogue/*.ts", { eager: true });
/** The pages' order in the menu, so a group lists its parts as the pages do. */
const PAGE_ORDER = ["shell", "lists", "filters", "data-table", "detail", "forms", "controls", "feedback", "loading", "mobile"];
const rank = (path: string) => {
    const i = PAGE_ORDER.indexOf(path.replace(/^.*\/|\.ts$/g, ""));
    return i === -1 ? PAGE_ORDER.length : i;
};
const entries = Object.entries(files)
    .sort(([a], [b]) => rank(a) - rank(b))
    .flatMap(([, file]) => file.default);

const query = ref("");
const groups = computed(() => {
    const q = query.value.trim().toLowerCase();
    const shown = q ? entries.filter(entry => `${entry.name} ${entry.what} ${entry.group}`.toLowerCase().includes(q)) : entries;
    return CATALOGUE_GROUPS
        .map(group => ({ group, entries: shown.filter(entry => entry.group === group) }))
        .filter(group => group.entries.length > 0);
});
</script>

<template>
  <div class="not-doc flex flex-col gap-8">
    <label class="relative block max-w-md">
      <span class="sr-only">Filter the components</span>
      <i
        aria-hidden="true"
        class="pi pi-search pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-text-3"
      />
      <input
        v-model="query"
        class="h-10 w-full rounded-control border border-border bg-paper pl-8 pr-3 text-sm outline-none focus:border-accent"
        placeholder="Filter: a name, or what it is for («empty», «table», «phone»)"
        type="search"
      >
    </label>
    <section
      v-for="group in groups"
      :key="group.group"
      :aria-labelledby="`catalogue-${group.group}`"
    >
      <h2
        :id="`catalogue-${group.group}`"
        class="mb-3 text-xs font-semibold uppercase tracking-wider text-text-3"
      >
        {{ group.group }}
      </h2>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <a
          v-for="entry in group.entries"
          :key="entry.name"
          class="surface-quiet is-interactive flex flex-col overflow-hidden"
          :href="entry.href"
        >
          <div
            aria-hidden="true"
            class="relative h-44 overflow-hidden border-b border-border bg-canvas"
            inert
          >
            <div
              class="pointer-events-none absolute left-0 top-0 origin-top-left p-4"
              :style="{ width: `${100 / (entry.scale ?? 0.5)}%`, transform: `scale(${entry.scale ?? 0.5})` }"
            >
              <component :is="entry.preview" />
            </div>
          </div>
          <div class="flex flex-col gap-1 p-4">
            <span class="text-h4 text-text">{{ entry.name }}</span>
            <span class="text-caption text-text-2">{{ entry.what }}</span>
          </div>
        </a>
      </div>
    </section>
    <p
      v-if="groups.length === 0"
      class="text-sm text-text-2"
    >
      Nothing matches «{{ query }}».
    </p>
  </div>
</template>
