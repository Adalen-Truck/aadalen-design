<script setup lang="ts">
import { computed, ref, watch } from "vue";
import Button from "openvue/button";

import BottomSheet from "./BottomSheet.vue";
import { useUiLabels } from "../labels";

type Option = { label: string; value: string; count?: number };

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
const showFooter = computed(() => props.multi || showClearOnly.value);
</script>

<template>
  <BottomSheet
    :max-height="maxHeight"
    :model-value="modelValue"
    :title="title"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <ul class="flex flex-col py-1">
      <li
        v-for="option in options"
        :key="option.value"
      >
        <button
          :aria-pressed="isChecked(option.value)"
          class="tap-press flex w-full items-center justify-between gap-3 rounded-control px-3 py-3 text-left text-[15px]"
          :class="isChecked(option.value) ? 'text-text' : 'text-text-2'"
          type="button"
          @click="toggle(option.value)"
        >
          <span class="min-w-0 truncate">{{ option.label }}</span>
          <span class="flex shrink-0 items-center gap-3">
            <span
              v-if="option.count !== undefined"
              class="text-[13px] tabular-nums text-text-3"
            >{{ option.count }}</span>
            <i
              v-if="isChecked(option.value)"
              class="pi pi-check text-accent"
            />
          </span>
        </button>
      </li>
    </ul>

    <template
      v-if="showFooter"
      #footer
    >
      <div class="flex gap-2">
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
