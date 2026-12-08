<script setup lang="ts">
import OverlayBadge from "openvue/overlaybadge";
import Popover from "openvue/popover";
import { computed, ref } from "vue";

import type { NotificationItem } from "../types/notification";
import { useUiLabels } from "../labels";

type Props = {
    notifications: NotificationItem[]
    unreadCount?: number
};

const props = withDefaults(defineProps<Props>(), {
    unreadCount: 0
});

const emit = defineEmits<{
    (event: "toggle"): void
    (event: "select", item: NotificationItem): void
    (event: "markAllRead"): void
}>();

const popover = ref();

const hasUnread = computed(() => props.unreadCount > 0);
const badgeValue = computed(() => (props.unreadCount > 99 ? "99+" : String(props.unreadCount)));

function toggle (event: Event) {
    emit("toggle");
    popover.value?.toggle(event);
}

function hide () {
    popover.value?.hide();
}

/**
 * Choosing a notification closes the popover (report #15): the parent then
 * navigates to its link, and a popover left open sits over the page it opened
 * — it is appended to the body, so a route change alone never takes it away.
 */
function select (item: NotificationItem) {
    hide();
    emit("select", item);
}

defineExpose({ toggle, hide });

const uiLabels = useUiLabels();
</script>

<template>
  <div class="relative">
    <OverlayBadge
      v-if="hasUnread"
      severity="danger"
      :value="badgeValue"
    >
      <button
        aria-haspopup="true"
        :aria-label="uiLabels.notificationsUnread(unreadCount)"
        class="nav-chip nav-chip-icon"
        type="button"
        @click="toggle"
      >
        <i
          aria-hidden="true"
          class="pi pi-bell text-[14px] text-text-2"
        />
      </button>
    </OverlayBadge>
    <button
      v-else
      aria-haspopup="true"
      :aria-label="uiLabels.notifications"
      class="nav-chip nav-chip-icon"
      type="button"
      @click="toggle"
    >
      <i
        aria-hidden="true"
        class="pi pi-bell text-[14px] text-text-2"
      />
    </button>

    <Popover
      ref="popover"
      class="mt-2"
    >
      <div class="w-80 max-w-[90vw]">
        <div class="flex items-center justify-between gap-3">
          <span class="text-xs font-semibold uppercase text-text-2">
            {{ uiLabels.notifications }}
          </span>
          <button
            v-if="hasUnread"
            class="text-xs font-medium text-accent hover:underline"
            type="button"
            @click="emit('markAllRead')"
          >
            {{ uiLabels.markAllRead }}
          </button>
        </div>

        <div
          v-if="notifications.length === 0"
          class="mt-6 mb-2 flex flex-col items-center gap-2 text-center text-text-3"
        >
          <i
            aria-hidden="true"
            class="pi pi-bell-slash text-2xl"
          />
          <span class="text-sm">{{ uiLabels.notificationsEmpty }}</span>
        </div>

        <div
          v-else
          class="mt-3 grid max-h-96 gap-2 overflow-y-auto overscroll-contain"
        >
          <button
            v-for="notification in notifications"
            :key="notification.id"
            class="rounded-control p-3 text-left transition hover:bg-sunken"
            :class="notification.read ? 'bg-paper' : 'bg-sunken'"
            type="button"
            @click="select(notification)"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  :class="notification.read ? 'bg-transparent' : 'bg-accent'"
                />
                <div>
                  <div
                    class="text-sm text-text"
                    :class="notification.read ? 'font-medium' : 'font-semibold'"
                  >
                    {{ notification.title }}
                  </div>
                  <div
                    v-if="notification.description"
                    class="text-xs text-text-2"
                  >
                    {{ notification.description }}
                  </div>
                </div>
              </div>
              <span class="shrink-0 text-xs text-text-3">{{ notification.time }}</span>
            </div>
          </button>
        </div>
      </div>
    </Popover>
  </div>
</template>
