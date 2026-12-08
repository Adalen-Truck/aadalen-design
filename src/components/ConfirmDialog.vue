<script setup lang="ts">
import Button from "openvue/button";
import Dialog from "openvue/dialog";
import Message from "openvue/message";

import { useUiLabels } from "../labels";

/**
 * The question before something hard to take back: deleting, taking access
 * away, sending to a customer. The header asks it («Slett ansatt?»), the body
 * says what will happen, and the action's own name is on its button
 * («Slett», «Deaktiver tilgang»), never «OK» or «Ja», with Cancel beside it.
 *
 * The page owns the action. On `@confirm` it runs it with `loading` set, closes
 * the dialog when it has succeeded, and on a failure hands the message back as
 * `error`: it shows in the dialog, which stays open, so nothing is lost and
 * the reader can try again or cancel.
 *
 * Something that is easy to undo needs no question: do it and offer an undo.
 * From TryggJobb (0.9.0).
 */
withDefaults(defineProps<{
    /** The question: «Slett ansatt?». */
    header: string
    /** The action's own name: «Slett», «Deaktiver tilgang». */
    confirmLabel: string
    /** Deleting and the like: the action's button is red. */
    danger?: boolean
    /** While the action runs: the button spins and cannot be pressed twice. */
    loading?: boolean
    /** Why the action failed, from the page; shown in the dialog. */
    error?: string
    /** Cancel's label, when the app's `UI_LABELS.cancel` will not do. */
    cancelLabel?: string
}>(), {
    danger: false,
    loading: false,
    error: undefined,
    cancelLabel: undefined
});

defineEmits<{ confirm: [] }>();
const visible = defineModel<boolean>("visible", { required: true });

const labels = useUiLabels();
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :breakpoints="{ '640px': '95vw' }"
    class="aadalen-confirm-dialog"
    :draggable="false"
    :header="header"
    modal
    :style="{ width: '28rem' }"
  >
    <div class="flex flex-col gap-3 text-text-2">
      <slot />
      <Message
        v-if="error"
        severity="error"
      >
        {{ error }}
      </Message>
    </div>
    <template #footer>
      <Button
        :label="cancelLabel ?? labels.cancel"
        severity="secondary"
        variant="text"
        @click="visible = false"
      />
      <Button
        :label="confirmLabel"
        :loading="loading"
        :severity="danger ? 'danger' : undefined"
        @click="$emit('confirm')"
      />
    </template>
  </Dialog>
</template>
