<script setup lang="ts" generic="T extends RichSelectOption">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from "vue";

import OptionPickerSheet from "./OptionPickerSheet.vue";
import RichSelectMark from "./RichSelectMark.vue";
import { useIsMobile } from "../composables/useIsMobile";
import type { RichSelectOption } from "../types/rich-select";

/**
 * A dropdown of rich choices: each option has a leading mark (a logo, or
 * initials), a title and a muted second line, and the chosen one a tick. A
 * heading above the list (`#header`) and an action below it (`#footer`), such
 * as TryggJobb's company picker: «DINE BEDRIFTER», the companies, «Administrer
 * alle bedrifter».
 *
 * On a computer the trigger opens a listbox under it (the "listbox button"
 * pattern): the arrow keys move, Home and End jump, typing a title's first
 * letters finds it, Enter or Space chooses, Esc closes and gives focus back to
 * the trigger, and Tab goes on to the footer's action. A click outside closes.
 * On a phone the same content opens as an OptionPickerSheet, the kit's one
 * picker for a phone.
 *
 * No search field: up to about fifteen options the eye and typeahead are
 * quicker. A longer list is a different control (OpenVue's Select with its
 * filter, or an AutoComplete).
 *
 * An option is named by its title and described by its second line, so a
 * screen reader says «Ådalen Truck AS» and then the detail; with `#option`
 * it is named by what the slot draws.
 *
 * Attributes (`class`, `data-*`) go on the trigger.
 */
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<{
    /** v-model: the chosen option's `value`, or null for none. */
    modelValue: string | null
    options: T[]
    /** What is chosen («Bedrift»): names the trigger and the list, and titles the phone's sheet without a `#header`. */
    label: string
    /** The trigger's text while nothing is chosen. */
    placeholder?: string
    /** A spinner in place of the chevron while the choice is being applied. */
    loading?: boolean
    disabled?: boolean
    /** The trigger fills its container, as a field in a form does. */
    fluid?: boolean
}>(), {
    placeholder: undefined,
    loading: false,
    disabled: false,
    fluid: false
});

const emit = defineEmits<{
    (event: "update:modelValue", value: string): void
}>();

const slots = defineSlots<{
    /** The trigger's content in place of the chosen option's mark and title. */
    value?: (props: { option: T | null }) => unknown
    /** A heading above the list, drawn small and in capitals: «Dine bedrifter». */
    header?: () => unknown
    /** One option's content in place of the mark, title and second line; the tick stays the kit's. */
    option?: (props: { option: T; selected: boolean; active: boolean }) => unknown
    /** An action below the list, over a divider. Give a link or button `class="rich-select-action"`. A click on one closes the list. */
    footer?: (props: { close: () => void }) => unknown
}>();

const isMobile = useIsMobile();
const open = ref(false);
const sheetOpen = ref(false);
/** The option the keyboard is on (its index), or -1. */
const active = ref(-1);
/** The keyboard moved last (shows the ring on the active option); the pointer clears it. */
const keyboardActive = ref(false);

const trigger = ref<HTMLButtonElement | null>(null);
const panel = ref<HTMLElement | null>(null);
const listbox = ref<HTMLElement | null>(null);

const baseId = useId();
const labelId = `${baseId}-label`;
const valueId = `${baseId}-value`;
const listboxId = `${baseId}-listbox`;
const headerId = `${baseId}-header`;
const optionId = (index: number) => `${baseId}-option-${index}`;

const selectedIndex = computed(() => props.options.findIndex(option => option.value === props.modelValue));
const selected = computed<T | null>(() => props.options[selectedIndex.value] ?? null);
const activeId = computed(() => (active.value >= 0 ? optionId(active.value) : undefined));

const enabled = (index: number) => {
    const option = props.options[index];
    return Boolean(option && !option.disabled);
};

/** The nearest enabled option from `from` in `step`'s direction, `from` itself included; -1 when there is none. */
function nearestEnabled (from: number, step: 1 | -1): number {
    for (let index = from; index >= 0 && index < props.options.length; index += step) {
        if (enabled(index)) return index;
    }
    return -1;
}

const firstEnabled = () => nearestEnabled(0, 1);
const lastEnabled = () => nearestEnabled(props.options.length - 1, -1);

// ── Opening and closing ──

async function openList (start: "selected" | "first" | "last" = "selected", byKeyboard = false): Promise<void> {
    if (props.disabled) return;
    if (isMobile.value) {
        sheetOpen.value = true;
        return;
    }
    const fallback = start === "last" ? lastEnabled() : firstEnabled();
    active.value = enabled(selectedIndex.value) ? selectedIndex.value : fallback;
    keyboardActive.value = byKeyboard;
    open.value = true;
    await nextTick();
    place();
    listbox.value?.focus();
    scrollActiveIntoView();
}

function close (returnFocus = true): void {
    if (!open.value) {
        sheetOpen.value = false;
        return;
    }
    open.value = false;
    keyboardActive.value = false;
    typed = "";
    if (returnFocus) trigger.value?.focus();
}

/** A click with no pointer behind it (`detail` 0) is Enter or Space on the trigger: the list then shows where the keyboard is. */
function toggle (event: MouseEvent): void {
    if (open.value) close();
    else void openList("selected", event.detail === 0);
}

function choose (index: number): void {
    const option = props.options[index];
    if (!option || option.disabled) return;
    if (option.value !== props.modelValue) emit("update:modelValue", option.value);
    close();
}

function chooseFromSheet (value: string | string[]): void {
    const chosen = Array.isArray(value) ? value[0] : value;
    if (chosen && chosen !== props.modelValue) emit("update:modelValue", chosen);
}

// ── Where the list sits: under the trigger, or over it when there is more room above ──

const panelStyle = ref<Record<string, string>>({});
const GAP = 6;
const MARGIN = 8;

function place (): void {
    const button = trigger.value;
    const root = panel.value;
    if (!button || !root) return;
    const rect = button.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - GAP - MARGIN;
    const above = rect.top - GAP - MARGIN;
    const height = root.scrollHeight;
    const upwards = height > below && above > below;
    const width = Math.max(rect.width, root.offsetWidth);
    const left = Math.min(Math.max(rect.left, MARGIN), Math.max(MARGIN, window.innerWidth - width - MARGIN));
    panelStyle.value = {
        left: `${left}px`,
        minWidth: `${rect.width}px`,
        maxHeight: `${Math.max(upwards ? above : below, 160)}px`,
        ...(upwards
            ? { bottom: `${window.innerHeight - rect.top + GAP}px` }
            : { top: `${rect.bottom + GAP}px` })
    };
}

function onViewportChange (): void {
    if (open.value) place();
}

/** A press anywhere but the trigger and the list closes it, leaving focus where the press put it. */
function onDocumentPointerDown (event: PointerEvent): void {
    const target = event.target as Node | null;
    if (!target || panel.value?.contains(target) || trigger.value?.contains(target)) return;
    close(false);
}

watch(open, isOpen => {
    if (typeof window === "undefined") return;
    if (isOpen) {
        document.addEventListener("pointerdown", onDocumentPointerDown, true);
        window.addEventListener("resize", onViewportChange);
        window.addEventListener("scroll", onViewportChange, true);
    } else {
        unbind();
    }
});

function unbind (): void {
    document.removeEventListener("pointerdown", onDocumentPointerDown, true);
    window.removeEventListener("resize", onViewportChange);
    window.removeEventListener("scroll", onViewportChange, true);
}

// A phone turned into a computer (or back) while open: close, rather than show the wrong one.
watch(isMobile, () => {
    open.value = false;
    sheetOpen.value = false;
});

onBeforeUnmount(() => {
    unbind();
    window.clearTimeout(typedTimer);
});

// ── Keyboard ──

function onTriggerKeydown (event: KeyboardEvent): void {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        void openList(event.key === "ArrowUp" ? "last" : "first", true);
    }
}

function move (to: number): void {
    if (to < 0) return;
    active.value = to;
    keyboardActive.value = true;
    scrollActiveIntoView();
}

function scrollActiveIntoView (): void {
    if (active.value < 0) return;
    void nextTick(() => document.getElementById(optionId(active.value))?.scrollIntoView?.({ block: "nearest" }));
}

const TYPEAHEAD_MS = 500;
let typed = "";
let typedTimer: number | undefined;

/** Typing finds the next option whose title starts with what was typed; one letter again and again steps through those with it. */
function typeahead (key: string): void {
    window.clearTimeout(typedTimer);
    typedTimer = window.setTimeout(() => (typed = ""), TYPEAHEAD_MS);
    typed += key.toLocaleLowerCase();
    const repeated = typed.length > 1 && [...typed].every(char => char === typed[0]);
    const term = repeated ? typed[0] ?? "" : typed;
    const count = props.options.length;
    // A new search starts after the active option; a longer word may match it.
    const start = term.length === 1 ? active.value + 1 : Math.max(active.value, 0);
    for (let offset = 0; offset < count; offset += 1) {
        const index = (start + offset) % count;
        const option = props.options[index];
        if (option && !option.disabled && option.label.toLocaleLowerCase().startsWith(term)) {
            move(index);
            return;
        }
    }
}

function onListKeydown (event: KeyboardEvent): void {
    switch (event.key) {
        case "ArrowDown":
            event.preventDefault();
            move(active.value < 0 ? firstEnabled() : nearestEnabled(active.value + 1, 1));
            return;
        case "ArrowUp":
            event.preventDefault();
            move(active.value < 0 ? lastEnabled() : nearestEnabled(active.value - 1, -1));
            return;
        case "Home":
            event.preventDefault();
            move(firstEnabled());
            return;
        case "End":
            event.preventDefault();
            move(lastEnabled());
            return;
        case "Enter":
        case " ":
            event.preventDefault();
            if (event.key === " " && typed) {
                typeahead(" ");
                return;
            }
            choose(active.value);
            return;
        default:
            if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                typeahead(event.key);
            }
    }
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Esc anywhere in the list closes it and gives focus back to the trigger. Tab
 * moves through the list's own stops (the listbox, then the footer's action);
 * past the last one it closes and goes on from the trigger, and back past the
 * first it returns to the trigger, as if the list sat right after it.
 */
function onPanelKeydown (event: KeyboardEvent): void {
    if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
    }
    if (event.key !== "Tab" || !panel.value) return;
    const stops = [...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const current = document.activeElement as HTMLElement | null;
    if (event.shiftKey && current === stops[0]) {
        event.preventDefault();
        close();
    } else if (!event.shiftKey && current === stops[stops.length - 1]) {
        // Focus the trigger and let the Tab go on from there, to what follows it.
        close();
    }
}

/** Focus that leaves for somewhere else on the page closes the list. */
function onPanelFocusout (event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || panel.value?.contains(next) || trigger.value?.contains(next)) return;
    close(false);
}

/** A click on the footer's link or button closes the list (its own handler still runs). */
function onFooterClick (event: MouseEvent): void {
    if ((event.target as Element | null)?.closest("a, button")) close(false);
}

function onOptionPointer (index: number): void {
    keyboardActive.value = false;
    if (enabled(index)) active.value = index;
}

const sheetOptions = computed(() => props.options as RichSelectOption[]);
const byValue = (value: string): T => props.options.find(option => option.value === value) as T;
</script>

<template>
  <!-- Hidden, not inside the button: it names the trigger, and the button's own text
       stays its visible choice, which the name then contains (WCAG 2.5.3). -->
  <span
    :id="labelId"
    hidden
  >{{ label }}</span>
  <button
    ref="trigger"
    v-bind="$attrs"
    :aria-busy="loading || undefined"
    :aria-controls="open ? listboxId : undefined"
    :aria-expanded="open || sheetOpen"
    :aria-haspopup="isMobile ? 'dialog' : 'listbox'"
    :aria-labelledby="`${labelId} ${valueId}`"
    class="rich-select-trigger"
    :class="{ 'w-full': fluid }"
    data-rich-select
    :disabled="disabled"
    type="button"
    @click="toggle"
    @keydown="onTriggerKeydown"
  >
    <span
      :id="valueId"
      class="flex min-w-0 flex-1 items-center gap-2"
    >
      <slot
        name="value"
        :option="selected"
      >
        <template v-if="selected">
          <RichSelectMark
            :image="selected.image"
            :initials="selected.initials"
            size="sm"
          />
          <span class="truncate font-semibold">{{ selected.label }}</span>
        </template>
        <span
          v-else
          class="truncate text-text-3"
        >{{ placeholder ?? label }}</span>
      </slot>
    </span>
    <i
      aria-hidden="true"
      class="shrink-0 text-xs text-text-3"
      :class="loading ? 'pi pi-spinner animate-spin motion-reduce:animate-none' : 'pi pi-chevron-down'"
    />
  </button>

  <Teleport
    v-if="!isMobile"
    to="body"
  >
    <Transition
      enter-active-class="transition duration-150 ease-out motion-reduce:transition-opacity"
      enter-from-class="-translate-y-1 opacity-0 motion-reduce:translate-y-0"
      leave-active-class="transition-opacity duration-100 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        ref="panel"
        class="rich-select-panel"
        data-rich-select-panel
        :style="panelStyle"
        @focusout="onPanelFocusout"
        @keydown="onPanelKeydown"
      >
        <div
          v-if="slots.header"
          :id="headerId"
          class="rich-select-header"
        >
          <slot name="header" />
        </div>
        <ul
          :id="listboxId"
          ref="listbox"
          :aria-activedescendant="activeId"
          :aria-labelledby="slots.header ? headerId : labelId"
          class="min-h-0 flex-1 overflow-y-auto p-1.5 outline-none"
          role="listbox"
          tabindex="0"
          @keydown="onListKeydown"
        >
          <li
            v-for="(option, index) in options"
            :id="optionId(index)"
            :key="option.value"
            :aria-describedby="!slots.option && option.description ? `${optionId(index)}-description` : undefined"
            :aria-disabled="option.disabled || undefined"
            :aria-labelledby="slots.option ? undefined : `${optionId(index)}-title`"
            :aria-selected="index === selectedIndex"
            class="rich-select-option"
            :data-active="index === active || undefined"
            :data-keyboard="(index === active && keyboardActive) || undefined"
            role="option"
            @click="choose(index)"
            @mousedown.prevent
            @pointermove="onOptionPointer(index)"
          >
            <slot
              :active="index === active"
              name="option"
              :option="option"
              :selected="index === selectedIndex"
            >
              <RichSelectMark
                :image="option.image"
                :initials="option.initials"
              />
              <span class="flex min-w-0 flex-1 flex-col">
                <span
                  :id="`${optionId(index)}-title`"
                  class="truncate font-semibold text-text"
                >{{ option.label }}</span>
                <span
                  v-if="option.description"
                  :id="`${optionId(index)}-description`"
                  class="truncate text-xs text-text-3"
                >{{ option.description }}</span>
              </span>
            </slot>
            <i
              aria-hidden="true"
              class="pi pi-check shrink-0 text-sm text-accent"
              :class="{ invisible: index !== selectedIndex }"
            />
          </li>
        </ul>
        <div
          v-if="slots.footer"
          class="rich-select-footer"
          @click="onFooterClick"
        >
          <slot
            :close="() => close(false)"
            name="footer"
          />
        </div>
      </div>
    </Transition>
  </Teleport>

  <OptionPickerSheet
    v-else
    v-model="sheetOpen"
    :options="sheetOptions"
    :selected="modelValue ?? ''"
    :title="label"
    @update:selected="chooseFromSheet"
  >
    <template
      v-if="slots.header"
      #title
    >
      <div class="rich-select-header p-0">
        <slot name="header" />
      </div>
    </template>
    <template
      v-if="slots.option"
      #option="{ option, selected: isSelected }"
    >
      <slot
        :active="false"
        name="option"
        :option="byValue(option.value)"
        :selected="isSelected"
      />
    </template>
    <template
      v-if="slots.footer"
      #footer="{ close: closeSheet }"
    >
      <div @click="onFooterClick">
        <slot
          :close="closeSheet"
          name="footer"
        />
      </div>
    </template>
  </OptionPickerSheet>
</template>
