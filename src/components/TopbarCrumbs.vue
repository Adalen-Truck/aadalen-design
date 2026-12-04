<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import Skeleton from "primevue/skeleton";
import { useIsMobile } from "../composables/useIsMobile";
import { useUiLabels } from "../labels";
import type { DetailCrumb } from "../types/detail";

/**
 * A page's breadcrumb trail, in the app topbar — the desktop's way up and out of
 * a page. It teleports into AppLayout's `#topbar-crumbs`; the page's own header
 * shows no back link on desktop.
 *
 * DetailPageLayout and PageLayout render it from their `crumbs` prop. A page that
 * renders its own header (no shell) uses it directly and keeps a back button for
 * the phone only.
 *
 * The last crumb is the current page: in text colour, truncating, never a link.
 * Every other crumb links to its page, and one without a `to` is plain text.
 * Below 1100px the trail folds to one link, "‹ Parent", to the nearest ancestor
 * that has a page. On a phone (≤ 760px) nothing renders: the topbar is hidden
 * there, and the phone navigates back with its own "‹ Parent" button.
 */
const props = withDefaults(defineProps<{
    /** Parents first; the last crumb is the current page. */
    crumbs: DetailCrumb[]
    /** Accessible name of the trail; the app's "Breadcrumb" when omitted. */
    crumbsLabel?: string
    /** The current page is still loading: its crumb renders as a skeleton. */
    loading?: boolean
}>(), {
    crumbsLabel: undefined,
    loading: false
});

const isMobile = useIsMobile();
const uiLabels = useUiLabels();

const crumbTrail = computed(() => props.crumbs.slice(0, -1));
const currentCrumb = computed(() => props.crumbs.at(-1));
/** The folded trail's one link: the nearest ancestor that has a page. */
const parentCrumb = computed(() => [...crumbTrail.value].reverse().find(crumb => crumb.to));
/** Below 1100px the trail folds to "‹ Parent" — only when there is a parent to link. */
const foldClass = computed(() => parentCrumb.value?.to ? "max-[1100px]:hidden" : "");
</script>

<template>
  <Teleport
    v-if="!isMobile && crumbs.length"
    defer
    to="#topbar-crumbs"
  >
    <nav
      :aria-label="crumbsLabel ?? uiLabels.breadcrumb"
      class="flex min-w-0"
    >
      <!-- Each separator sits inside its crumb's <li>, so folding hides the
           whole item: PrimeIcons' own `display` beats a `hidden` put on an icon. -->
      <ol class="flex min-w-0 items-center gap-2 whitespace-nowrap text-[13.5px] text-text-3">
        <li
          v-if="parentCrumb?.to"
          class="hidden max-[1100px]:flex"
        >
          <RouterLink
            class="hover:text-text"
            :to="parentCrumb.to"
          >
            ‹ {{ parentCrumb.label }}
          </RouterLink>
        </li>
        <li
          v-for="(crumb, i) in crumbTrail"
          :key="i"
          class="flex items-center gap-2"
          :class="foldClass"
        >
          <i
            v-if="i > 0"
            aria-hidden="true"
            class="pi pi-chevron-right text-[12px] opacity-50"
          />
          <RouterLink
            v-if="crumb.to"
            class="hover:text-text"
            :to="crumb.to"
          >
            {{ crumb.label }}
          </RouterLink>
          <span v-else>{{ crumb.label }}</span>
        </li>
        <li
          v-if="currentCrumb"
          class="flex min-w-0 items-center gap-2"
          :class="foldClass"
        >
          <i
            v-if="crumbTrail.length"
            aria-hidden="true"
            class="pi pi-chevron-right text-[12px] opacity-50"
          />
          <Skeleton
            v-if="loading"
            height="0.9rem"
            width="7rem"
          />
          <span
            v-else
            aria-current="page"
            class="min-w-0 truncate font-medium text-text"
          >{{ currentCrumb.label }}</span>
        </li>
      </ol>
    </nav>
  </Teleport>
</template>
