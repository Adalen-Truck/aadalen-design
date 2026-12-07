<script setup lang="ts">
import { computed, ref } from "vue";

import { NavNotificationsPopover, NavProfilePopover, notifyInfo, type NotificationItem } from "@aadalen/ui";

const notifications = ref<NotificationItem[]>([
    {
        id: "a1",
        title: "Tilbud akseptert",
        description: "Bygg & Anlegg AS aksepterte tilbudet på Linde H25 for januar.",
        time: "5 min",
        link: "/demo/tilbud/T-11082"
    },
    {
        id: "a2",
        title: "Kontroll forfaller",
        description: "Årskontrollen av Genie GS-1932 (0388) forfaller om 14 dager.",
        time: "2 t",
        link: "/demo/maskiner/0388"
    },
    {
        id: "a3",
        title: "Serviceordre fullført",
        description: "SO-24117 er ferdig og fakturert.",
        time: "i går",
        read: true,
        link: "/demo/serviceordrer/SO-24117"
    }
]);
const unreadCount = computed(() => notifications.value.filter(item => !item.read).length);

function open (item: NotificationItem) {
    item.read = true;
    // The app routes to item.link here; the popover has already closed itself.
    notifyInfo(`Åpner ${item.link}`);
}

function markAllRead () {
    notifications.value.forEach(item => { item.read = true; });
}
</script>

<template>
  <!-- The topbar's end: the bell first, the person last. -->
  <div class="flex items-center justify-end gap-2 border-b border-border bg-paper px-4 py-3">
    <NavNotificationsPopover
      :notifications="notifications"
      :unread-count="unreadCount"
      @mark-all-read="markAllRead"
      @select="open"
    />
    <NavProfilePopover
      :menu-items="[
        { label: 'Min profil', icon: 'pi pi-user', to: '/demo/profil' },
        { label: 'Varslingsinnstillinger', icon: 'pi pi-bell', to: '/demo/varsler' },
        { separator: true },
      ]"
      sign-out-label="Logg ut"
      user-email="per.olsen@bygganlegg.no"
      user-initial="P"
      user-label="Per Olsen"
      @sign-out="notifyInfo('Logget ut')"
    />
  </div>
</template>
