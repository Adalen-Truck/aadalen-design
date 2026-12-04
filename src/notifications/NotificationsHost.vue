<script setup lang="ts">
import Button from "openvue/button";
import Toast, { type ToastEvent } from "openvue/toast";
import { useToast } from "openvue/usetoast";
import { computed, watch } from "vue";

import { useIsMobile } from "../composables/useIsMobile";
import type { Notification } from "./notifications";
import { dismiss, notifications } from "./notifications";

// Bottom-centre on a phone, per the design system: a transient confirmation
// belongs near the thumb and out of the way of the page title. theme.css lifts
// it above the BottomTabBar and keeps it inside the screen's width.
//
// Bottom-RIGHT on a desktop. Bottom-centre covered a centred dialog's footer
// (Avbryt, Lagre) just after a save; bottom-left covered the sidebar's foot and
// the first ~120 px of the content column — the discount and price inputs on
// every line row (partner app E2E re-test, 2026-11-13). The bottom-right corner
// is the side column's foot or empty page, and right of any dialog of normal
// width (a 560 px dialog ends at 920 px on a 1280 px screen).
const isMobile = useIsMobile();
const toastPosition = computed(() => (isMobile.value ? "bottom-center" as const : "bottom-right" as const));

/**
 * The severity's icon. The message slot replaces OpenVue's own content, icon
 * included, so without this a success and an error were the same ink pill
 * with different words.
 */
const SEVERITY_ICONS: Record<NonNullable<ToastMessage["severity"]>, string> = {
    success: "pi pi-check-circle",
    info: "pi pi-info-circle",
    warn: "pi pi-exclamation-triangle",
    error: "pi pi-times-circle"
};

const iconFor = (severity: ToastMessage["severity"]): string => SEVERITY_ICONS[severity ?? "info"];

type ToastMessage = {
    id?: string
    summary?: string
    detail?: string
    severity?: "info" | "success" | "warn" | "error"
    life?: number
    group?: string
    data?: {
        id: string
        actionLabel?: string
        onAction?: () => void
    }
};

const toast = useToast();
const shownMessages = new Map<string, ToastMessage>();

const severityMap = computed<Record<Notification["variant"], ToastMessage["severity"]>>(() => ({
    info: "info",
    success: "success",
    warning: "warn",
    error: "error"
}));

watch(
    notifications,
    (current, previous) => {
        const currentIds = new Set(current.map(item => item.id));
        // No previous list on the first (immediate) run. Vue types a watched
        // readonly array as a list of sources, each possibly undefined.
        const previousIds = new Set((previous ?? []).flatMap(item => (item ? [item.id] : [])));

        current.forEach(item => {
            if (shownMessages.has(item.id)) {
                return;
            }

            const message: ToastMessage = {
                summary: item.title || undefined,
                detail: item.message,
                severity: severityMap.value[item.variant],
                life: item.duration,
                group: "app",
                data: {
                    id: item.id,
                    actionLabel: item.actionLabel,
                    onAction: item.onAction
                }
            };

            shownMessages.set(item.id, message);
            toast.add(message);
        });

        previousIds.forEach(id => {
            if (!currentIds.has(id)) {
                const message = shownMessages.get(id);
                if (message) {
                    toast.remove?.(message as Parameters<typeof toast.remove>[0]);
                }
                shownMessages.delete(id);
            }
        });
    },
    { deep: true, immediate: true }
);

function handleAction (message: ToastMessage) {
    const data = message.data;
    if (!data) {
        return;
    }
    if (data.onAction) {
        data.onAction();
    }
    dismiss(data.id);
    toast.remove?.(message as Parameters<typeof toast.remove>[0]);
}

// OpenVue's own event: its message id may be a number, and `data` is untyped.
// Ours only ever carry the data set above.
function handleClose (event: ToastEvent) {
    const data = (event.message as { data?: ToastMessage["data"] }).data;
    const id = data?.id;
    if (id) {
        dismiss(id);
        shownMessages.delete(id);
    }
}
</script>

<template>
  <Toast
    group="app"
    :position="toastPosition"
    @close="handleClose"
  >
    <!-- `data-toast-rich` tells theme.css this message is more than a one-line
         confirmation, so it keeps card corners instead of the pill radius. -->
    <template #message="{ message }">
      <i
        aria-hidden="true"
        class="p-toast-message-icon shrink-0 text-base"
        :class="iconFor(message.severity)"
        :data-toast-icon="message.severity ?? 'info'"
      />
      <div
        class="flex min-w-0 flex-1 flex-col gap-1.5"
        :data-toast-rich="message.summary || message.data?.actionLabel ? '' : undefined"
      >
        <div
          v-if="message.summary"
          class="text-sm font-semibold text-white"
        >
          {{ message.summary }}
        </div>
        <div
          class="text-[13.5px] text-white/85"
          :class="message.summary ? '' : 'font-semibold text-white'"
        >
          {{ message.detail }}
        </div>
        <div
          v-if="message.data?.actionLabel"
          class="flex justify-end"
        >
          <Button
            :label="message.data.actionLabel"
            :pt="{ label: 'text-white' }"
            size="small"
            variant="text"
            @click="handleAction(message)"
          />
        </div>
      </div>
    </template>
  </Toast>
</template>
