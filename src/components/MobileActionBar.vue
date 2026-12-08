<script setup lang="ts">
import { useDetailChrome } from "../composables/useDetailChrome";
import { useIsMobile } from "../composables/useIsMobile";
import { useKeyboardOpen } from "../composables/useKeyboardOpen";

/**
 * The phone's action bar: a page's own actions, fixed to the bottom of the
 * screen, in place of the tab dock. The footer rule (apps/web/CLAUDE.md §12):
 * on a phone every page has exactly one footer — this bar on a page with a
 * parent (a record, or a flow reached from one), the dock everywhere else.
 *
 * You rarely mount it yourself: fill `#mobile-actions` on DetailPageLayout, or
 * on PageLayout for a flow page with a `back-label`, and the layout renders it
 * exactly while that slot has content. Use it directly only in a page shell of
 * your own.
 *
 * What it does
 *   - Phone only (≤ 760px). On a wider screen it renders nothing and holds
 *     nothing: the desktop keeps its actions in the page.
 *   - While mounted on a phone it claims the footer (useDetailChrome), so the
 *     app shell hides the dock; unmounted, the dock returns.
 *   - Reserves its own height in the page flow (`--action-bar-clearance`,
 *     theme.css), so the content above ends clear of it. Pages add no bottom
 *     padding for it.
 *   - Hides while the on-screen keyboard is open, so it never floats over it;
 *     the dock stays hidden meanwhile.
 *   - Floats like the tab dock (0.11.0): 12px in from the edges and above
 *     the safe area, rounded, on the shared bottom-chrome surface
 *     (`bottom-bar-surface`).
 *
 * Buttons (the default slot)
 *   One primary, last (on the right); the rest outlined/secondary before it.
 *   Two at most, plus icon-only ones. Every button is 48px tall and 15px. Each
 *   takes its label's width and the rest is shared 1 : 1.4 in the primary's
 *   favour; a label that still does not fit truncates, and an icon-only button
 *   stays a 48px square (give it an `aria-label`). A button placed directly in
 *   the bar is sized by flex alone; a button inside a wrapper component fills
 *   the wrapper, so a wrapper is sized like a button.
 *
 * @example
 *   <DetailPageLayout …>
 *     <template #mobile-actions>
 *       <Button icon="pi pi-comment" :aria-label="t('…contact')" severity="secondary" variant="outlined" />
 *       <Button :label="t('…accept')" @click="accept" />
 *     </template>
 *   </DetailPageLayout>
 */
defineOptions({ inheritAttrs: false });

defineSlots<{
    /** The bar's buttons: the primary last. */
    default(): unknown
}>();

const isMobile = useIsMobile();
const keyboardOpen = useKeyboardOpen();
useDetailChrome().claim(isMobile);
</script>

<template>
  <template v-if="isMobile">
    <!-- Holds the bar's height at the end of the page, so the last content
         scrolls clear of the fixed bar with no padding on the page. -->
    <div
      aria-hidden="true"
      class="h-(--action-bar-clearance) shrink-0"
      data-action-bar-spacer
    />
    <!-- `*:` sizing: a button placed directly in the bar is sized by flex
         alone — `width: 100%` there would make its basis the whole bar and
         split the bar evenly; a button inside a wrapper fills the wrapper. -->
    <div
      v-if="!keyboardOpen"
      v-bind="$attrs"
      class="bottom-bar-surface fixed left-[max(12px,env(safe-area-inset-left))] right-[max(12px,env(safe-area-inset-right))] bottom-[calc(env(safe-area-inset-bottom)+12px)] z-40 flex gap-2.5 rounded-card border p-2.5 *:min-w-0 *:flex-[1_1_auto] [&>*:last-child:not(:first-child)]:flex-[1.4_1_auto] [&>*:has(.p-button-icon-only)]:flex-none [&>.p-button-icon-only]:flex-none [&_.p-button]:h-12 [&_.p-button]:justify-center [&_.p-button]:text-[15px] [&_.p-button:not(.p-button-icon-only)]:px-3 [&>:not(.p-button)_.p-button]:w-full [&_.p-button.p-button-icon-only]:w-12 [&_.p-button-label]:min-w-0 [&_.p-button-label]:truncate"
      data-mobile-action-bar
    >
      <slot />
    </div>
  </template>
</template>
