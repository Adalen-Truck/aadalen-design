<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import BottomSheet from "./BottomSheet.vue";
import type { SidebarMenuItem } from "../types/sidebar-menu";

const props = defineProps<{
    modelValue: boolean
    /** Sheet title, e.g. the localized "More". */
    title: string
    userLabel: string
    userEmail: string
    userInitial: string
    userImage?: string | null
    /** Sidebar menu items — overflow links not already surfaced as primary tabs. */
    menuItems: SidebarMenuItem[]
    /** Routes already shown as bottom tabs — excluded from the overflow list
        unless `showAllItems` is set. */
    primaryRoutes: string[]
    /** When true, the overflow list includes bottom-tab routes too, so More is a
        complete menu (every page reachable here). Default false keeps the
        original behaviour of hiding what's already a bottom tab. */
    showAllItems?: boolean
    /** How `menuItems[].route` values are pushed: as route names or raw paths. */
    routeMatch?: "name" | "path"
    /** Destination for the profile card tap. */
    profileRoute?: string
    signOutLabel: string
    /** App version shown in the sheet footer. */
    version?: string
}>();

const emit = defineEmits<{
    (event: "update:modelValue", value: boolean): void
    (event: "sign-out"): void
}>();

const router = useRouter();

// Overflow links: visible sidebar routes minus the ones already on the tab bar,
// grouped under the same section headings (separator labels) as the sidebar.
type OverflowGroup = { label: string | null; items: SidebarMenuItem[] };

const overflowGroups = computed<OverflowGroup[]>(() => {
    const groups: OverflowGroup[] = [];
    let current: OverflowGroup = { label: null, items: [] };

    const include = (item: SidebarMenuItem): boolean =>
        item.visible !== false &&
        Boolean(item.route) &&
        (props.showAllItems || !props.primaryRoutes.includes(item.route as string));

    for (const item of props.menuItems) {
        if (item.separator) {
            if (current.items.length > 0) groups.push(current);
            current = { label: item.label ?? null, items: [] };
            continue;
        }
        // A collapsible sidebar group (the customer app's Maskiner, Service,
        // Min bedrift, …) is a section of its own here, headed by the group's
        // name, as the sidebar heads it. Its pages used to be flattened into
        // whatever came before, so the phone's Meny read as one long list with
        // no way to tell service pages from company ones. Top-level items on
        // either side of a group keep their own unheaded section; a group with
        // no visible page is left out.
        if (item.children) {
            if (item.visible === false) continue;
            const pages = item.children.filter(include);
            if (pages.length === 0) continue;
            if (current.items.length > 0) groups.push(current);
            groups.push({ label: item.label ?? null, items: pages });
            current = { label: null, items: [] };
            continue;
        }
        if (include(item)) current.items.push(item);
    }
    if (current.items.length > 0) groups.push(current);

    return groups;
});

function go (route: string) {
    emit("update:modelValue", false);
    if (props.routeMatch === "path") {
        router.push(route);
    } else {
        router.push({ name: route });
    }
}

function close () {
    emit("update:modelValue", false);
}

function openProfile () {
    if (props.profileRoute) {
        go(props.profileRoute);
    }
}

function signOut () {
    emit("update:modelValue", false);
    emit("sign-out");
}
</script>

<template>
  <BottomSheet
    max-height="92%"
    :model-value="modelValue"
    :title="title"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <!-- Profile card -->
    <button
      class="tap-press mb-4 flex w-full items-center gap-3 rounded-card border border-border-2 bg-paper p-4 text-left"
      type="button"
      @click="openProfile"
    >
      <img
        v-if="userImage"
        alt=""
        class="size-12 rounded-full object-cover"
        :src="userImage"
      >
      <span
        v-else
        class="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-ink text-base font-semibold text-white"
      >{{ userInitial }}</span>
      <div class="min-w-0 flex-1">
        <div class="truncate font-display text-[16px] font-semibold text-text">
          {{ userLabel }}
        </div>
        <div class="truncate text-[13px] text-text-3">
          {{ userEmail }}
        </div>
      </div>
      <i
        v-if="profileRoute"
        aria-hidden="true"
        class="pi pi-chevron-right text-text-3"
      />
    </button>

    <!-- App-specific rows pinned under the profile card (e.g. active company). -->
    <slot
      :close="close"
      :go="go"
      name="after-profile"
    />

    <!-- Overflow navigation, grouped like the sidebar -->
    <template
      v-for="(group, groupIndex) in overflowGroups"
      :key="group.label ?? groupIndex"
    >
      <p
        v-if="group.label"
        class="mb-2 px-1 text-[11.5px] font-bold uppercase tracking-wide text-text-3"
      >
        {{ group.label }}
      </p>
      <div class="mb-4 overflow-hidden rounded-card border border-border-2 bg-paper">
        <button
          v-for="item in group.items"
          :key="item.route"
          class="tap-press flex w-full items-center gap-3 border-b border-border-2 px-4 py-[14px] text-left last:border-b-0"
          type="button"
          @click="go(item.route!)"
        >
          <span class="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
            <i
              aria-hidden="true"
              :class="item.icon"
            />
          </span>
          <span class="flex-1 text-[15.5px] font-semibold text-text">{{ item.label }}</span>
          <i
            aria-hidden="true"
            class="pi pi-chevron-right text-sm text-text-3"
          />
        </button>
      </div>
    </template>

    <!-- App-specific sections before sign-out (preferences, feedback, ...). -->
    <slot
      :close="close"
      :go="go"
      name="extra"
    />

    <!-- Account -->
    <div class="overflow-hidden rounded-card border border-border-2 bg-paper">
      <button
        class="tap-press flex w-full items-center gap-3 px-4 py-[14px] text-left"
        type="button"
        @click="signOut"
      >
        <span class="flex size-8 shrink-0 items-center justify-center rounded-control bg-status-danger-bg text-status-danger-fg">
          <i
            aria-hidden="true"
            class="pi pi-sign-out"
          />
        </span>
        <span class="flex-1 text-[15.5px] font-semibold text-status-danger-fg">{{ signOutLabel }}</span>
      </button>
    </div>

    <p
      v-if="version"
      class="mt-4 pb-2 text-center text-xs text-text-3"
    >
      v{{ version }}
    </p>
  </BottomSheet>
</template>
