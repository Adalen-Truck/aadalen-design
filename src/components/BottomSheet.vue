<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useSlots, watch } from "vue";
import { useMediaQuery } from "../composables/useIsMobile";
import { useUiLabels } from "../labels";

const props = withDefaults(defineProps<{
    /** v-model open state. */
    modelValue: boolean
    title?: string
    /** Panel max height (CSS value). Defaults to 76% of viewport. */
    maxHeight?: string
    /** When false, scrim-tap / Esc / swipe-down do not close the sheet. */
    dismissible?: boolean
    /** CSS selector for the element to focus on open (defaults to the panel). */
    initialFocus?: string
    /**
     * Extra classes for the grab-handle container — e.g. a background so the
     * strip matches a colored sheet header (include the top radius when
     * setting a background: `rounded-t-sheet bg-accent`).
     */
    handleClass?: string
    /** Classes for the grab-handle bar itself (defaults to the neutral bar). */
    handleBarClass?: string
}>(), {
    title: undefined,
    maxHeight: "76%",
    dismissible: true,
    initialFocus: undefined,
    handleClass: undefined,
    handleBarClass: "bg-border"
});

const emit = defineEmits<{
    (event: "update:modelValue", value: boolean): void
    (event: "open"): void
    (event: "close"): void
    (event: "dismiss"): void
}>();

const panel = ref<HTMLElement | null>(null);
const slots = useSlots();
/** The dialog is named by its title, whether the prop or the #title slot drew it. */
const titleId = useId();
const titled = computed(() => Boolean(props.title || slots.title));

// With reduced motion the sheet fades in place instead of sliding up.
const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
/** How long the exit takes, so the sheet unmounts once it is out of sight. */
const exitMs = computed(() => (reducedMotion.value ? 160 : 360));
// `mounted` keeps the teleported DOM in the tree for the exit transition; the
// `entered` flag drives the slide/fade so it animates on the frame after mount.
const mounted = ref(props.modelValue);
const entered = ref(false);

// Drag-to-dismiss state.
const dragOffset = ref(0);
let dragStartY = 0;
let dragging = false;

let lastFocused: HTMLElement | null = null;
let scrollLockY = 0;

// `dragging` is a plain let; `draggingRef` is its reactive mirror for templates.
const draggingRef = ref(false);

const panelStyle = computed(() => {
    const following = `translateY(${dragOffset.value}px)`;
    if (reducedMotion.value) {
        return {
            maxHeight: props.maxHeight,
            transform: following,
            opacity: entered.value ? 1 : 0,
            transition: draggingRef.value ? "none" : "opacity 160ms ease, transform 160ms ease"
        };
    }
    return {
        maxHeight: props.maxHeight,
        transform: entered.value ? following : "translateY(101%)",
        transition: draggingRef.value
            ? "none"
            : settling.value
                ? "transform 240ms var(--ease-out)"
                : "transform 360ms var(--ease-drawer)"
    };
});

/** The pending unmount after a close: a sheet reopened before it fires keeps its DOM. */
let closeTimer: number | undefined;

// Whether this sheet took the page's scroll lock. A sheet opened over another
// (a picker from a form sheet) finds the page already locked: locking again
// would read scrollY as 0 and jump the page behind to its top, and unlocking on
// close would free it while the sheet underneath is still open.
let ownsScrollLock = false;

function lockBodyScroll () {
    if (typeof window === "undefined") return;
    if (document.body.style.position === "fixed") return;
    ownsScrollLock = true;
    scrollLockY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollLockY}px`;
    document.body.style.width = "100%";
}

function unlockBodyScroll () {
    if (typeof window === "undefined" || !ownsScrollLock) return;
    ownsScrollLock = false;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollLockY);
}

function focusInitial () {
    const target = props.initialFocus
        ? panel.value?.querySelector<HTMLElement>(props.initialFocus)
        : panel.value;
    target?.focus();
}

async function onOpen () {
    // Reopened within the exit: cancel the unmount the close scheduled, or it
    // would tear the open sheet down, unlock the page and emit `close`.
    if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
        closeTimer = undefined;
        if (mounted.value) {
            entered.value = true;
            emit("open");
            return;
        }
    }
    settling.value = false;
    lastFocused = (document.activeElement as HTMLElement) ?? null;
    mounted.value = true;
    lockBodyScroll();
    await nextTick();
    // Next frame so the initial translateY(101%) is painted before transitioning.
    requestAnimationFrame(() => {
        entered.value = true;
        focusInitial();
    });
    emit("open");
}

function onClose () {
    entered.value = false;
    // Wait out the exit transition before unmounting + restoring focus.
    closeTimer = window.setTimeout(() => {
        closeTimer = undefined;
        mounted.value = false;
        dragOffset.value = 0;
        unlockBodyScroll();
        lastFocused?.focus?.();
        emit("close");
    }, exitMs.value);
}

watch(() => props.modelValue, value => {
    if (value) onOpen();
    else onClose();
});

function requestClose () {
    if (!props.dismissible) return;
    emit("dismiss");
    emit("update:modelValue", false);
}

function onScrimClick () {
    requestClose();
}

function onKeydown (event: KeyboardEvent) {
    if (event.key === "Escape") {
        event.stopPropagation();
        requestClose();
        return;
    }
    if (event.key === "Tab") {
        trapFocus(event);
    }
}

function trapFocus (event: KeyboardEvent) {
    const root = panel.value;
    if (!root) return;
    const focusables = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) {
        event.preventDefault();
        root.focus();
        return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    const active = document.activeElement as HTMLElement;
    if (event.shiftKey && (active === first || active === root)) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
    }
}

// ── Swipe-down to dismiss ──
// Dismiss on a flick OR on distance: a fast short flick means "go away" as
// clearly as a long slow drag does. Velocity is read over the last 100ms of
// the gesture, so a drag that paused before release does not count as a flick.
const FLICK_VELOCITY_PX_PER_MS = 0.11;
const VELOCITY_WINDOW_MS = 100;
const DISMISS_FRACTION = 0.25;

type Sample = { y: number; t: number };
let samples: Sample[] = [];

// After release the sheet either settles home (fast, ease-out) or leaves on
// the opening curve; while dragging it follows the finger with no transition.
const settling = ref(false);

function onHandlePointerDown (event: PointerEvent) {
    if (!props.dismissible) return;
    dragging = true;
    draggingRef.value = true;
    settling.value = false;
    dragStartY = event.clientY;
    samples = [{ y: event.clientY, t: event.timeStamp }];
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
}

function onHandlePointerMove (event: PointerEvent) {
    if (!dragging) return;
    const delta = event.clientY - dragStartY;
    dragOffset.value = Math.max(0, delta);
    samples.push({ y: event.clientY, t: event.timeStamp });
    const cutoff = event.timeStamp - VELOCITY_WINDOW_MS;
    while (samples.length > 2 && (samples[0]?.t ?? cutoff) < cutoff) samples.shift();
}

function releaseVelocity (): number {
    const first = samples[0];
    const last = samples[samples.length - 1];
    if (!first || !last || last.t === first.t) return 0;
    return (last.y - first.y) / (last.t - first.t);
}

function onHandlePointerUp () {
    if (!dragging) return;
    dragging = false;
    draggingRef.value = false;
    const threshold = (panel.value?.offsetHeight ?? 400) * DISMISS_FRACTION;
    const flicked = releaseVelocity() > FLICK_VELOCITY_PX_PER_MS;
    if (flicked || dragOffset.value > threshold) {
        requestClose();
    } else {
        settling.value = true;
        dragOffset.value = 0;
    }
    samples = [];
}

onBeforeUnmount(() => {
    if (closeTimer !== undefined) window.clearTimeout(closeTimer);
    if (mounted.value) unlockBodyScroll();
});

const uiLabels = useUiLabels();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="mounted"
      class="fixed inset-0 z-[80]"
      :class="entered ? 'pointer-events-auto' : 'pointer-events-none'"
      @keydown="onKeydown"
    >
      <!-- Scrim -->
      <div
        class="absolute inset-0 bg-scrim transition-opacity duration-[280ms] ease-out motion-reduce:duration-150"
        :class="entered ? 'opacity-100' : 'opacity-0'"
        @click="onScrimClick"
      />

      <!-- Panel -->
      <div
        ref="panel"
        :aria-labelledby="titled ? titleId : undefined"
        aria-modal="true"
        class="absolute inset-x-0 bottom-0 flex flex-col rounded-t-sheet bg-paper shadow-sheet outline-none"
        role="dialog"
        :style="panelStyle"
        tabindex="-1"
      >
        <!-- Grab handle -->
        <div
          class="flex shrink-0 cursor-grab touch-none justify-center pt-[11px] pb-1 active:cursor-grabbing"
          :class="handleClass"
          @pointercancel="onHandlePointerUp"
          @pointerdown="onHandlePointerDown"
          @pointermove="onHandlePointerMove"
          @pointerup="onHandlePointerUp"
        >
          <span
            class="h-[5px] w-10 rounded-full"
            :class="handleBarClass"
          />
        </div>

        <!-- Title row -->
        <div
          v-if="title || $slots.title"
          class="flex shrink-0 items-center justify-between gap-3 px-4 pb-2"
        >
          <div
            :id="titleId"
            class="min-w-0"
          >
            <slot name="title">
              <h2 class="font-display text-h3 text-text">
                {{ title }}
              </h2>
            </slot>
          </div>
          <!-- Deliberately bare: dismissing is not the reason anyone opened the
               sheet, and the grab handle and scrim already close it. No fill,
               no border — the glyph darkens on hover and `tap-target` gives it
               a full-size hit area regardless. -->
          <button
            :aria-label="uiLabels.close"
            class="tap-press tap-target relative flex size-[30px] shrink-0 items-center justify-center rounded-full text-text-3 transition-colors hover:text-text"
            type="button"
            @click="requestClose"
          >
            <i
              aria-hidden="true"
              class="pi pi-times text-sm"
            />
          </button>
        </div>

        <!-- Body -->
        <div
          class="hide-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4"
          :style="{ paddingBottom: 'calc(34px + env(safe-area-inset-bottom))' }"
        >
          <slot />
        </div>

        <!-- Sticky footer (e.g. confirm button) -->
        <div
          v-if="$slots.footer"
          class="shrink-0 px-4 pt-2"
          :style="{ paddingBottom: 'calc(16px + env(safe-area-inset-bottom))' }"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
