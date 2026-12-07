<script setup lang="ts">
import type { TabItem } from "../types/bottom-tab";

/**
 * The phone's floating tab dock — the footer of every page that has no action
 * bar of its own (the footer rule: exactly one footer per phone page; see
 * MobileActionBar and useDetailChrome). The app shell renders it and builds
 * `items` per app (apps/web useMobileTabs): four in the portal — five where a
 * staff dock (internal, admin) gives the assistant a tab — and up to six in
 * TryggJobb, the last one "Meny"/"Mer".
 *
 * Tabs share the dock equally. A label longer than its share widens its own
 * tab instead of being cut ("Kommandoer" in a 320px admin dock), so labels
 * never truncate while the dock fits; test/browser/mobile-chrome.spec.ts
 * measures every real dock in nb, sv and en at 320/360/390.
 */
defineProps<{
    items: TabItem[]
    /** Key of the tab to light up; "" for none. */
    activeKey: string
}>();

const emit = defineEmits<{
    (event: "select", item: TabItem): void
}>();
</script>

<template>
  <nav
    class="bottom-bar-surface fixed left-[max(12px,env(safe-area-inset-left))] right-[max(12px,env(safe-area-inset-right))] bottom-[calc(env(safe-area-inset-bottom)+12px)] z-40 flex overflow-hidden rounded-card border"
    data-tab-dock
  >
    <!-- flex-1 with the default min-width:auto: equal shares while every label
         fits its share; a longer label takes what it needs and the others
         shrink. -->
    <button
      v-for="item in items"
      :key="item.key"
      :aria-current="activeKey === item.key ? (item.action ? 'true' : 'page') : undefined"
      :aria-label="item.ariaLabel"
      class="tap-press flex flex-1 items-center justify-center py-2"
      :class="items.length > 4 ? 'px-0' : 'px-1'"
      type="button"
      @click="emit('select', item)"
    >
      <!-- Inner pill carries the active state: a filled accent-soft background so
           the current tab reads at a glance, not just a colour shift. The pill's
           side padding is kept tight: a 320px dock of four gives each tab ~65px,
           and nb "Katalog" / "Oppdrag" in bold need ~50 of it. Past four tabs
           the button's own side padding goes (it is only room between tabs,
           the pill keeps its own): TryggJobb's six nb labels need 362px of a
           334px dock at 360px with it, and 294px without. -->
      <span
        class="flex min-w-0 flex-col items-center gap-1 rounded-control px-1.5 py-1.5 transition-colors"
        :class="activeKey === item.key ? 'bg-accent-soft text-accent' : 'text-text-3'"
      >
        <i
          class="text-2xl leading-none"
          :class="[item.icon, activeKey === item.key ? 'font-bold' : 'font-semibold']"
        />
        <span
          class="max-w-full truncate text-[11px] leading-none"
          :class="activeKey === item.key ? 'font-bold' : 'font-semibold'"
        >{{ item.label }}</span>
      </span>
    </button>
  </nav>
</template>
