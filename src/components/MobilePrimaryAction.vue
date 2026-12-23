<script setup lang="ts">
import Button from "openvue/button";
import { onActivated, onBeforeUnmount, onDeactivated, onMounted, shallowRef } from "vue";
import { useIsMobile } from "../composables/useIsMobile";
import { useKeyboardOpen } from "../composables/useKeyboardOpen";
import { foldOnScroll, scrollRun, type ScrollRun } from "./primary-action";

/**
 * A list page's primary action on a phone, floating above the tab dock with
 * its label: «+ Legg til maskin», «+ Ny kontakt» (0.11.0). Within reach of the
 * thumb, and named, where the list bar had a bare round «+».
 *
 * Only for the page's "add one" action. A page whose actions only lead
 * elsewhere (Mine ordrer's «Gå til nettbutikk») has none, and puts them in
 * MoreActions. Not on a record page or a flow: their actions are in the action
 * bar (MobileActionBar), and a page has one footer.
 *
 * Phone only (≤ 760px); the desktop keeps the action in the page header. Place
 * it last in the page: it holds its own height at the end of the content, so
 * the last row can scroll clear of it.
 *
 * While the page scrolls down it folds to its «+», so it covers less of the
 * rows under it, and unfolds when the reader scrolls back up or reaches the
 * top. Hidden while the on-screen keyboard is open.
 */
withDefaults(defineProps<{
    label: string
    icon?: string
    loading?: boolean
    disabled?: boolean
}>(), {
    icon: "pi pi-plus",
    loading: false,
    disabled: false
});

defineEmits<{
    (event: "click", value: MouseEvent): void
}>();

const isMobile = useIsMobile();
const keyboardOpen = useKeyboardOpen();

// Folded after a run of scrolling down, opened after one up (primary-action.ts).
const folded = shallowRef(false);
let run: ScrollRun | undefined;
function onScroll (): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    run = scrollRun(run, window.scrollY, max > 0 ? max : undefined);
    folded.value = foldOnScroll(run.top, run.start, folded.value);
}

// Shown only while its page is (0.18.0). A list page kept alive by the app's
// <KeepAlive> is deactivated, not unmounted, when a detail page opens over it,
// and this button is teleported to <body>: it stayed on the job page, offering
// «Nytt oppdrag» there.
const active = shallowRef(true);
function listen (): void {
    run = undefined;
    folded.value = false;
    window.addEventListener("scroll", onScroll, { passive: true });
}
function stop (): void {
    window.removeEventListener("scroll", onScroll);
}
onMounted(listen);
onActivated(() => {
    active.value = true;
    stop();
    listen();
});
onDeactivated(() => {
    active.value = false;
    stop();
});
onBeforeUnmount(stop);
</script>

<template>
  <template v-if="isMobile">
    <!-- Its height plus the gap, at the end of the content. -->
    <div
      aria-hidden="true"
      class="h-16 shrink-0"
      data-primary-action-spacer
    />
    <Teleport to="body">
      <!-- Its width is never set: the padding is constant (16px either side
           of a 20px icon: a 52px circle folded) and the word sits in a grid
           column easing between 0fr and 1fr, so the button follows the word.
           A width switched to w-13 could not be eased, and the word's
           max-width eased toward a ceiling it never reached, then jumped. -->
      <Button
        v-if="active && !keyboardOpen"
        :aria-label="label"
        class="fixed right-4 bottom-[calc(var(--tab-bar-clearance)+8px)] z-40 h-13 min-w-13 gap-0 rounded-full px-4 text-base font-semibold shadow-float"
        data-mobile-primary-action
        :disabled="disabled"
        :loading="loading"
        @click="$emit('click', $event)"
      >
        <i
          aria-hidden="true"
          class="text-[1.05rem]"
          :class="icon"
        />
        <span
          class="grid transition-[grid-template-columns,opacity] duration-200 ease-out motion-reduce:transition-none"
          :class="folded ? 'grid-cols-[0fr] opacity-0' : 'grid-cols-[1fr] opacity-100'"
          data-primary-action-label
        ><span class="min-w-0 overflow-hidden"><span class="block whitespace-nowrap pl-2.5 pr-0.5">{{ label }}</span></span></span>
      </Button>
    </Teleport>
  </template>
</template>
