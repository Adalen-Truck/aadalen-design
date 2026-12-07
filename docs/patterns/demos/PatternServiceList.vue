<script setup lang="ts">
import Button from "openvue/button";
import Select from "openvue/select";

import {
    ActiveFilterChips, DetailStatusBadge, EmptyState, FilterChips, HighlightText, ListPager, ListRowCard,
    ListRowDate, ListRowFigure, ListRowGroup, ListToolbar, notifyInfo, PageLayout
} from "@aadalen/ui";

import PatternFrame from "./PatternFrame.vue";
import { RECORD_PAGE, SITES, STATUS, usePatternServiceList } from "./PatternServiceData";

const {
    search, status, site, page, statusOptions, matches, totalPages, groups, activeChips, hasFilters,
    resetFilters, clearNoMatch
} = usePatternServiceList();

const siteOptions = [{ label: "Alle steder", value: null }, ...SITES.map(name => ({ label: name, value: name }))];

function bookService (): void {
    notifyInfo("Her åpner portalen bestillingen.");
}
</script>

<template>
  <PatternFrame active-tab="service">
    <!-- The page renders its own desktop toolbar (count, a select), so the
         shell's search row is off; the phone's sticky bar keeps its search. -->
    <PageLayout
      :desktop-search="false"
      :search="search"
      search-placeholder="Søk ordrenr., maskin eller serienummer"
      sticky-mobile-title
      title="Service"
      @update:search="search = $event"
    >
      <!-- It explains the page rather than reporting on it: desktop only. -->
      <template #subtitle>
        <p class="text-sm text-text-2 mobile:hidden">
          Planlagte og utførte serviceoppdrag på maskinene deres
        </p>
      </template>

      <!-- A labelled button on desktop; a round one beside the search on a phone. -->
      <template #actions>
        <span class="mobile:hidden">
          <Button
            icon="pi pi-calendar-plus"
            label="Bestill service"
            @click="bookService"
          />
        </span>
        <span class="hidden mobile:inline-flex">
          <Button
            aria-label="Bestill service"
            icon="pi pi-calendar-plus"
            rounded
            @click="bookService"
          />
        </span>
      </template>

      <!-- The phone's sticky bar carries the chips; the desktop has them in the toolbar. -->
      <template #filters>
        <FilterChips
          v-model="status"
          :options="statusOptions"
        />
      </template>

      <div class="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
        <ListToolbar
          class="mobile:hidden"
          :count="`${matches.length} oppdrag`"
          :search="search"
          search-placeholder="Søk ordrenr., maskin eller serienummer"
          @update:search="search = $event"
        >
          <FilterChips
            v-model="status"
            :options="statusOptions"
          />
          <Select
            v-model="site"
            aria-label="Sted"
            class="w-44"
            option-label="label"
            option-value="value"
            :options="siteOptions"
          />
        </ListToolbar>

        <ActiveFilterChips
          :chips="activeChips"
          reset-label="Nullstill filtre"
          @remove="site = null"
          @reset="resetFilters"
        />

        <!-- Nothing matches: one quiet line and the way out, never a dead end. -->
        <EmptyState
          v-if="matches.length === 0"
          :action-label="hasFilters ? 'Nullstill filtre' : 'Tøm søket'"
          title="Ingen serviceoppdrag passer søket eller filtrene."
          variant="quiet"
          @action="clearNoMatch"
        />

        <template v-else>
          <!-- Every card carries the same cost column and status, so the
               columns line up down the list and every card folds alike. -->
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
            :label="`Side ${page} av ${totalPages} (${matches.length} totalt)`"
            next-label="Neste side"
            previous-label="Forrige side"
            :total-pages="totalPages"
          />
        </template>
      </div>
    </PageLayout>
  </PatternFrame>
</template>
