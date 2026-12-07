<script setup lang="ts">
import { ref } from "vue";

/**
 * A colour: its patch, its name, what it is for, and its codes, each one
 * copied with a click (a designer pasting into InDesign, a developer into CSS).
 */
const props = defineProps<{
    /** Any CSS colour: a hex, or `var(--color-accent)`. */
    color: string
    name: string
    /** One code, shown and copied as is ("#ED1D24", "--color-accent"). */
    value?: string
    /** Several codes, each labelled: [{ label: "CMYK", value: "0 99 100 0" }]. */
    values?: Array<{ label: string; value: string }>
    use?: string
    /** Draw the patch's edge, for a colour close to white. */
    edge?: boolean
}>();

const copied = ref<string | null>(null);

function codes () {
    return props.values ?? (props.value ? [{ label: "", value: props.value }] : []);
}

async function copy (value: string) {
    try {
        await navigator.clipboard.writeText(value);
        copied.value = value;
        setTimeout(() => { if (copied.value === value) copied.value = null; }, 1400);
    } catch {
        // No clipboard (an old browser, a page not on https): the value is on screen to select.
    }
}
</script>

<template>
  <div class="flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-paper">
    <div
      class="h-20"
      :class="edge ? 'border-b border-border' : ''"
      :style="{ background: color }"
    />
    <div class="flex flex-col gap-1 p-3">
      <span class="text-sm font-semibold text-text">{{ name }}</span>
      <span
        v-if="use"
        class="text-xs leading-snug text-text-2"
      >{{ use }}</span>
      <div
        v-if="codes().length"
        class="mt-1.5 flex flex-col gap-0.5"
      >
        <button
          v-for="code in codes()"
          :key="code.label + code.value"
          :aria-label="`Copy ${code.label ? code.label + ' ' : ''}${code.value}`"
          class="group flex items-center justify-between gap-2 rounded-[6px] px-1.5 py-0.5 -mx-1.5 text-left hover:bg-sunken"
          type="button"
          @click="copy(code.value)"
        >
          <span class="flex min-w-0 items-baseline gap-1.5">
            <span
              v-if="code.label"
              class="w-9 shrink-0 text-[11px] font-semibold uppercase tracking-wide text-text-3"
            >{{ code.label }}</span>
            <code class="truncate font-mono text-xs text-text-2">{{ code.value }}</code>
          </span>
          <i
            aria-hidden="true"
            class="pi text-[11px]"
            :class="copied === code.value ? 'pi-check text-status-ok-fg' : 'pi-copy text-text-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'"
          />
        </button>
      </div>
    </div>
  </div>
</template>
