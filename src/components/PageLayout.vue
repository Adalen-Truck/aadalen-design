<script setup lang="ts">
import { computed, nextTick, onMounted, useId, useTemplateRef } from "vue";
import CompactSearch from "./CompactSearch.vue";
import ListToolbar from "./ListToolbar.vue";
import MobileActionBar from "./MobileActionBar.vue";
import MobileListHeader from "./MobileListHeader.vue";
import { hasSlotContent } from "./slot-content";
import TopbarCrumbs from "./TopbarCrumbs.vue";
import DetailNavBar from "./detail/DetailNavBar.vue";
import { DETAIL_DRAWER_TITLE_CLASS, DETAIL_PHONE_SUBLINE_CLASS, DETAIL_TITLE_CLASS } from "./detail/detail-title";
import { useRecordDrawer, useRecordDrawerTitle } from "./record-frame";
import { useIsMobile } from "../composables/useIsMobile";
import { useTitleUnderNav } from "../composables/useTitleUnderNav";
import type { DetailCrumb } from "../types/detail";

/**
 * The page shell for list and flow pages: title, subtitle and `actions`, as plain
 * page text (no card), plus the opt-in sticky title bar on a phone.
 *
 * Navigation up and out of the page
 *   Desktop: breadcrumbs. Pass `crumbs` (parents first, the current page last)
 *   and the trail renders in the app topbar (TopbarCrumbs); the page itself
 *   shows no back button.
 *   Phone (≤ 760px): a page with a parent (`backLabel`, naming it, + `@back`,
 *   wired to useBackNavigation) gets the record pages' phone header, not a list
 *   bar: DetailPageLayout's nav bar with "‹ Parent" and the page's `actions` as
 *   icons, the title in the page in the detail face, its subline under it, and
 *   the title moving into the bar once it has scrolled under it. A top-level
 *   page (no `backLabel`) keeps the list bar (`stickyMobileTitle`).
 *   A page with a parent passes both. `backLabel` without `crumbs` still renders
 *   the chip on desktop too — the legacy shape, which
 *   test/frontend/breadcrumb-navigation.spec.ts keeps out of the app.
 *
 * The phone's footer (`#mobile-actions`) — exactly one footer per page
 *   A flow page (a form reached from a parent, so it has a `backLabel`) puts
 *   its submit in `#mobile-actions`: on a phone it renders in MobileActionBar,
 *   fixed to the bottom, and the tab dock is hidden while it is there — the
 *   same bar a record page gets (TradeInMachineCreatePage is the model).
 *   Without a `backLabel` the slot is ignored: a top-level page's footer is
 *   the dock. An empty slot (every `v-if` false) renders no bar and leaves the
 *   dock. Desktop ignores the slot, so keep the page's own submit for it (e.g.
 *   in `actions`, or inline under `mobile:hidden`). The content clears the bar
 *   by itself; add no bottom padding. Not to be confused with DataTable's
 *   `#mobile-actions`, which is the round action in the list bar.
 *
 * In a RecordDrawer (a record page opened over its list on a computer)
 *   The title in the record pages' face (one step smaller), the subtitle, the
 *   actions as a row under them, then the content. No breadcrumbs (the list's
 *   stay in the topbar), no back chip (the drawer closes), no phone bars. The
 *   title names the drawer's dialog.
 */
const props = withDefaults(defineProps<{
    title: string
    subtitle?: string
    gap?: number | string
    /**
     * v-model:search. Passing it turns on the search at every width: the
     * compact search in the phone's header (the same control DataTable list
     * pages get), and above the phone a search row under the title — a
     * ListToolbar with the `#filters` slot on its left. A page whose only
     * purpose is search must never lose its field on a tablet (#186).
     */
    search?: string
    searchPlaceholder?: string
    searchLabel?: string
    /**
     * Set false on a page that renders its own desktop search box (a fuller
     * toolbar with counts or actions, a DataTable's search): the shell's
     * desktop row is then left out, so the two never appear together. The
     * phone's header search is unaffected.
     */
    desktopSearch?: boolean
    /** Focus the desktop search on arrival — a page whose first act is typing. */
    searchAutofocus?: boolean
    headingClass?: string
    /**
     * When false, the page header (title + actions) is hidden on mobile (≤760px)
     * — for list pages where DataTable renders its own sticky mobile header.
     */
    mobileHeader?: boolean
    /**
     * When true, the title sticks to the top on mobile (≤760px) as you scroll,
     * using the same sticky bar DataTable renders for list pages. The plain
     * header is hidden on mobile so the title isn't rendered twice; desktop is
     * unchanged. Use on top-level pages that have no DataTable of their own; a
     * page with a `backLabel` gets the nav bar instead, with or without it.
     */
    stickyMobileTitle?: boolean
    /**
     * Opt-in: also show `subtitle` in the sticky list bar on a phone
     * (`stickyMobileTitle`), as one truncated line under the title. Only for a
     * subtitle the reader acts on — the steps of a field task ("Skann en hylle,
     * legg til produkter…"), a count — never one that explains what the page
     * is (apps/web/CLAUDE.md §12). Uses the `subtitle` prop, not the slot.
     */
    mobileSubtitle?: boolean
    /**
     * The phone's back button: names the parent page and emits `back` on
     * activation — "‹ Parent" in the phone's nav bar (DetailNavBar), which also
     * takes the page's `actions` and search. On desktop a chip shows only when
     * no `crumbs` are passed. Wire @back to useBackNavigation's handler so back
     * is history-aware.
     */
    backLabel?: string
    /**
     * Topbar trail — the desktop's back navigation; the last crumb is the
     * current page. Passing it drops the desktop back chip. Desktop only.
     */
    crumbs?: DetailCrumb[]
    /** Accessible name of the trail; the app's "Breadcrumb" when omitted. */
    crumbsLabel?: string
    /**
     * Optional uppercase overline rendered above the title (e.g. a module or
     * section name). Uses the house eyebrow style. Not shown on a phone with a
     * sticky bar or a nav bar: the bar says where the page sits.
     */
    eyebrow?: string
}>(), {
    subtitle: undefined,
    gap: 6,
    // `undefined`, not "": an absent `search` is what tells the sticky header
    // there is no search to show. An empty string is a search with no query.
    search: undefined,
    searchPlaceholder: undefined,
    searchLabel: undefined,
    desktopSearch: true,
    searchAutofocus: false,
    headingClass: "text-2xl font-semibold",
    mobileHeader: true,
    stickyMobileTitle: false,
    mobileSubtitle: false,
    backLabel: undefined,
    crumbs: () => [],
    crumbsLabel: undefined,
    eyebrow: undefined
});

defineEmits<{
    (event: "back"): void
    (event: "update:search", value: string): void
}>();

const isMobile = useIsMobile();

// ── In a RecordDrawer ───────────────────────────────────────────────────────
const drawer = useRecordDrawer();
const titleId = useId();
useRecordDrawerTitle(drawer, () => ({ id: titleId, text: props.title, loading: false }), useTemplateRef<HTMLElement>("drawerTitle"));

/**
 * A phone page with a parent: the detail pages' nav bar and in-page title
 * instead of the list bar. Not when the page hands its phone header to a
 * DataTable (`mobileHeader: false`).
 */
const phoneNav = computed(() => !drawer && isMobile.value && !!props.backLabel && props.mobileHeader);
const titleInNav = useTitleUnderNav(useTemplateRef<HTMLElement>("navTitle"));

/**
 * The title block starts right under the nav bar (the h1's own 4px margin then
 * matches a record page), whatever `gap` the page puts between the shell's rows.
 */
const titleBlockStyle = computed(() => ({ marginTop: `calc(var(--spacing) * -${Number(props.gap) || 0})` }));

/** The search row above the phone (see `search`). */
const showDesktopSearch = computed(() => (!!drawer || !isMobile.value) && props.search !== undefined && props.desktopSearch);

const root = useTemplateRef<HTMLElement>("root");

/**
 * Puts the caret in the page's search, whichever width draws it — e.g. after
 * a "clear search" action. A collapsed phone search is opened first.
 */
async function focusSearch (): Promise<void> {
    await nextTick();
    const scope = root.value?.querySelectorAll<HTMLElement>("[data-page-search]") ?? [];
    for (const el of scope) {
        const input = el.querySelector<HTMLInputElement>("input");
        if (input) {
            input.focus();
            return;
        }
    }
    for (const el of scope) {
        const trigger = el.matches("button[aria-expanded=false]")
            ? el
            : el.querySelector<HTMLButtonElement>("button[aria-expanded=false]");
        if (trigger instanceof HTMLButtonElement) {
            trigger.click();
            return;
        }
    }
}

onMounted(() => {
    if (props.searchAutofocus && showDesktopSearch.value) void focusSearch();
});

defineExpose({ focusSearch });
</script>

<template>
  <!-- min-w-0: as a flex child of the app shell's <main>, the default
       min-width:auto would let a wide descendant (a nowrap label, a fixed-track
       grid) push the whole content column past the viewport and scroll the page
       sideways. Pinning it to 0 contains any such overflow to the offending
       element instead of the page.

       grid-cols-[minmax(0,1fr)]: min-w-0 fixes THIS box against its parent, but
       the implicit `auto` track still sizes to its items' min-content, and a
       grid item (a wrapper around a wide table) keeps min-width:auto. So a
       40-column table still inflated the track, overflowed this box and scrolled
       the page — the exact failure the line above prevents one level up. Pinning
       the track's minimum to 0 lets the item shrink, so the scroll stays in
       whatever `overflow-x-auto` wrapper the page put around the table. -->
  <div
    ref="root"
    :class="[`aadalen-page-stack grid min-w-0 grid-cols-[minmax(0,1fr)] gap-${gap}`, drawer ? 'px-6 pt-2 pb-10' : '']"
  >
    <!-- In a RecordDrawer: the record's title block, the actions under it. -->
    <div
      v-if="drawer"
      class="min-w-0"
      data-record-frame="drawer"
    >
      <slot name="eyebrow">
        <p
          v-if="eyebrow"
          class="mb-1 text-micro font-semibold uppercase tracking-[0.14em] text-text-3"
        >
          {{ eyebrow }}
        </p>
      </slot>
      <h1
        :id="titleId"
        ref="drawerTitle"
        :class="['text-balance text-text', DETAIL_DRAWER_TITLE_CLASS]"
      >
        <slot name="title">
          {{ title }}
        </slot>
      </h1>
      <slot name="subtitle">
        <p
          v-if="subtitle"
          class="mt-1.5 text-sm text-text-2"
        >
          {{ subtitle }}
        </p>
      </slot>
      <div
        v-if="$slots.actions"
        class="mt-4 flex flex-wrap gap-2"
        data-page-actions
      >
        <slot name="actions" />
      </div>
    </div>

    <!-- Phone, a page with a parent: the record pages' header. The nav bar has
         to be a direct child of this grid to stay sticky down the whole page. -->
    <template v-else-if="phoneNav">
      <DetailNavBar
        :back-label="backLabel"
        :title="title"
        :title-shown="titleInNav"
        @back="$emit('back')"
      >
        <slot name="actions" />
        <CompactSearch
          v-if="search !== undefined"
          data-page-search
          :model-value="search"
          :placeholder="searchPlaceholder"
          :search-label="searchLabel ?? searchPlaceholder"
          @update:model-value="$emit('update:search', $event)"
        />
      </DetailNavBar>
      <div
        class="min-w-0"
        :style="titleBlockStyle"
      >
        <h1
          ref="navTitle"
          :class="['mt-1 text-balance text-text', DETAIL_TITLE_CLASS]"
        >
          {{ title }}
        </h1>
        <div
          v-if="subtitle || $slots.subtitle"
          :class="DETAIL_PHONE_SUBLINE_CLASS"
        >
          <slot name="subtitle">
            <span class="min-w-0 truncate">{{ subtitle }}</span>
          </slot>
        </div>
        <div
          v-if="$slots.filters"
          class="mt-3"
        >
          <slot name="filters" />
        </div>
      </div>
    </template>

    <!-- Sticky mobile title bar (opt-in) of a top-level page. Bleeds to the
         viewport edges to match the DataTable mobile header, which sits in the
         same padded page slot. -->
    <MobileListHeader
      v-else-if="stickyMobileTitle && isMobile"
      class="-mt-6 -mx-4"
      data-page-search
      :search="search"
      :search-label="searchLabel ?? searchPlaceholder"
      :search-placeholder="searchPlaceholder"
      :searchable="search !== undefined"
      :subtitle="mobileSubtitle ? subtitle : undefined"
      :title="title"
      @update:search="$emit('update:search', $event)"
    >
      <template
        v-if="$slots.actions"
        #actions
      >
        <slot name="actions" />
      </template>
      <!-- Filters ride in the sticky header, not the page body: a filtered list
           whose filter has scrolled away is indistinguishable from a short one.
           Same slot DataTable feeds, so both shells behave alike. -->
      <template
        v-if="$slots.filters"
        #chips
      >
        <slot name="filters" />
      </template>
    </MobileListHeader>

    <div
      v-if="!phoneNav && !drawer"
      :class="[
        mobileHeader ? '' : 'mobile:hidden',
        stickyMobileTitle ? 'mobile:hidden' : ''
      ]"
    >
      <!-- The legacy desktop back chip, for a page with a parent but no trail
           (the phone has the nav bar instead). It NAMES its destination ("Alle
           maskiner"), not a bare "Back" — on a page reached from several places,
           the label is the only thing that says where you land. -->
      <button
        v-if="backLabel && !isMobile && !crumbs.length"
        class="tap-press nav-chip mb-3"
        type="button"
        @click="$emit('back')"
      >
        <i
          aria-hidden="true"
          class="pi pi-chevron-left text-[10px] text-text-3"
        />
        <span>{{ backLabel }}</span>
      </button>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <!-- `eyebrow` / `subtitle` accept either the plain-string prop or a slot,
             as DetailPageLayout does: a page's eyebrow is often a status pill +
             identifier row rather than a single string, and hand-rolling the
             header to get that is exactly what the page-shell rule forbids. -->
        <div class="min-w-0 flex-1">
          <slot name="eyebrow">
            <p
              v-if="eyebrow"
              class="mb-1 text-micro font-semibold uppercase tracking-[0.14em] text-text-3"
            >
              {{ eyebrow }}
            </p>
          </slot>
          <!-- `#title` replaces the text, not the heading: a title that is also
               a control (the data explorer's table switcher) stays the page's
               h1. The phone bars keep the plain `title`. -->
          <h1 :class="['text-text', headingClass]">
            <slot name="title">
              {{ title }}
            </slot>
          </h1>
          <slot name="subtitle">
            <p
              v-if="subtitle"
              class="text-sm text-text-2"
            >
              {{ subtitle }}
            </p>
          </slot>
        </div>
        <div
          v-if="$slots.actions"
          class="flex flex-wrap gap-2"
          data-page-actions
        >
          <slot name="actions" />
        </div>
      </div>
    </div>
    <!-- Above the phone, the search and the filters (see `search`). -->
    <ListToolbar
      v-if="showDesktopSearch"
      data-page-search
      :search="search"
      :search-label="searchLabel ?? searchPlaceholder"
      :search-placeholder="searchPlaceholder"
      @update:search="$emit('update:search', $event)"
    >
      <template
        v-if="$slots.filters"
        #default
      >
        <slot name="filters" />
      </template>
    </ListToolbar>
    <slot />

    <!-- A flow page's footer on a phone (see the header comment). -->
    <MobileActionBar v-if="!drawer && isMobile && backLabel && hasSlotContent($slots['mobile-actions'])">
      <slot name="mobile-actions" />
    </MobileActionBar>

    <!-- Teleports to the topbar; inside the root so `class` still falls through. -->
    <TopbarCrumbs
      v-if="!drawer"
      :crumbs="crumbs"
      :crumbs-label="crumbsLabel"
    />
  </div>
</template>
