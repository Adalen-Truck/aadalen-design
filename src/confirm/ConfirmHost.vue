<script setup lang="ts">
import { computed, ref, watch } from "vue";

import ConfirmDialog from "../components/ConfirmDialog.vue";
import { cancelConfirm, pendingConfirms, releaseConfirm, runConfirm } from "./confirm";

/**
 * Shows the questions confirmAction() asks, one at a time, in the kit's
 * ConfirmDialog. Mounted once, beside NotificationsHost.
 */
const props = withDefaults(defineProps<{
    /** Turns an action's failure into the sentence the dialog shows, in the app's language. */
    describeError?: (error: unknown) => string
}>(), {
    describeError: (error: unknown) => (error instanceof Error ? error.message : String(error))
});

const current = computed(() => pendingConfirms[0]);
const visible = ref(false);
/** The request the dialog was opened for, kept through its closing animation. */
const shownId = ref<number>();

watch(current, item => {
    if (item && item.id !== shownId.value) {
        shownId.value = item.id;
        visible.value = true;
    }
}, { immediate: true });

function onVisible (open: boolean) {
    if (open || shownId.value === undefined) return;
    if (cancelConfirm(shownId.value)) visible.value = false;
}

async function onConfirm () {
    if (shownId.value === undefined) return;
    if (await runConfirm(shownId.value, props.describeError)) visible.value = false;
}

function onAfterHide () {
    if (shownId.value === undefined) return;
    const id = shownId.value;
    shownId.value = undefined;
    releaseConfirm(id);
}
</script>

<template>
  <ConfirmDialog
    v-if="current"
    :cancel-label="current.cancelLabel"
    :confirm-label="current.confirmLabel"
    :danger="current.danger"
    :error="current.error"
    :header="current.header"
    :loading="current.loading"
    :visible="visible"
    @after-hide="onAfterHide"
    @confirm="onConfirm"
    @update:visible="onVisible"
  >
    <p v-if="current.message">
      {{ current.message }}
    </p>
  </ConfirmDialog>
</template>
