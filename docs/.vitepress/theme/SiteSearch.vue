<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vitepress";

import { data as index } from "./search.data";

const router = useRouter();
const query = ref("");
const open = ref(false);
const active = ref(0);
const input = ref<HTMLInputElement | null>(null);

/** Every word must appear; a title match ranks above a description match. */
const results = computed(() => {
    const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
        .map(item => {
            const title = item.title.toLowerCase();
            const all = `${title} ${item.page.toLowerCase()} ${item.text.toLowerCase()}`;
            if (!words.every(word => all.includes(word))) return null;
            // A word that starts a word of the title counts most («red» → «Brand red», not «Required»).
            const starts = words.filter(word => new RegExp(`(^|[^\\p{L}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u").test(title)).length;
            const score = starts * 3 + words.filter(word => title.includes(word)).length + (item.page ? 0 : 1);
            return { item, score };
        })
        .filter((hit): hit is { item: typeof index[number]; score: number } => hit !== null)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map(hit => hit.item);
});

function go (url: string) {
    open.value = false;
    query.value = "";
    input.value?.blur();
    void router.go(url);
}

function onKey (event: KeyboardEvent) {
    if (event.key === "ArrowDown") { active.value = Math.min(active.value + 1, results.value.length - 1); event.preventDefault(); }
    if (event.key === "ArrowUp") { active.value = Math.max(active.value - 1, 0); event.preventDefault(); }
    if (event.key === "Enter" && results.value[active.value]) go(results.value[active.value]!.url);
    if (event.key === "Escape") { open.value = false; input.value?.blur(); }
}

// «/» anywhere focuses the search, as on GitHub.
function onSlash (event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (event.key === "/" && !/input|textarea|select/i.test(target.tagName) && !target.isContentEditable) {
        event.preventDefault();
        input.value?.focus();
    }
}
onMounted(() => document.addEventListener("keydown", onSlash));
onUnmounted(() => document.removeEventListener("keydown", onSlash));
</script>

<template>
  <div class="relative w-[min(26rem,40vw)] mobile:w-full">
    <i
      aria-hidden="true"
      class="pi pi-search pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-text-3"
    />
    <input
      ref="input"
      v-model="query"
      aria-autocomplete="list"
      aria-controls="site-search-results"
      :aria-expanded="open && results.length > 0"
      aria-label="Search the site"
      class="h-9 w-full rounded-control border border-border bg-canvas pl-8 pr-8 text-sm outline-none focus:border-accent focus:bg-paper"
      placeholder="Search colours, logo, components …"
      role="combobox"
      type="search"
      @blur="open = false"
      @focus="open = true"
      @input="open = true; active = 0"
      @keydown="onKey"
    >
    <kbd class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border px-1 font-mono text-[10px] text-text-3 mobile:hidden">/</kbd>
    <ul
      v-if="open && results.length"
      id="site-search-results"
      class="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-card border border-border bg-paper py-1 shadow-hero"
      role="listbox"
    >
      <li
        v-for="(result, i) in results"
        :key="result.url"
        :aria-selected="i === active"
        class="cursor-pointer px-3 py-2"
        :class="i === active ? 'bg-accent-soft' : ''"
        role="option"
        @mousedown.prevent="go(result.url)"
        @mouseenter="active = i"
      >
        <span class="block text-sm font-semibold text-text">{{ result.title }}</span>
        <span
          v-if="result.page || result.text"
          class="block truncate text-xs text-text-2"
        >{{ result.page || result.text }}</span>
      </li>
    </ul>
  </div>
</template>
