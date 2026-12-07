<script setup lang="ts">
import Button from "openvue/button";
import { computed, ref } from "vue";

import {
    AppShellLayout,
    DetailStatusBadge,
    ListRowCard,
    ListRowFigure,
    ListRowGroup,
    ListRowIcon,
    ListRowItem,
    NavNotificationsPopover,
    NavProfilePopover,
    PageLayout,
    SidebarMenu,
    type DetailCrumb,
    type NotificationItem,
    type SidebarMenuItem
} from "@aadalen/ui";

import logo from "../../../logo/aadalen-pille.svg";

// One menu for the whole app: the sidebar here, and the phone's More sheet.
const menu: SidebarMenuItem[] = [
    { label: "Oversikt", route: "/demo/oversikt", icon: "pi pi-home" },
    { label: "Utleie", separator: true },
    { label: "Maskiner", route: "/demo/maskiner", icon: "pi pi-truck" },
    { label: "Leieavtaler", route: "/demo/leieavtaler", icon: "pi pi-file", badge: 3 },
    { label: "Inn/ut-tavle", route: "/demo/inn-ut", icon: "pi pi-arrow-right-arrow-left" },
    { label: "Service", separator: true },
    { label: "Serviceordrer", route: "/demo/serviceordrer", icon: "pi pi-wrench", badge: 12 },
    { label: "Kontroller", route: "/demo/kontroller", icon: "pi pi-check-square", badge: 0 },
    {
        label: "Register",
        icon: "pi pi-database",
        children: [
            { label: "Kunder", route: "/demo/kunder", icon: "pi pi-building" },
            { label: "Lokasjoner", route: "/demo/lokasjoner", icon: "pi pi-map-marker" },
            { label: "Brukere", route: "/demo/brukere", icon: "pi pi-users" }
        ]
    }
];

const sidebarOpen = ref(false);

const notifications = ref<NotificationItem[]>([
    { id: "1", title: "Leieavtale signert", description: "Bygg & Anlegg AS signerte avtalen for Genie GS-1932.", time: "10 min" },
    { id: "2", title: "Serviceordre fullført", description: "SO-24117: truckkontrollen av Linde H25 er godkjent.", time: "1 t" },
    { id: "3", title: "Ny forespørsel", description: "Veidekke Logistikk ønsker tilbud på to saksløftere.", time: "i går", read: true }
]);
const unreadCount = computed(() => notifications.value.filter(item => !item.read).length);
const markAllRead = () => notifications.value.forEach(item => { item.read = true; });
// The app routes to item.link here; the popover has already closed.
const open = (item: NotificationItem) => { item.read = true; };

// The page sits under a machine, so it has a trail: parents first, itself last.
const crumbs: DetailCrumb[] = [
    { label: "Maskiner", to: "/demo/maskiner" },
    { label: "Linde H25 · 0412", to: "/demo/maskiner/0412" },
    { label: "Servicehistorikk" }
];

const orders = [
    { number: "SO-24117", title: "Truckkontroll 2026", meta: "Utført i verkstedet, Ådalen Oslo", date: "28.11.2026", tone: "ok", status: "Fullført" },
    { number: "SO-23980", title: "Bytte av gaffelkjede", meta: "Utført hos kunden, Lillestrøm", date: "14.10.2026", tone: "ok", status: "Fullført" },
    { number: "SO-24203", title: "Lekkasje hydraulikk", meta: "Venter på deler fra Linde", date: "02.12.2026", tone: "warn", status: "Venter" }
] as const;
</script>

<template>
  <div class="h-[600px] overflow-hidden">
    <AppShellLayout
      v-model:sidebar-open="sidebarOpen"
      mode="ink"
    >
      <template #brand="{ mode }">
        <RouterLink
          class="flex items-center gap-2.5"
          to="/demo/oversikt"
        >
          <img
            alt="Ådalen"
            class="h-9 w-auto"
            :src="logo"
          >
          <span
            class="font-display text-base font-semibold tracking-tight"
            :class="mode === 'ink' ? 'text-white/85' : 'text-text'"
          >Utleiepark</span>
        </RouterLink>
      </template>

      <template #start-actions>
        <!-- The pages' trail lands here (TopbarCrumbs). -->
        <div
          id="topbar-crumbs"
          class="flex min-w-0 items-center empty:hidden"
        />
      </template>

      <template #end-actions>
        <NavNotificationsPopover
          :notifications="notifications"
          :unread-count="unreadCount"
          @mark-all-read="markAllRead"
          @select="open"
        />
        <NavProfilePopover
          :menu-items="[
            { label: 'Min profil', icon: 'pi pi-user', to: '/demo/profil' },
            { label: 'Innstillinger', icon: 'pi pi-cog', to: '/demo/innstillinger' },
            { separator: true },
          ]"
          sign-out-label="Logg ut"
          user-email="ingrid.haugen@aadalen.no"
          user-initial="I"
          user-label="Ingrid Haugen"
        />
      </template>

      <template #sidebar="{ mode, close }">
        <SidebarMenu
          active-match="path"
          :menu-items="menu"
          :mode="mode"
          :on-item-click="close"
        />
      </template>

      <PageLayout
        back-label="Linde H25"
        :crumbs="crumbs"
        subtitle="Linde H25 · serienr. H2X391B04412 · leid ut til Bygg & Anlegg AS"
        title="Servicehistorikk"
      >
        <template #actions>
          <Button
            icon="pi pi-plus"
            label="Bestill service"
          />
        </template>

        <ListRowGroup
          :count="orders.length"
          heading="Serviceordrer"
        >
          <ListRowItem
            v-for="order in orders"
            :key="order.number"
          >
            <ListRowCard
              :meta="order.meta"
              :reference="order.number"
              :title="order.title"
              :to="`/demo/serviceordrer/${order.number}`"
            >
              <template #lead>
                <ListRowIcon
                  icon="pi pi-wrench"
                  :tone="order.tone"
                />
              </template>
              <template #figures>
                <ListRowFigure
                  label="Dato"
                  :value="order.date"
                />
              </template>
              <template #status>
                <DetailStatusBadge
                  :label="order.status"
                  :tone="order.tone"
                />
              </template>
            </ListRowCard>
          </ListRowItem>
        </ListRowGroup>
      </PageLayout>
    </AppShellLayout>
  </div>
</template>
