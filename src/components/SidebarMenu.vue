<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import type { SidebarMenuItem } from "../types/sidebar-menu";
import { useUiLabels } from "../labels";

type Props = {
    menuItems: SidebarMenuItem[]
    onItemClick?: () => void
    activeMatch?: "name" | "path"
    mode?: "colorful" | "white" | "ink"
};

const props = withDefaults(defineProps<Props>(), { onItemClick: undefined, activeMatch: undefined, mode: "ink" });
const route = useRoute();

function isVisible (item: SidebarMenuItem): boolean {
    if (item.visible === false) {
        return false;
    }
    // A group with no visible children collapses to nothing — don't show an
    // empty heading.
    if (item.children) {
        return item.children.some(child => child.visible !== false);
    }
    return true;
}

const visibleItems = computed(() => props.menuItems.filter(isVisible));

/** Every route the menu links to, groups' children included. */
const menuRouteNames = computed(() => new Set(
    props.menuItems
        .flatMap(item => [item, ...(item.children ?? [])])
        .map(item => item.route)
        .filter((name): name is string => Boolean(name))
));

/**
 * Accordion: at most one group open at a time, and the open one follows the
 * route. A sidebar long enough to need groups is one where every group open at
 * once is the problem being solved, so opening one closes the rest.
 *
 * Deliberately NOT persisted. The alternative to persistence is deriving the
 * state from the route, which is strictly better here: after a reload you are
 * looking at the group you are actually in, rather than the one you last
 * expanded. `defaultOpen` is therefore ignored for grouped items — the active
 * route decides — and stays on the type only for the ungrouped legacy callers.
 */
const openGroup = ref<string | null>(null);

/** The group holding the current route, if any. */
const activeGroupLabel = computed(() => {
    const match = visibleItems.value.find(item =>
        item.children?.some(child => isActiveRoute(child)));
    return match?.label ?? null;
});

// `immediate`, so the first paint already shows the right group open. A route
// change into another group moves the accordion with it; a route change inside
// the open group leaves it alone, and a route with no group (Dashboard) closes
// everything rather than stranding an unrelated group open.
watch(activeGroupLabel, label => { openGroup.value = label; }, { immediate: true });

function isGroupOpen (item: SidebarMenuItem): boolean {
    return openGroup.value === item.label;
}

function toggleGroup (item: SidebarMenuItem): void {
    openGroup.value = isGroupOpen(item) ? null : item.label;
}

/** Ties each toggle to the list it controls, for `aria-controls`. */
function groupId (item: SidebarMenuItem): string {
    return `sidebar-group-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function handleItemClick (): void {
    props.onItemClick?.();
}

/**
 * The page an item stands for, and every page below it: a list's detail pages
 * and a settings hub's sub-pages keep their menu item lit, or the sidebar loses
 * "you are here" one click into any register.
 *
 * Two ways a page belongs to an item:
 *  - by name: a `<stem>.index` item owns every `<stem>.*` route (the
 *    `partner-customers.index` → `partner-customers.detail` convention);
 *  - by `meta.navParent`, the route names (one or several) of the item a page
 *    files under when its name does not say so (Innstillinger's sub-pages, a
 *    job opened from Oppdrag).
 */
function isActiveRoute (item: SidebarMenuItem): boolean {
    if (!item.route) {
        return false;
    }

    if (props.activeMatch === "path") {
        return route.path === item.route || route.path.startsWith(`${item.route}/`);
    }

    const name = typeof route.name === "string" ? route.name : null;
    if (name === null) {
        return false;
    }
    if (name === item.route) {
        return true;
    }
    // A page that is a menu item of its own (Mine bud under Markedsplass) is
    // never also lit as another item's sub-page.
    if (menuRouteNames.value.has(name)) {
        return false;
    }
    if (item.route.endsWith(".index") && name.startsWith(item.route.slice(0, -"index".length))) {
        return true;
    }
    const parent = route.meta?.navParent;
    return Array.isArray(parent) ? parent.includes(item.route) : parent === item.route;
}

type MenuSection = { heading: SidebarMenuItem | null; items: SidebarMenuItem[] };

/**
 * The visible items cut into sections at each separator. A separator is a
 * section's HEADING, not a list item of its own, so its links are a labelled
 * group to a screen reader rather than a run of links after a stray line of
 * text.
 */
const sections = computed<MenuSection[]>(() => {
    const result: MenuSection[] = [{ heading: null, items: [] }];
    for (const item of visibleItems.value) {
        if (item.separator) {
            result.push({ heading: item, items: [] });
        } else {
            result.at(-1)?.items.push(item);
        }
    }
    return result.filter(section => section.items.length > 0);
});

function headingId (item: SidebarMenuItem): string {
    return `sidebar-section-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function linkTo (item: SidebarMenuItem): string | { name: string } {
    return props.activeMatch === "path" ? (item.route as string) : { name: item.route as string };
}

function linkClass (item: SidebarMenuItem): string {
    const active = isActiveRoute(item);
    if (props.mode === "white") {
        return active ? "bg-accent-soft text-accent-ink" : "text-text-2 hover:bg-accent-soft hover:text-accent-ink";
    }
    if (props.mode === "ink") {
        // `nav-ink-active` (theme.css) carries the accent gradient. The active
        // nav item is one of the four places the design system allows accent —
        // a flat white tint left it as the only one that didn't.
        return active ? "nav-ink-active text-white" : "text-white/70 hover:bg-white/[0.04] hover:text-white";
    }
    // Colorful (petrol): white at 75 %, as legible on petrol as ink's 70 % on
    // ink. The muted text grey it had was barely readable there (0.9.2).
    return active ? "nav-ink-active text-white" : "text-white/75 hover:bg-white/5 hover:text-white";
}

function iconClass (item: SidebarMenuItem): string {
    const active = isActiveRoute(item);
    if (props.mode === "white") {
        return active ? "text-accent-strong" : "text-accent";
    }
    if (props.mode === "ink") {
        return active ? "text-white" : "text-white/60";
    }
    return active ? "text-white" : "text-white/65";
}

/** The badge, when there is one to show: set, and not a zero. */
function badgeOf (item: SidebarMenuItem): string | null {
    if (item.badge === undefined || item.badge === null || item.badge === "" || item.badge === 0 || item.badge === "0") {
        return null;
    }
    return String(item.badge);
}

function badgeClass (item: SidebarMenuItem): string {
    const active = isActiveRoute(item);
    if (props.mode === "white") {
        return active ? "bg-accent text-white" : "bg-sunken text-text-2";
    }
    return active ? "bg-white/20 text-white" : "bg-white/10 text-white/80";
}

const uiLabels = useUiLabels();
</script>

<template>
  <div class="flex flex-1 flex-col gap-3 p-4 ">
    <nav
      :aria-label="uiLabels.mainMenu"
      class="flex-1"
    >
      <!-- One block per section: a separator is the section's heading, and the
           list under it is labelled by it, so a screen reader announces
           "Kunder, list, 3 items" rather than a stray line of text. -->
      <div
        v-for="(section, sectionIndex) in sections"
        :key="section.heading?.label ?? `section-${sectionIndex}`"
        :class="sectionIndex > 0 ? 'mt-5' : ''"
      >
        <h2
          v-if="section.heading"
          :id="headingId(section.heading)"
          class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.14em]"
          :class="props.mode === 'white' ? 'text-text-3' : 'text-white/60'"
        >
          {{ section.heading.label }}
        </h2>
        <ul
          :aria-labelledby="section.heading ? headingId(section.heading) : undefined"
          class="flex flex-col gap-1"
        >
          <li
            v-for="item in section.items"
            :key="item.label"
          >
            <template v-if="item.children">
              <button
                :aria-controls="groupId(item)"
                :aria-expanded="isGroupOpen(item)"
                class="flex w-full items-center gap-3 rounded-control pl-3 pr-3 py-2 text-sm lg:text-base font-medium transition"
                :class="[
                  props.mode === 'white'
                    ? 'text-text-2 hover:bg-accent-soft hover:text-accent-ink'
                    : props.mode === 'ink'
                      ? 'text-white/70 hover:bg-white/[0.04] hover:text-white'
                      : 'text-white/75 hover:bg-white/5 hover:text-white',
                  // A collapsed group still has to say the current page is in
                  // there, or closing it loses the only 'you are here' cue.
                  activeGroupLabel === item.label && !isGroupOpen(item)
                    ? (props.mode === 'white' ? 'text-text' : 'text-white')
                    : '',
                ]"
                type="button"
                @click="toggleGroup(item)"
              >
                <span
                  v-if="item.icon"
                  aria-hidden="true"
                  :class="[
                    item.icon,
                    'text-[18px]',
                    props.mode === 'white' ? 'text-accent' : 'text-white/60',
                  ]"
                />
                <span class="flex-1 text-left">{{ item.label }}</span>
                <!-- A dot standing in for the active child while the group is
                   shut; it would only repeat the highlight once open. -->
                <span
                  v-if="activeGroupLabel === item.label && !isGroupOpen(item)"
                  aria-hidden="true"
                  class="size-1.5 shrink-0 rounded-full"
                  :class="props.mode === 'white' ? 'bg-accent' : 'bg-white/70'"
                />
                <span
                  aria-hidden="true"
                  class="pi pi-chevron-down text-[12px] motion-safe:transition-transform"
                  :class="[
                    isGroupOpen(item) ? '' : '-rotate-90',
                    props.mode === 'white' ? 'text-text-3' : 'text-white/50',
                  ]"
                />
              </button>
              <!-- Animated by grid-template-rows 0fr→1fr rather than max-height:
                 it resolves to the content's real height, so no magic number
                 has to be kept larger than the longest group. The child must
                 carry `overflow-hidden` for the 0fr end to actually clip. -->
              <!-- `inert` rather than a tabindex sweep: a collapsed section is
                 clipped to zero height, which hides it from the eye but leaves
                 it focusable and still in the accessibility tree — a screen
                 reader would read out links the sighted user cannot see. One
                 attribute takes it out of the tab order, out of that tree and
                 out of pointer events together. -->
              <div
                class="grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200 motion-safe:ease-out"
                :class="isGroupOpen(item) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                :inert="!isGroupOpen(item)"
              >
                <ul
                  :id="groupId(item)"
                  class="flex flex-col gap-1 overflow-hidden pl-3"
                  :class="isGroupOpen(item) ? 'mt-1' : ''"
                >
                  <li
                    v-for="child in item.children.filter(c => c.visible !== false)"
                    :key="child.label"
                  >
                    <RouterLink
                      v-ripple
                      class="relative flex items-center gap-3 rounded-control pl-3 pr-3 py-2 text-sm lg:text-base font-medium transition"
                      :class="linkClass(child)"
                      :to="linkTo(child)"
                      @click="handleItemClick"
                    >
                      <span
                        v-if="props.mode === 'ink' && isActiveRoute(child)"
                        aria-hidden="true"
                        class="pointer-events-none absolute -left-4 top-1.5 bottom-1.5 w-[3px] rounded-full bg-paper"
                      />
                      <span
                        v-if="child.icon"
                        aria-hidden="true"
                        :class="[child.icon, 'text-[18px]', iconClass(child)]"
                      />
                      <span class="flex-1">{{ child.label }}</span>
                      <span
                        v-if="badgeOf(child)"
                        class="min-w-5 rounded-full px-1.5 py-px text-center text-[11px] font-semibold tabular-nums"
                        :class="badgeClass(child)"
                      >{{ badgeOf(child) }}</span>
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </template>
            <RouterLink
              v-else-if="item.route"
              v-ripple
              class="relative flex items-center gap-3 rounded-control pl-3 pr-3 py-2 text-sm lg:text-base font-medium transition"
              :class="linkClass(item)"
              :to="linkTo(item)"
              @click="handleItemClick"
            >
              <span
                v-if="props.mode === 'ink' && isActiveRoute(item)"
                aria-hidden="true"
                class="pointer-events-none absolute -left-4 top-1.5 bottom-1.5 w-[3px] rounded-full bg-paper"
              />
              <span
                v-if="item.icon"
                aria-hidden="true"
                :class="[item.icon, 'text-[18px]', iconClass(item)]"
              />
              <span class="flex-1">{{ item.label }}</span>
              <span
                v-if="badgeOf(item)"
                class="min-w-5 rounded-full px-1.5 py-px text-center text-[11px] font-semibold tabular-nums"
                :class="badgeClass(item)"
              >{{ badgeOf(item) }}</span>
            </RouterLink>
            <a
              v-else
              v-ripple
              class="flex items-center gap-3 rounded-control px-3 py-2 text-sm lg:text-base font-medium transition"
              :class="props.mode === 'white'
                ? 'text-text-2 hover:bg-accent-soft hover:text-accent-ink'
                : 'text-white/70 hover:bg-white/[0.04] hover:text-white'"
              :href="item.url"
              :target="item.target"
              @click="handleItemClick"
            >
              <span
                v-if="item.icon"
                aria-hidden="true"
                :class="[
                  item.icon,
                  'text-[18px]',
                  props.mode === 'white' ? 'text-accent' : 'text-white/60',
                ]"
              />
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
    <div
      v-if="$slots.footer"
      class="mt-auto"
    >
      <slot
        :mode="props.mode"
        name="footer"
      />
    </div>
  </div>
</template>
