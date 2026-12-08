<script setup lang="ts">
import Button from "openvue/button";
import { onBeforeUnmount, onMounted, shallowRef } from "vue";
import { useIsMobile } from "../composables/useIsMobile";
import { useKeyboardOpen } from "../composables/useKeyboardOpen";
import { foldOnScroll } from "./primary-action";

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

// Folded while scrolling down (primary-action.ts).
const folded = shallowRef(false);
let lastY = 0;
function onScroll (): void {
    const y = window.scrollY;
    folded.value = foldOnScroll(y, lastY, folded.value);
    lastY = y;
}
onMounted(() => {
    lastY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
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
      <Button
        v-if="!keyboardOpen"
        :aria-label="label"
        class="fixed right-4 bottom-[calc(var(--tab-bar-clearance)+8px)] z-40 h-13! gap-2.5! rounded-full! px-5! text-base! font-semibold shadow-[0_6px_16px_rgb(10_30_40/0.28)] transition-[padding,gap] duration-200 ease-out motion-reduce:transition-none"
        :class="folded ? 'w-13! px-0! gap-0!' : ''"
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
          class="overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-200 ease-out motion-reduce:transition-none"
          :class="folded ? 'max-w-0 opacity-0' : 'max-w-64 opacity-100'"
        >{{ label }}</span>
      </Button>
    </Teleport>
  </template>
</template>
