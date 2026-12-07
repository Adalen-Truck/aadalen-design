<script setup lang="ts">
/**
 * The same page on a phone, spelled out. In the app nobody writes this:
 * PageLayout's `sticky-mobile-title` draws the bar from the page's own title,
 * search, actions and `#filters`, and the shell draws the dock. The frame
 * here is a phone's width while the window is not, and those parts decide by
 * the window, so the demo puts the phone's parts together itself.
 */
import Button from "openvue/button";

import {
    ActiveFilterChips, BottomTabBar, DetailStatusBadge, EmptyState, FilterChips, HighlightText, ListPager,
    ListRowCard, ListRowDate, ListRowFigure, ListRowGroup, MobileListHeader, notifyInfo, type TabItem
} from "@aadalen/ui";

import { RECORD_PAGE, STATUS, usePatternServiceList } from "./PatternServiceData";

const {
    search, status, site, page, statusOptions, matches, totalPages, groups, activeChips, hasFilters,
    resetFilters, clearNoMatch
} = usePatternServiceList();

const tabs: TabItem[] = [
    { key: "home", label: "Dashbord", icon: "pi pi-home" },
    { key: "orders", label: "Ordrer", icon: "pi pi-box" },
    { key: "service", label: "Service", icon: "pi pi-list-check" },
    { key: "machines", label: "Maskiner", icon: "pi pi-truck" }
];
</script>

<template>
  <!-- The phone's screen: it scrolls under the sticky bar, and the content
       ends clear of the dock. The padding is the app's content padding, which
       the bar bleeds over; inside the scroller, so the bar sticks to its top. -->
  <div class="h-[720px] overflow-y-auto bg-canvas">
    <div class="px-4 pt-6 pb-(--tab-bar-clearance)">
      <MobileListHeader
        class="-mx-4 -mt-6"
        :search="search"
        search-placeholder="Søk ordrenr., maskin eller serienummer"
        searchable
        title="Service"
        @update:search="search = $event"
      >
        <template #actions>
          <Button
            aria-label="Bestill service"
            icon="pi pi-calendar-plus"
            rounded
            @click="notifyInfo('Her åpner portalen bestillingen.')"
          />
        </template>
        <!-- Pinned with the title: a filter that has scrolled away makes a
           filtered list look like a short one. On a phone the chips become a
           strip that scrolls sideways by themselves; the classes only make
           them do it here, in a window that is not a phone. -->
        <template #chips>
          <FilterChips
            v-model="status"
            class="-mx-4 flex-nowrap! overflow-x-auto px-4"
            :options="statusOptions"
          />
        </template>
      </MobileListHeader>

      <div class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 pt-4">
        <ActiveFilterChips
          :chips="activeChips"
          reset-label="Nullstill filtre"
          @remove="site = null"
          @reset="resetFilters"
        />

        <EmptyState
          v-if="matches.length === 0"
          :action-label="hasFilters ? 'Nullstill filtre' : 'Tøm søket'"
          title="Ingen serviceoppdrag passer søket eller filtrene."
          variant="quiet"
          @action="clearNoMatch"
        />

        <template v-else>
          <!-- The same cards as on the desktop: narrow, they fold by themselves. -->
          <ListRowGroup
            v-for="group in groups"
            :key="group.key"
            :count="group.rows.length"
            :heading="group.label"
          >
            <li
              v-for="order in group.rows"
              :key="order.number"
              class="min-w-0"
            >
              <ListRowCard
                :chip="order.type"
                :to="RECORD_PAGE"
              >
                <template #lead>
                  <ListRowDate
                    :day="order.day"
                    :month="order.month"
                  />
                </template>
                <template #eyebrow>
                  <HighlightText
                    :query="search"
                    :text="`Ordre ${order.number}`"
                  />
                </template>
                <template #title>
                  <HighlightText
                    :query="search"
                    :text="order.machine"
                  />
                </template>
                <template #meta>
                  <HighlightText
                    :query="search"
                    :text="`${order.serial} · ${order.site}`"
                  />
                </template>
                <template #figures>
                  <ListRowFigure
                    label="Kostnad"
                    :value="order.cost"
                  />
                </template>
                <template #status>
                  <DetailStatusBadge
                    :icon="STATUS[order.status].icon"
                    :label="STATUS[order.status].label"
                    :tone="STATUS[order.status].tone"
                  />
                </template>
              </ListRowCard>
            </li>
          </ListRowGroup>

          <ListPager
            v-if="totalPages > 1"
            v-model:page="page"
            aria-label="Paginering"
            :label="`Side ${page} av ${totalPages}`"
            next-label="Neste side"
            previous-label="Forrige side"
            :total-pages="totalPages"
          />
        </template>
      </div>
    </div>

    <!-- The footer of a top-level page: the app shell's dock. -->
    <BottomTabBar
      active-key="service"
      :items="tabs"
    />
  </div>
</template>
