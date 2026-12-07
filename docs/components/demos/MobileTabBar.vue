<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

import {
    BottomTabBar,
    DetailStatusBadge,
    EmptyState,
    ListRowCard,
    ListRowGroup,
    ListRowItem,
    MobileListHeader,
    MoreScreen,
    type DetailStatusTone,
    type SidebarMenuItem,
    type TabItem
} from "@aadalen/ui";

const route = useRoute();
const router = useRouter();

// The sidebar's menu: More lists all of it, so every page is reachable on a phone.
const menu: SidebarMenuItem[] = [
    { label: "Oversikt", route: "/demo/oversikt", icon: "pi pi-home" },
    { label: "Utleie", separator: true },
    { label: "Maskiner", route: "/demo/maskiner", icon: "pi pi-truck" },
    { label: "Leieavtaler", route: "/demo/leieavtaler", icon: "pi pi-file" },
    { label: "Service", separator: true },
    { label: "Serviceordrer", route: "/demo/serviceordrer", icon: "pi pi-wrench" },
    { label: "Kontroller", route: "/demo/kontroller", icon: "pi pi-check-square" }
];

// Three pages and Meny, the last one, which opens More instead of routing.
const tabs: TabItem[] = [
    { key: "oversikt", label: "Oversikt", icon: "pi pi-home", route: "/demo/oversikt" },
    { key: "maskiner", label: "Maskiner", icon: "pi pi-truck", route: "/demo/maskiner" },
    { key: "service", label: "Service", icon: "pi pi-wrench", route: "/demo/serviceordrer" },
    { key: "meny", label: "Meny", icon: "pi pi-bars", action: true }
];

const moreOpen = ref(false);
const activeKey = computed(() => moreOpen.value
    ? "meny"
    : tabs.find(tab => tab.route && route.path.startsWith(tab.route))?.key ?? "");

function onSelect (tab: TabItem) {
    if (tab.action) moreOpen.value = true;
    else if (tab.route) void router.push(tab.route);
}

type Row = { ref: string; title: string; meta: string; tone: DetailStatusTone; status: string };
const pages: Record<string, { title: string; rows: Row[] }> = {
    "/demo/oversikt": {
        title: "Oversikt",
        rows: [
            { ref: "UT-3391", title: "Levering: Genie GS-1932", meta: "Veidekke Logistikk, Vestby · 09:30", tone: "info", status: "I dag" },
            { ref: "UT-3388", title: "Henting: Linde H25", meta: "Bygg & Anlegg AS, Lillestrøm · 13:00", tone: "info", status: "I dag" },
            { ref: "SO-24203", title: "Lekkasje hydraulikk", meta: "Jungheinrich ETV 216 · venter på deler", tone: "warn", status: "Venter" }
        ]
    },
    "/demo/maskiner": {
        title: "Maskiner",
        rows: [
            { ref: "0412", title: "Linde H25", meta: "Bygg & Anlegg AS, Lillestrøm", tone: "info", status: "Utleid" },
            { ref: "0388", title: "Genie GS-1932", meta: "Veidekke Logistikk, Vestby", tone: "info", status: "Utleid" },
            { ref: "0517", title: "Toyota Traigo 48", meta: "Ådalen Oslo", tone: "ok", status: "Ledig" },
            { ref: "0290", title: "Jungheinrich ETV 216", meta: "Verkstedet, Ådalen Oslo", tone: "warn", status: "På service" }
        ]
    },
    "/demo/serviceordrer": {
        title: "Service",
        rows: [
            { ref: "SO-24203", title: "Lekkasje hydraulikk", meta: "Jungheinrich ETV 216", tone: "warn", status: "Venter" },
            { ref: "SO-24198", title: "Årskontroll", meta: "Genie GS-1932 · hos kunden", tone: "info", status: "Planlagt" },
            { ref: "SO-24117", title: "Truckkontroll 2026", meta: "Linde H25", tone: "ok", status: "Fullført" }
        ]
    }
};
const page = computed(() => pages[route.path]);
const pageTitle = computed(() => page.value?.title ?? menu.find(item => item.route === route.path)?.label ?? "");
</script>

<template>
  <div class="h-[620px] overflow-y-auto bg-canvas pb-(--tab-bar-clearance)">
    <MobileListHeader :title="pageTitle" />

    <div class="px-4 pt-4">
      <ListRowGroup
        v-if="page"
        :label="page.title"
      >
        <ListRowItem
          v-for="row in page.rows"
          :key="row.ref"
        >
          <ListRowCard
            :meta="row.meta"
            :reference="row.ref"
            :title="row.title"
          >
            <template #status>
              <DetailStatusBadge
                :label="row.status"
                :tone="row.tone"
              />
            </template>
          </ListRowCard>
        </ListRowItem>
      </ListRowGroup>
      <EmptyState
        v-else
        description="Denne siden er ikke med i eksemplet."
        icon="pi pi-compass"
        :title="pageTitle"
      />
    </div>

    <BottomTabBar
      :active-key="activeKey"
      :items="tabs"
      @select="onSelect"
    />

    <MoreScreen
      v-model="moreOpen"
      :menu-items="menu"
      :primary-routes="tabs.flatMap(tab => tab.route ?? [])"
      profile-route="/demo/profil"
      route-match="path"
      show-all-items
      sign-out-label="Logg ut"
      title="Meny"
      user-email="ingrid.haugen@aadalen.no"
      user-initial="I"
      user-label="Ingrid Haugen"
      version="2.14.0"
      @sign-out="moreOpen = false"
    >
      <template #extra="{ go }">
        <div class="mb-4 overflow-hidden rounded-card border border-border-2 bg-paper">
          <button
            class="tap-press flex w-full items-center gap-3 px-4 py-[14px] text-left"
            type="button"
            @click="go('/demo/kontakt')"
          >
            <span class="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
              <i
                aria-hidden="true"
                class="pi pi-envelope"
              />
            </span>
            <span class="flex-1 text-[15.5px] font-semibold text-text">Kontakt Ådalen</span>
            <i
              aria-hidden="true"
              class="pi pi-chevron-right text-sm text-text-3"
            />
          </button>
        </div>
      </template>
    </MoreScreen>
  </div>
</template>
