<script setup lang="ts">
import { computed } from "vue";
import { useDetailChrome } from "../composables/useDetailChrome";
import { useKeyboardOpen } from "../composables/useKeyboardOpen";

withDefaults(defineProps<{
    /** Shows the bar (slides up from the bottom edge). */
    visible: boolean
    /** Max-width class for the inner row; match the page's content width. */
    maxWidthClass?: string
}>(), {
    maxWidthClass: "max-w-6xl"
});

// Hidden while typing so the bar doesn't float above the on-screen keyboard.
const keyboardOpen = useKeyboardOpen();

// On a phone the bar parks above whichever footer the page has: the floating
// tab dock (--tab-bar-clearance) on most pages, or the page's own action bar
// (--action-bar-clearance) while one holds the footer (useDetailChrome).
const { isDetailPage: actionBarHoldsFooter } = useDetailChrome();
const footerClearance = computed(() =>
    actionBarHoldsFooter.value ? "var(--action-bar-clearance)" : "var(--tab-bar-clearance)");
</script>

<!-- Fixed bottom action bar for select-then-act flows (batch charge, reception
     confirm, multi-machine bid, take-out cart). On mobile it parks ABOVE the
     page's footer — the floating BottomTabBar, or a MobileActionBar — so both
     stay visible; on desktop (no footer) it sits flush at the bottom with
     safe-area padding. Content: #info on the left (count / progress / clear),
     default slot on the right (primary action).

     The page gives its scrolling content `pb-24 mobile:pb-32` while the bar is
     visible, so the last list items scroll clear of it (the app shell already
     pads for the dock; a MobileActionBar reserves its own height). -->
<template>
  <Transition
    enter-active-class="transition-transform duration-200 ease-out motion-reduce:transition-opacity"
    enter-from-class="translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0"
    leave-active-class="transition-transform duration-150 ease-out motion-reduce:transition-opacity"
    leave-to-class="translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0"
  >
    <!-- left offset by --app-rail (AppShellLayout) so it clears the desktop
         sidebar instead of overlaying it; 0 on mobile. The shared bottom-chrome
         surface (bottom-bar-surface: frosted paper, top border, upward shadow)
         lifts it off the page content.

         On mobile the bar runs to the bottom edge and PADS itself clear of the
         footer, rather than floating above it. Floating left a strip of page
         content visible between the two bars, so a card's own controls showed
         through the gap and the whole corner read as three competing layers.
         One surface from the bar down. z-30, under the footer (z-40), so the
         dock or action bar always paints over the padded strip. -->
    <div
      v-if="visible && !keyboardOpen"
      class="bottom-bar-surface fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] mobile:pb-(--footer-clearance) lg:left-[var(--app-rail,0px)]"
      data-selection-bar
      :style="{ '--footer-clearance': footerClearance }"
    >
      <!-- Content dissolves into the bar instead of being cut off by its edge.
           Deliberately a fade and not a scrim: the list above stays usable
           while the bar is up, and dimming it would say otherwise. -->
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 bottom-full h-6 bg-gradient-to-t from-canvas to-transparent"
      />
      <!-- Stacks on the narrowest screens so the info row and the actions never overflow -->
      <div
        class="mx-auto flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
        :class="maxWidthClass"
      >
        <!-- Live region: the selected count changes without focus moving, so a
             screen reader would otherwise never hear "3 selected". -->
        <div
          aria-live="polite"
          class="flex min-w-0 items-center gap-3"
        >
          <slot name="info" />
        </div>
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <slot />
        </div>
      </div>
    </div>
  </Transition>
</template>
