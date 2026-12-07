<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import InputText from "openvue/inputtext";

import { useCompactSearch } from "../composables/useCompactSearch";
import { useUiLabels } from "../labels";

const props = withDefaults(defineProps<{
    modelValue: string
    placeholder?: string
    /** Accessible label for the collapsed search trigger (the app's "Search" when omitted). */
    searchLabel?: string
    /** Controlled expanded state (optional — defaults to internal). */
    expanded?: boolean
}>(), {
    placeholder: undefined,
    searchLabel: undefined,
    expanded: undefined
});

const uiLabels = useUiLabels();
const searchName = computed(() => props.searchLabel ?? uiLabels.value.search);

const emit = defineEmits<{
    (event: "update:modelValue", value: string): void
    (event: "update:expanded", value: boolean): void
}>();

// Writable proxy over the v-model so the composable can clear it.
const queryRef = computed({
    get: () => props.modelValue,
    set: value => emit("update:modelValue", value)
});

const { expanded, hasQuery, expand, handleBlur, clear } = useCompactSearch(queryRef, {
    initialExpanded: props.expanded ?? false
});

// Mirror internal expanded state outward, and honour a controlled `expanded` prop.
watch(expanded, v => emit("update:expanded", v));
watch(() => props.expanded, v => { if (v !== undefined && v !== expanded.value) expanded.value = v; });

const input = ref<{ $el?: HTMLElement } | null>(null);

async function onExpand () {
    expand();
    await nextTick();
    const el = input.value?.$el as HTMLInputElement | undefined;
    el?.focus();
}
</script>

<template>
  <!-- Collapsed and expanded are two elements, so the growth is animated on the
       shared wrapper's width rather than between them: the button holds a fixed
       2.5rem, the bar takes the row. `transition-[flex-grow,width]` keeps it to
       layout properties a browser can animate cheaply. -->
  <!-- Collapsed: icon trigger -->
  <button
    v-if="!expanded"
    :aria-expanded="false"
    :aria-label="searchName"
    class="tap-press tap-target relative flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-paper text-text-2 transition-colors hover:border-accent hover:text-accent"
    type="button"
    @click="onExpand"
  >
    <i class="pi pi-search text-lg" />
  </button>

  <!-- Expanded: full-width input -->
  <div
    v-else
    class="search-expand flex h-10 min-w-0 flex-1 items-center gap-2"
  >
    <span class="relative flex min-w-0 flex-1 items-center">
      <i class="pi pi-search pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-xs text-text-3" />
      <InputText
        ref="input"
        :aria-label="searchName"
        class="h-10! w-full pl-8!"
        :model-value="modelValue"
        :placeholder="placeholder"
        @blur="handleBlur"
        @update:model-value="emit('update:modelValue', $event ?? '')"
      />
    </span>
    <button
      :aria-label="hasQuery ? uiLabels.clearSearch : uiLabels.close"
      class="tap-press tap-target relative flex size-10 shrink-0 items-center justify-center rounded-full text-text-2"
      type="button"
      @click="clear"
    >
      <i
        class="text-sm"
        :class="hasQuery ? 'pi pi-times' : 'pi pi-chevron-left'"
      />
    </button>
  </div>
</template>

<style scoped>
/* Opens from where the trigger sat: a short slide in from the right with a
   fade, as a transition (so a second tap mid-way retargets rather than
   restarts) and without scaling, so the placeholder text never squashes.
   `@starting-style` gives the first frame its from-state with no JS. Motion is
   dropped entirely for users who ask for less of it. */
@media (prefers-reduced-motion: no-preference) {
    .search-expand {
        transition:
            opacity 160ms var(--ease-out),
            transform 160ms var(--ease-out);

        @starting-style {
            opacity: 0;
            transform: translateX(8px);
        }
    }
}
</style>
