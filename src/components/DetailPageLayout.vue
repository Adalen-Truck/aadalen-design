<script setup lang="ts">
import { computed, useId, useTemplateRef } from "vue";
import Skeleton from "openvue/skeleton";
import { useIsMobile, useMediaQuery } from "../composables/useIsMobile";
import { useTitleUnderNav } from "../composables/useTitleUnderNav";
import DetailAsideScope from "./detail/DetailAsideScope.vue";
import DetailNavBar from "./detail/DetailNavBar.vue";
import { DETAIL_DRAWER_TITLE_CLASS, DETAIL_PHONE_SUBLINE_CLASS, DETAIL_TITLE_CLASS } from "./detail/detail-title";
import { useRecordDrawer, useRecordDrawerTitle } from "./record-frame";
import MobileActionBar from "./MobileActionBar.vue";
import { hasSlotContent } from "./slot-content";
import TopbarCrumbs from "./TopbarCrumbs.vue";
import type { DetailCrumb } from "../types/detail";

/**
 * The flat detail page shell — every record page in the portal (design handoffs
 * design_handoff_machine_details/ and design_handoff_flat_details/). Sections sit
 * on the page, divided by hairlines; nothing is boxed. The page paints
 * `--detail-surface` (theme.css): the canvas, like every other page.
 *
 * Desktop
 *   A main column that carries the title block, and a side column that runs the
 *   full height of the page beside it under a rule. The page's primary actions
 *   (`actions` slot) head the side column. Breadcrumbs (`crumbs`) go to the app
 *   topbar (TopbarCrumbs) and replace any in-page back link. Below 1080px the side column
 *   stacks under the main one, and the actions move up under the title — a
 *   tablet in the field must not have to scroll the whole record to act on it.
 *
 * Phone (≤ 760px)
 *   A nav bar with "‹ Parent" (`backLabel`, emits `back`), the title in the page,
 *   then the content. Once the title has scrolled under the nav bar, the bar
 *   shows it (and a hairline). By default the phone shows the main column then
 *   the side column; a page whose phone screen is composed differently passes
 *   `mobile`.
 *
 * The phone's footer (`#mobile-actions`) — exactly one footer, never none
 *   - The slot has content → its buttons in MobileActionBar, fixed to the
 *     bottom, and the tab dock hidden. Give EVERY state of the page an action
 *     (decision 1 of docs/design/ui-consistency-audit.md): the fallback is
 *     usually "Kontakt Ådalen", "Til markedsplassen" or "Bestill på nytt".
 *     Button rules are on MobileActionBar.
 *   - The slot is absent, or renders nothing (every `v-if` in it false) → no
 *     bar, and the dock stays. The safety net, so a state without an action
 *     can never leave the page with no footer at all.
 *   - `loading` and no actions yet → a placeholder bar with `loadingActions`
 *     skeleton buttons (one or two), so the footer holds its place instead of
 *     flicking dock → bar when the record arrives. A page that shows its
 *     actions while loading (disabled) needs nothing more.
 *   - A load error is the page's call: offer a way forward in the bar ("Prøv
 *     igjen"), or leave the slot empty and the dock returns.
 *   The claim on the dock is the bar's own (MobileActionBar → useDetailChrome),
 *   so it holds exactly while a bar is rendered. The content clears the bar by
 *   itself; add no bottom padding.
 *
 * In a RecordDrawer (a record opened over its list on a computer)
 *   One column: the title (one step smaller), the subtitle and the actions as
 *   a row under it, the main column, then the side column under a rule. No
 *   breadcrumbs (the list's stay in the topbar) and no back button (the
 *   drawer closes). The title names the drawer's dialog. The phone's slots are
 *   not used: the drawer is a computer's.
 *
 * It bleeds out of the app shell's content padding so the side column's rule and
 * the page background reach the edges, and pads its columns itself.
 */
const props = withDefaults(defineProps<{
    title: string
    /** A plain subline; for badge · number · context use the `subtitle` slot. */
    subtitle?: string
    /**
     * Classes for the h1. The default is the handoff's title (display face,
     * 26px/600, 24px on a phone); override it only for a record named by an
     * identifier (e.g. mono).
     */
    titleClass?: string
    /** The parent page's name, for the phone's back button; also turns it on. */
    backLabel?: string
    /** Topbar trail; the last crumb is the current page. Desktop only. */
    crumbs?: DetailCrumb[]
    /** Accessible name of the trail; the app's "Breadcrumb" when omitted. */
    crumbsLabel?: string
    /** Side column width in px: 360 by default; 340 for narrow pages, 380 for wide. */
    asideWidth?: number
    /**
     * Pad the side column. Off for a page whose side sections run edge to edge and
     * pad themselves (machine details).
     */
    asidePadded?: boolean
    /** A rule under the title block, for pages whose next block has none above it. */
    titleRule?: boolean
    /**
     * The record is still loading: the title, the current crumb and (when the
     * page has no actions yet) the side column's actions render as skeletons,
     * so the page never flashes a stand-in title ("Produkt") that then changes.
     * `title` is ignored meanwhile.
     */
    loading?: boolean
    /**
     * How many buttons the side column's actions will hold, so the loading
     * placeholder matches them and nothing shifts when they arrive; 0 for a page
     * whose actions live elsewhere. On a phone it also sizes the placeholder
     * action bar (one or two skeleton buttons; at least one, since every state
     * of a record page has a phone action).
     */
    loadingActions?: number
}>(), {
    subtitle: undefined,
    titleClass: DETAIL_TITLE_CLASS,
    backLabel: undefined,
    crumbs: () => [],
    crumbsLabel: undefined,
    asideWidth: 360,
    asidePadded: true,
    titleRule: false,
    loading: false,
    loadingActions: 1
});

defineEmits<{
    (event: "back"): void
}>();

const isMobile = useIsMobile();

// ── In a RecordDrawer ───────────────────────────────────────────────────────
const drawer = useRecordDrawer();
const titleId = useId();
const drawerTitleClass = computed(() => (props.titleClass === DETAIL_TITLE_CLASS ? DETAIL_DRAWER_TITLE_CLASS : props.titleClass));
useRecordDrawerTitle(drawer, () => ({ id: titleId, text: props.title, loading: props.loading }), useTemplateRef<HTMLElement>("drawerTitle"));

/** One column (narrower than 1080px, `max-detail:`): the actions leave the side column for the title block. */
const isStacked = useMediaQuery("(width < 1080px)");
/** Skeleton buttons in the phone's placeholder bar while the record loads. */
const loadingBarButtons = computed(() => Math.min(2, Math.max(1, props.loadingActions)));

// ── Phone: the nav bar takes the title once the h1 has scrolled under it ────
const titleInNav = useTitleUnderNav(useTemplateRef<HTMLElement>("mobileTitle"));
</script>

<template>
  <!-- ── In a RecordDrawer ───────────────────────────────────────────────── -->
  <div
    v-if="drawer"
    class="@container/detail flex min-w-0 flex-col"
    data-detail-page
    data-record-frame="drawer"
  >
    <div class="min-w-0 px-6 pt-2 pb-8">
      <header :class="titleRule ? 'border-b border-border pb-5' : 'pb-1.5'">
        <h1
          :id="titleId"
          ref="drawerTitle"
          :aria-busy="loading || undefined"
          :class="['text-balance text-text', drawerTitleClass]"
        >
          <Skeleton
            v-if="loading"
            class="max-w-[22rem]"
            height="1.2em"
          />
          <template v-else>
            {{ title }}
          </template>
        </h1>
        <div
          v-if="subtitle || $slots.subtitle"
          class="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm text-text-3"
        >
          <slot name="subtitle">
            <span>{{ subtitle }}</span>
          </slot>
        </div>
        <div
          v-if="$slots.actions"
          class="mt-4 flex flex-wrap gap-2 [&_.p-button]:justify-center"
          data-page-actions
        >
          <slot name="actions" />
        </div>
        <div
          v-else-if="loading && loadingActions > 0"
          aria-hidden="true"
          class="mt-4 flex gap-2"
        >
          <Skeleton
            v-for="n in loadingActions"
            :key="n"
            height="2.25rem"
            width="8rem"
          />
        </div>
      </header>
      <slot />
    </div>
    <aside
      v-if="$slots.aside"
      class="min-w-0 border-t border-border pb-10"
      :class="asidePadded ? 'px-6' : ''"
    >
      <DetailAsideScope>
        <slot name="aside" />
      </DetailAsideScope>
    </aside>
  </div>

  <!-- ── Phone ───────────────────────────────────────────────────────────── -->
  <div
    v-else-if="isMobile"
    class="grid min-w-0 grid-cols-[minmax(0,1fr)]"
    data-detail-page
  >
    <!-- Bleeds to the viewport edges over the shell's content padding. -->
    <DetailNavBar
      :back-label="backLabel"
      :title="loading ? '' : title"
      :title-shown="titleInNav"
      @back="$emit('back')"
    >
      <slot name="mobile-nav" />
    </DetailNavBar>

    <div class="pb-6">
      <slot name="mobile-hero" />
      <h1
        ref="mobileTitle"
        :aria-busy="loading || undefined"
        :class="['mt-1 text-balance text-text', titleClass]"
      >
        <Skeleton
          v-if="loading"
          class="max-w-[70%]"
          height="1.2em"
        />
        <template v-else>
          {{ title }}
        </template>
      </h1>
      <!-- Badge · reference · context on one baseline (the badge is
           baseline-aligned inside for the same reason); one line on a phone. -->
      <div :class="DETAIL_PHONE_SUBLINE_CLASS">
        <slot name="subtitle">
          <span v-if="subtitle">{{ subtitle }}</span>
        </slot>
      </div>
      <slot name="mobile">
        <slot />
        <slot name="aside" />
      </slot>
    </div>

    <!-- The footer rule (see the header comment): the page's actions in the
         action bar, which hides the dock while it is mounted; while the record
         loads, a placeholder bar; otherwise no bar, and the dock stays.
         hasSlotContent in the template, not a computed: slots are not
         reactive, and a page whose actions wait on its data would never get
         its bar. -->
    <MobileActionBar v-if="hasSlotContent($slots['mobile-actions'])">
      <slot name="mobile-actions" />
    </MobileActionBar>
    <MobileActionBar
      v-else-if="loading"
      aria-hidden="true"
    >
      <Skeleton
        v-for="n in loadingBarButtons"
        :key="n"
        border-radius="var(--radius-control)"
        height="3rem"
      />
    </MobileActionBar>
  </div>

  <!-- ── Desktop ─────────────────────────────────────────────────────────── -->
  <!-- The negative margins undo AppShellLayout's <main> padding (px-4 py-6
       md:px-6 lg:px-8), and flex-1 fills its height, so the side column's rule
       runs from the topbar to the bottom of the page.

       The page stops growing at 1680px and stays left, by the menu. Full HD
       (1620px beside the 284px menu) still gets the whole width; on a wider
       screen an uncapped main column ran to 1900px and more, and the side
       column ended up a screen away from the title it describes. Capped, the
       side column closes with a rule of its own. -->
  <div
    v-else
    class="@container/detail -mx-4 -my-6 flex flex-1 bg-(--detail-surface) md:-mx-6 lg:-mx-8"
    data-detail-page
  >
    <div
      class="grid w-full max-w-[1680px] grid-cols-[minmax(0,1fr)_var(--detail-aside)] max-detail:grid-cols-1"
      data-detail-grid
      :style="{ '--detail-aside': `${asideWidth}px` }"
    >
      <div class="min-w-0 pt-[26px] pr-9 pb-16 pl-10 max-detail:px-10 max-detail:pt-6 max-detail:pb-8">
        <header :class="titleRule ? 'border-b border-border pb-6' : 'pb-1.5'">
          <h1
            :aria-busy="loading || undefined"
            :class="['text-balance text-text', titleClass]"
          >
            <Skeleton
              v-if="loading"
              class="max-w-[22rem]"
              height="1.2em"
            />
            <template v-else>
              {{ title }}
            </template>
          </h1>
          <div
            v-if="subtitle || $slots.subtitle"
            class="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm text-text-3"
          >
            <slot name="subtitle">
              <span>{{ subtitle }}</span>
            </slot>
          </div>
          <!-- One column: the actions sit under the title, as a row. -->
          <div
            v-if="isStacked && $slots.actions"
            class="mt-4 flex flex-wrap gap-2 [&_.p-button]:justify-center"
            data-page-actions
          >
            <slot name="actions" />
          </div>
        </header>
        <slot />
      </div>

      <aside
        class="min-w-0 border-l border-border pb-12 @min-[1681px]/detail:border-r max-detail:border-l-0 max-detail:border-t"
        :class="asidePadded ? 'px-7 max-detail:px-10' : 'max-detail:px-4'"
      >
        <!-- Primary actions head the side column: at most one primary, the rest
             ghost, all full width. The side column draws no horizontal rules —
             what follows sets itself apart with space (a DetailSection carries its
             own top space there, see DetailAsideScope).
             The ghost (text) buttons read as a list under the solid ones: left
             aligned, icon then label, tighter together, and set off from the
             solid ones by space. Centred one under another they floated, each
             a different width, and «Mer ⋯» hung at the bottom on its own. -->
        <div
          v-if="!isStacked && $slots.actions"
          class="flex flex-col gap-2 pt-6 [&_.p-button]:w-full [&_.p-button:not(.p-button-text)]:justify-center [&_.p-button-text]:justify-start [&_.p-button-text]:px-3 [&_.p-button-text]:font-normal [&_.p-button-text+.p-button-text]:-mt-1.5 [&_.p-button:not(.p-button-text)+.p-button-text]:mt-2"
          :class="asidePadded ? '' : 'px-6'"
          data-page-actions
        >
          <slot name="actions" />
        </div>
        <!-- Loading: hold the actions' place, so they don't pop in and push the
             column down. -->
        <div
          v-else-if="!isStacked && loading && loadingActions > 0"
          aria-hidden="true"
          class="flex flex-col gap-2 pt-6"
          :class="asidePadded ? '' : 'px-6'"
        >
          <Skeleton
            v-for="n in loadingActions"
            :key="n"
            height="2.25rem"
          />
        </div>
        <DetailAsideScope>
          <slot name="aside" />
        </DetailAsideScope>
      </aside>
    </div>
  </div>

  <!-- The trail, in the topbar (AppLayout's #topbar-crumbs); desktop only, and
       never from a drawer, whose list keeps its own. -->
  <TopbarCrumbs
    v-if="!drawer"
    :crumbs="crumbs"
    :crumbs-label="crumbsLabel"
    :loading="loading"
  />
</template>
