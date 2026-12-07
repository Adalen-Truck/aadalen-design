<script setup lang="ts">
/**
 * Stands in for the app's shell around a page, so a pattern can be shown as a
 * whole screen inside the site: AppShellLayout's topbar (the trail's
 * `#topbar-crumbs` on the left, the nav chips on the right) and its content
 * area, padded as its <main> is. On a phone the topbar goes and the tab dock
 * comes, unless a page's action bar has taken the footer, as in the app.
 * An app renders none of this itself: its AppShellLayout does.
 */
import { BottomTabBar, useDetailChrome, useIsMobile, type TabItem } from "@aadalen/ui";

defineProps<{
    /** The dock's lit tab on a phone. */
    activeTab: string
}>();

const isMobile = useIsMobile();
const { isDetailPage } = useDetailChrome();

/** The customer's dock, as the portal builds it. */
const tabs: TabItem[] = [
    { key: "home", label: "Dashbord", icon: "pi pi-home" },
    { key: "orders", label: "Ordrer", icon: "pi pi-box" },
    { key: "service", label: "Service", icon: "pi pi-list-check" },
    { key: "machines", label: "Maskiner", icon: "pi pi-truck" }
];
</script>

<template>
  <div class="flex min-h-[560px] flex-col bg-canvas text-text">
    <div class="flex min-h-16 items-center justify-between gap-4 border-b border-border bg-paper px-4 md:px-6 lg:px-8 mobile:hidden">
      <!-- The page's trail lands here (TopbarCrumbs teleports to it). -->
      <div
        id="topbar-crumbs"
        class="flex min-w-0 items-center"
      />
      <div
        aria-hidden="true"
        class="flex shrink-0 items-center gap-2"
      >
        <span class="nav-chip nav-chip-icon"><i class="pi pi-bell text-[14px] text-text-2" /></span>
        <span class="nav-chip">
          <span class="grid size-5 place-items-center rounded-full bg-accent-soft text-[10px] font-bold text-accent-ink">KN</span>
          Kari Nordmann
        </span>
      </div>
    </div>
    <!-- Clear of the dock while it shows, as the app's content is. -->
    <div
      class="flex min-h-0 flex-1 flex-col px-4 py-6 md:px-6 lg:px-8"
      :class="isMobile && !isDetailPage ? 'pb-(--tab-bar-clearance)' : ''"
    >
      <slot />
    </div>
    <BottomTabBar
      v-if="isMobile && !isDetailPage"
      :active-key="activeTab"
      :items="tabs"
    />
  </div>
</template>
