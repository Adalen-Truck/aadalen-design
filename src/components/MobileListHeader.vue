<script setup lang="ts">
import { shallowRef } from "vue";
import CompactSearch from "./CompactSearch.vue";

withDefaults(defineProps<{
    title: string
    /** Show the compact (icon → input) search control on the right. */
    searchable?: boolean
    /** v-model:search — the search query, surfaced via CompactSearch. */
    search?: string
    searchPlaceholder?: string
    searchLabel?: string
    /**
     * When set, renders a back chevron before the title (accessible name =
     * this label) and emits `back` on tap. Detail/flow pages wire this to a
     * history-aware handler; list pages leave it unset.
     */
    backLabel?: string
    /**
     * Opt-in: one line under the title, truncated. For a line the reader acts
     * on — the steps of a field task ("Skann en hylle, legg til produkter…") —
     * not for copy that explains what the page is. Unset, the bar is exactly
     * as before.
     */
    subtitle?: string
}>(), {
    searchable: false,
    search: "",
    searchPlaceholder: undefined,
    searchLabel: undefined,
    backLabel: undefined,
    subtitle: undefined
});

defineEmits<{
    (event: "update:search", value: string): void
    (event: "back"): void
}>();

// While the search is open it takes the whole row and the title steps out
// (still there for a screen reader). Squeezed beside it instead, the title
// was cut to "Ma…" — or to a single glyph peeking out at the left edge when
// the page had an action as well.
const searchOpen = shallowRef(false);
</script>

<template>
  <!-- min-w-0: as a grid child (PageLayout/DataTable both render this inside a
       `grid`), the default min-width:auto would let a long nowrap title propagate
       its full text width upward and expand the mobile layout viewport. -->
  <header
    class="sticky top-0 z-30 min-w-0 border-b border-border bg-canvas"
    :style="{ paddingTop: 'env(safe-area-inset-top)' }"
  >
    <div class="flex min-w-0 items-center justify-between gap-3 px-4 pt-3 pb-2">
      <button
        v-if="backLabel"
        :aria-label="backLabel"
        class="tap-press tap-target relative flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-paper text-text-2 transition-colors hover:border-accent hover:text-accent"
        type="button"
        @click="$emit('back')"
      >
        <i class="pi pi-chevron-left text-base" />
      </button>
      <!-- Same treatment as PageLayout's default heading: a page title must not
           change typeface depending on which shell happens to render it. -->
      <!-- Only with a title: a table with filters but no title (the Sync
           tabs) used to render an empty h1, a second one on the page. -->
      <h1
        v-if="title"
        class="min-w-0 flex-1 truncate text-2xl font-semibold text-text"
        :class="searchOpen && searchable ? 'sr-only' : ''"
      >
        {{ title }}
      </h1>
      <div
        class="ml-auto flex items-center gap-1"
        :class="searchOpen && searchable ? 'min-w-0 flex-1' : 'shrink-0'"
      >
        <slot name="actions" />
        <CompactSearch
          v-if="searchable"
          :model-value="search"
          :placeholder="searchPlaceholder"
          :search-label="searchLabel"
          @update:expanded="searchOpen = $event"
          @update:model-value="$emit('update:search', $event)"
        />
      </div>
    </div>
    <!-- Tucked under the title row (its pb-2 already spaces the two), and
         kept while the search is open: it says what to do, not what the page
         is called. -->
    <p
      v-if="subtitle"
      class="-mt-1 min-w-0 truncate px-4 pb-2.5 text-meta leading-snug text-text-2"
      data-list-bar-subtitle
    >
      {{ subtitle }}
    </p>
    <div
      v-if="$slots.chips"
      class="px-4 pb-3"
    >
      <slot name="chips" />
    </div>
  </header>
</template>
