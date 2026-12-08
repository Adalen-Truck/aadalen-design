<script setup lang="ts">
import Button from "openvue/button";
import { computed, inject, nextTick, onBeforeUnmount, onMounted, provide, ref, shallowRef, useId, useTemplateRef, watch, type Ref } from "vue";
import type { RouteLocationRaw } from "vue-router";
import { useMediaQuery } from "../composables/useIsMobile";
import { useTitleUnderNav } from "../composables/useTitleUnderNav";
import { useUiLabels } from "../labels";
import { createRecordGuards, RECORD_DRAWER, RECORD_GUARDS, type RecordDrawerTitle } from "./record-frame";

/**
 * A record opened over its list, on a computer: a panel from the right with
 * the record's own page inside it (DetailPageLayout or PageLayout, which render
 * compactly here). On a phone a record is its own page; ListRecordView makes
 * that choice, and is how an app uses this with its router.
 *
 * A modal dialog. The panel covers most of the list, so the list behind it is
 * dimmed and out of reach: focus stays in the panel (Tab wraps), a screen
 * reader is told the rest is inert (`aria-modal`), and no keyboard focus can
 * land on a row hidden under the panel. Triage goes through «previous» and
 * «next», which step through the list in its order. Esc, the close button and
 * a click on the dimmed list close it.
 *
 * The bar: «‹ ›» and the place in the list, the record's title once its
 * heading has scrolled away, «Open as page», close. Focus moves to the panel
 * when it opens (a screen reader reads the record's title, which names the
 * dialog) and goes back on close: to `returnFocus()` when given (the record's
 * row), else to what had it before. A step to another record keeps focus on
 * the step button, scrolls back to the top and announces the new title.
 *
 * Unsaved changes: a record view registers `onBeforeRecordLeave`; the drawer
 * asks it before closing or stepping (under ListRecordView the router asks
 * instead, for every way out).
 *
 * Not inert behind: `aria-modal` and the focus trap only, as BottomSheet. An
 * inert page would also silence the app's toasts (live regions), which report
 * what the record's own actions did.
 */
const props = withDefaults(defineProps<{
    /** v-model:open. */
    open: boolean
    /**
     * The dialog's name and heading when the record view inside does not use
     * the kit's layouts (which name it by their own title).
     */
    title?: string
    /** Show «previous» and «next». */
    steps?: boolean
    hasPrevious?: boolean
    hasNext?: boolean
    /** The record's place in the list, from 1: «3 av 24». */
    position?: { index: number; total: number }
    /** The record's full page: shows «Open as page». */
    pageTo?: RouteLocationRaw
    /** Changes when another record is shown: the panel scrolls to the top and announces it. */
    recordKey?: string | number
    /** Where focus goes on close, when not where it was before (the row of the last record shown). */
    returnFocus?: () => HTMLElement | null | undefined
    /** The panel's width, capped to the window. */
    width?: string
}>(), {
    title: undefined,
    steps: true,
    hasPrevious: false,
    hasNext: false,
    position: undefined,
    pageTo: undefined,
    recordKey: undefined,
    returnFocus: undefined,
    width: "42rem"
});

const emit = defineEmits<{
    (event: "update:open", value: boolean): void
    (event: "previous"): void
    (event: "next"): void
    /** The exit is over and focus is back. */
    (event: "closed"): void
}>();

const labels = useUiLabels();

// ── The record's heading, from the layout inside ───────────────────────────
const registered = shallowRef<RecordDrawerTitle | null>(null);
/** The heading element, wrapped: a ref stored in a ref would be unwrapped. */
const registeredEl = shallowRef<{ el: Readonly<Ref<HTMLElement | null>> } | null>(null);
provide(RECORD_DRAWER, {
    setTitle: (title, el) => {
        registered.value = title;
        registeredEl.value = title && el ? { el } : null;
    }
});
const ownTitleId = useId();
const ownTitle = useTemplateRef<HTMLElement>("ownTitle");
const labelId = computed(() => registered.value?.id ?? (props.title ? ownTitleId : undefined));
const titleText = computed(() => (registered.value ? (registered.value.loading ? "" : registered.value.text) : props.title ?? ""));

// ── Unsaved changes ────────────────────────────────────────────────────────
// Under ListRecordView the router asks the guards; on its own the drawer does.
const routedGuards = inject(RECORD_GUARDS, null);
const guards = routedGuards?.routed ? routedGuards : createRecordGuards();
if (!routedGuards?.routed) provide(RECORD_GUARDS, guards);
let asking = false;
async function leave (go: () => void): Promise<void> {
    if (asking) return;
    if (!guards.routed) {
        asking = true;
        try {
            if (!(await guards.check())) return;
        } finally {
            asking = false;
        }
    }
    go();
}
const requestClose = () => leave(() => emit("update:open", false));
const stepping = ref(false);
function step (direction: "previous" | "next"): void {
    if (direction === "previous" ? !props.hasPrevious : !props.hasNext) return;
    void leave(() => {
        stepping.value = true;
        if (direction === "previous") emit("previous");
        else emit("next");
    });
}

// ── Opening and closing ────────────────────────────────────────────────────
const panel = useTemplateRef<HTMLElement>("panel");
const scroller = useTemplateRef<HTMLElement>("scroller");
const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
const exitMs = computed(() => (reducedMotion.value ? 160 : 280));
const mounted = ref(props.open);
const entered = ref(false);
let closeTimer: number | undefined;
let lastFocused: HTMLElement | null = null;

const panelStyle = computed(() => {
    const size = { width: `min(${props.width}, calc(100vw - 3rem))` };
    if (reducedMotion.value) {
        return { ...size, opacity: entered.value ? 1 : 0, transition: "opacity 160ms ease" };
    }
    return {
        ...size,
        transform: entered.value ? "translateX(0)" : "translateX(101%)",
        transition: `transform ${entered.value ? 360 : 280}ms var(--ease-drawer)`
    };
});

// The page behind stays where it is: no scrolling under the dimmed list, and
// no shift when its scrollbar goes (the gutter is kept while it had one).
let lockedScroll = false;
function lockScroll (): void {
    if (typeof document === "undefined" || lockedScroll) return;
    const root = document.documentElement;
    if (root.style.overflow === "hidden") return;
    lockedScroll = true;
    if (root.scrollHeight > root.clientHeight) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
}
function unlockScroll (): void {
    if (!lockedScroll) return;
    lockedScroll = false;
    document.documentElement.style.overflow = "";
    document.documentElement.style.scrollbarGutter = "";
}

async function onOpen (): Promise<void> {
    if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
        closeTimer = undefined;
        if (mounted.value) {
            entered.value = true;
            return;
        }
    }
    const active = document.activeElement;
    lastFocused = active instanceof HTMLElement && active !== document.body ? active : null;
    mounted.value = true;
    lockScroll();
    await nextTick();
    requestAnimationFrame(() => {
        entered.value = true;
        panel.value?.focus({ preventScroll: true });
    });
}

function onClose (): void {
    entered.value = false;
    closeTimer = window.setTimeout(() => {
        closeTimer = undefined;
        mounted.value = false;
        unlockScroll();
        const target = props.returnFocus?.() ?? lastFocused;
        if (target?.isConnected) target.focus();
        lastFocused = null;
        emit("closed");
    }, exitMs.value);
}

watch(mounted, value => {
    if (typeof document === "undefined") return;
    if (value) document.addEventListener("keydown", onKeydown);
    else document.removeEventListener("keydown", onKeydown);
}, { immediate: true });

watch(() => props.open, value => {
    if (value) void onOpen();
    else onClose();
});
onMounted(() => {
    if (props.open) void onOpen();
});
onBeforeUnmount(() => {
    document.removeEventListener("keydown", onKeydown);
    if (closeTimer !== undefined) window.clearTimeout(closeTimer);
    unlockScroll();
});

// ── Another record ─────────────────────────────────────────────────────────
const announcement = ref("");
watch(() => props.recordKey, () => {
    if (scroller.value) scroller.value.scrollTop = 0;
});
// The new record's title, once it has loaded, for a screen reader: focus stayed
// on the step button, so nothing else says the record changed.
watch(titleText, text => {
    if (!stepping.value || !text) return;
    stepping.value = false;
    announcement.value = props.position ? `${text}, ${labels.value.recordPosition(props.position.index, props.position.total)}` : text;
});

// ── Keyboard ───────────────────────────────────────────────────────────────
const FOCUSABLE = "a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * On the document, not the panel: a control that disappears under the keyboard
 * («Rediger» once the form is open, «Avbryt» once it closes) leaves focus on
 * the body, and Esc and Tab must still work then. A key in another layer over
 * the drawer (a confirm dialog of the record's own) is that layer's.
 */
function onKeydown (event: KeyboardEvent): void {
    const target = event.target;
    const lost = target === document.body || target === document.documentElement;
    if (!lost && !(target instanceof Node && panel.value?.contains(target))) return;
    if (event.key === "Escape") {
        // A control inside that used Esc itself (a select's list, a menu) keeps it.
        if (event.defaultPrevented) return;
        event.preventDefault();
        event.stopPropagation();
        void requestClose();
        return;
    }
    if (event.key === "Tab") trapFocus(event);
}

function trapFocus (event: KeyboardEvent): void {
    const root = panel.value;
    if (!root) return;
    const focusables = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)]
        .filter(el => !el.closest("[aria-hidden='true'], [inert]"));
    const first = focusables[0];
    const last = focusables.at(-1);
    if (!first || !last) {
        event.preventDefault();
        root.focus();
        return;
    }
    const active = document.activeElement;
    if (active === document.body || active === document.documentElement) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && (active === first || active === root)) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
    }
}

// ── The bar takes the title once the heading has scrolled away ─────────────
const headingEl = computed(() => registeredEl.value?.el.value ?? ownTitle.value ?? null);
const titleShown = useTitleUnderNav(headingEl, { root: scroller });

const stepClass = "size-9! rounded-control! text-text-2!";
</script>

<template>
  <Teleport to="body">
    <div
      v-if="mounted"
      class="fixed inset-0 z-[80]"
      :class="entered ? 'pointer-events-auto' : 'pointer-events-none'"
      data-record-drawer
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-scrim transition-opacity duration-[280ms] ease-out motion-reduce:duration-150"
        :class="entered ? 'opacity-100' : 'opacity-0'"
        data-record-drawer-scrim
        @click="requestClose"
      />

      <div
        ref="panel"
        :aria-label="labelId ? undefined : labels.loading"
        :aria-labelledby="labelId"
        aria-modal="true"
        class="absolute inset-y-0 right-0 flex flex-col bg-(--detail-surface) shadow-drawer outline-none"
        role="dialog"
        :style="panelStyle"
        tabindex="-1"
      >
        <div
          class="flex min-h-14 shrink-0 items-center gap-1 border-b bg-(--detail-surface) px-3 transition-[border-color] duration-200 motion-reduce:transition-none"
          :class="titleShown ? 'border-border' : 'border-transparent'"
          data-record-drawer-bar
        >
          <template v-if="steps">
            <!-- aria-disabled rather than disabled: a button that disables under
                 the keyboard (the last «next») would drop focus to the page. -->
            <Button
              :aria-disabled="!hasPrevious"
              :aria-label="labels.previousRecord"
              :class="[stepClass, hasPrevious ? '' : 'opacity-40']"
              data-record-drawer-previous
              icon="pi pi-chevron-up"
              severity="secondary"
              :title="labels.previousRecord"
              variant="text"
              @click="step('previous')"
            />
            <Button
              :aria-disabled="!hasNext"
              :aria-label="labels.nextRecord"
              :class="[stepClass, hasNext ? '' : 'opacity-40']"
              data-record-drawer-next
              icon="pi pi-chevron-down"
              severity="secondary"
              :title="labels.nextRecord"
              variant="text"
              @click="step('next')"
            />
            <span
              v-if="position"
              class="shrink-0 px-1.5 text-meta tabular-nums text-text-3"
              data-record-drawer-position
            >{{ labels.recordPosition(position.index, position.total) }}</span>
          </template>
          <!-- A visual echo of the heading, which stays the dialog's name. -->
          <span
            aria-hidden="true"
            class="min-w-0 flex-1 truncate px-2 font-display text-lead font-semibold text-text transition-opacity duration-200 motion-reduce:transition-none"
            :class="titleShown ? 'opacity-100' : 'opacity-0'"
            data-record-drawer-echo
          >{{ titleText }}</span>
          <Button
            v-if="pageTo"
            as="router-link"
            class="shrink-0"
            data-record-drawer-page
            icon="pi pi-window-maximize"
            :label="labels.openAsPage"
            severity="secondary"
            size="small"
            :to="pageTo"
            variant="text"
          />
          <Button
            :aria-label="labels.close"
            :class="stepClass"
            data-record-drawer-close
            icon="pi pi-times"
            severity="secondary"
            :title="labels.close"
            variant="text"
            @click="requestClose"
          />
        </div>

        <div
          ref="scroller"
          class="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          data-record-drawer-body
        >
          <h1
            v-if="!registered && title"
            :id="ownTitleId"
            ref="ownTitle"
            class="px-6 pt-5 font-display text-h2 font-semibold text-balance text-text"
          >
            {{ title }}
          </h1>
          <slot />
        </div>

        <p
          aria-live="polite"
          class="sr-only"
          data-record-drawer-announce
        >
          {{ announcement }}
        </p>
      </div>
    </div>
  </Teleport>
</template>
