<script setup lang="ts">
import { computed, ref, useId, useSlots, watch } from "vue";
import Button from "openvue/button";

import BottomSheet from "./BottomSheet.vue";
import RichSelectMark from "./RichSelectMark.vue";
import { useUiLabels } from "../labels";
import type { RichSelectOption } from "../types/rich-select";

/**
 * A plain option is a label, and a count when it covers the whole set. A rich
 * one (RichSelect's rows on a phone) adds a leading mark, a muted second line,
 * or a disabled state.
 */
type Option = RichSelectOption & { count?: number };

const props = withDefaults(defineProps<{
    /** v-model open state. */
    modelValue: boolean
    title: string
    options: Option[]
    /** Current selection — a string (single) or string[] (multi). */
    selected: string | string[]
    multi?: boolean
    /**
     * Single choice only: a Clear button while something is chosen, which sets
     * the selection to "". For a filter, where nothing chosen means all (a
     * location, a status). Off for a choice that always has a value (a sort
     * order, the language). A multi picker always has Clear beside Apply.
     */
    clearable?: boolean
    /** Footer button labels; the app's "Apply" / "Clear" when omitted. */
    applyLabel?: string
    clearLabel?: string
    maxHeight?: string
}>(), {
    multi: false,
    clearable: false,
    applyLabel: undefined,
    clearLabel: undefined,
    maxHeight: "70%"
});

defineSlots<{
    /** Draws the heading in place of `title` (which still names the sheet when this is absent). */
    title?: () => unknown
    /** Above the options, inside the scrolling body. */
    header?: () => unknown
    /** One option's content; the row button, its tick and its state stay the sheet's. */
    option?: (props: { option: Option; selected: boolean }) => unknown
    /** An action below the options, in the sheet's foot, over a divider. */
    footer?: (props: { close: () => void }) => unknown
}>();

const uiLabels = useUiLabels();

const emit = defineEmits<{
    (event: "update:modelValue", value: boolean): void
    (event: "update:selected", value: string | string[]): void
}>();

// Local draft so multi-select edits are only committed on "Apply".
const draft = ref<string[]>(toArray(props.selected));

watch(() => props.modelValue, open => {
    if (open) draft.value = toArray(props.selected);
});

function toArray (value: string | string[]): string[] {
    return Array.isArray(value) ? [...value] : value ? [value] : [];
}

const isChecked = (value: string) => draft.value.includes(value);
const isRich = (option: Option) => Boolean(option.description || option.image || option.initials);

// A rich row is named by its title and described by its second line, as RichSelect's
// options are; a row the `#option` slot draws is named by what it draws.
const rowId = useId();
const slotted = useSlots();
const titleId = (index: number) => `${rowId}-${index}-title`;
const descriptionId = (index: number) => `${rowId}-${index}-description`;
const named = (option: Option) => isRich(option) && !slotted.option;

function close () {
    emit("update:modelValue", false);
}

function toggle (value: string) {
    if (props.multi) {
        draft.value = isChecked(value)
            ? draft.value.filter(v => v !== value)
            : [...draft.value, value];
        return;
    }
    // Single-select commits immediately and closes.
    emit("update:selected", value);
    emit("update:modelValue", false);
}

function apply () {
    emit("update:selected", draft.value);
    emit("update:modelValue", false);
}

function clear () {
    draft.value = [];
    if (!props.multi) {
        emit("update:selected", "");
        emit("update:modelValue", false);
    }
}

/** A single-choice picker has a footer only to clear, and only when there is something to clear. */
const showClearOnly = computed(() => !props.multi && props.clearable && toArray(props.selected).length > 0);
const showButtons = computed(() => props.multi || showClearOnly.value);
</script>

<template>
  <BottomSheet
    :max-height="maxHeight"
    :model-value="modelValue"
    :title="title"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template
      v-if="$slots.title"
      #title
    >
      <slot name="title" />
    </template>

    <slot name="header" />
    <ul class="flex flex-col py-1">
      <li
        v-for="(option, index) in options"
        :key="option.value"
      >
        <button
          :aria-describedby="named(option) && option.description ? descriptionId(index) : undefined"
          :aria-labelledby="named(option) ? titleId(index) : undefined"
          :aria-pressed="isChecked(option.value)"
          class="tap-press flex w-full items-center justify-between gap-3 rounded-control px-3 text-left text-body disabled:opacity-50"
          :class="[
            isChecked(option.value) ? 'text-text' : 'text-text-2',
            isRich(option) ? 'py-2.5' : 'py-3'
          ]"
          :disabled="option.disabled"
          type="button"
          @click="toggle(option.value)"
        >
          <slot
            name="option"
            :option="option"
            :selected="isChecked(option.value)"
          >
            <span
              v-if="isRich(option)"
              class="flex min-w-0 items-center gap-3"
            >
              <RichSelectMark
                :image="option.image"
                :initials="option.initials"
              />
              <span class="flex min-w-0 flex-col">
                <span
                  :id="titleId(index)"
                  class="truncate font-semibold text-text"
                >{{ option.label }}</span>
                <span
                  v-if="option.description"
                  :id="descriptionId(index)"
                  class="truncate text-meta text-text-3"
                >{{ option.description }}</span>
              </span>
            </span>
            <span
              v-else
              class="min-w-0 truncate"
            >{{ option.label }}</span>
          </slot>
          <span class="flex shrink-0 items-center gap-3">
            <span
              v-if="option.count !== undefined"
              class="text-meta tabular-nums text-text-3"
            >{{ option.count }}</span>
            <i
              v-if="isChecked(option.value)"
              aria-hidden="true"
              class="pi pi-check text-accent"
            />
          </span>
        </button>
      </li>
    </ul>

    <template
      v-if="showButtons || $slots.footer"
      #footer
    >
      <div
        v-if="$slots.footer"
        class="border-t border-border pt-2"
        :class="{ 'mb-2': showButtons }"
      >
        <slot
          :close="close"
          name="footer"
        />
      </div>
      <div
        v-if="showButtons"
        class="flex gap-2"
      >
        <Button
          class="flex-1"
          :label="clearLabel ?? uiLabels.clear"
          severity="secondary"
          variant="outlined"
          @click="clear"
        />
        <Button
          v-if="multi"
          class="flex-1"
          :label="applyLabel ?? uiLabels.apply"
          @click="apply"
        />
      </div>
    </template>
  </BottomSheet>
</template>
