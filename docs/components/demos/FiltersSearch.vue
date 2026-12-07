<script setup lang="ts">
import IconField from "openvue/iconfield";
import InputIcon from "openvue/inputicon";
import InputText from "openvue/inputtext";
import { computed, ref } from "vue";

import { highlightSegments, matchesSearch, searchWords } from "@aadalen/ui";

const rows = [
    { number: "AO-31330", customer: "Bygg & Anlegg AS", place: "Heimdal", machine: "Linde H25T" },
    { number: "AO-31352", customer: "Fosen Betong AS", place: "Rissa", machine: "Manitou MT 1440" },
    { number: "AO-31361", customer: "Trøndelag Elektro AS", place: "Orkanger", machine: "Genie GS-1932" },
    { number: "AO-3129", customer: "Bygg & Anlegg AS", place: "Orkanger", machine: "JLG 450AJ" }
];

const query = ref("bygg orkanger");
const words = computed(() => searchWords(query.value));
const fields = (row: typeof rows[number]) => [row.number, row.customer, row.place, row.machine];
</script>

<template>
  <div class="grid gap-4">
    <IconField class="max-w-[28rem]">
      <InputIcon class="pi pi-search" />
      <InputText
        v-model="query"
        aria-label="Søk i serviceordrer"
        class="w-full"
        placeholder="Prøv «ao-313», «linde, heimdal» …"
      />
    </IconField>

    <p class="flex flex-wrap items-center gap-2 text-sm text-text-2">
      <code class="font-mono text-[13px]">searchWords()</code>
      <span
        v-for="word in words"
        :key="word"
        class="rounded-control bg-sunken px-2 py-0.5 font-mono text-[13px] text-text"
      >{{ word }}</span>
      <span
        v-if="words.length === 0"
        class="text-text-3"
      >[] — an empty term matches everything</span>
    </p>

    <div class="overflow-x-auto rounded-card border border-border bg-paper">
      <table class="w-full text-left text-sm">
        <thead class="text-xs text-text-3">
          <tr class="border-b border-border">
            <th class="px-3 py-2 font-semibold">
              <code class="font-mono">matchesSearch()</code>
            </th>
            <th class="px-3 py-2 font-semibold">
              Ordre
            </th>
            <th class="px-3 py-2 font-semibold">
              Kunde
            </th>
            <th class="px-3 py-2 font-semibold">
              Sted
            </th>
            <th class="px-3 py-2 font-semibold">
              Maskin
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in rows"
            :key="row.number"
            class="border-b border-border last:border-0"
            :class="matchesSearch(fields(row), query) ? '' : 'text-text-3'"
          >
            <td class="px-3 py-2">
              <i
                :aria-label="matchesSearch(fields(row), query) ? 'Treff' : 'Ikke treff'"
                class="pi text-xs"
                :class="matchesSearch(fields(row), query) ? 'pi-check text-status-ok-fg' : 'pi-times text-text-3'"
              />
            </td>
            <!-- highlightSegments() cut each field into runs; a matching run is a <mark>. -->
            <td
              v-for="(field, i) in fields(row)"
              :key="i"
              class="px-3 py-2 whitespace-nowrap"
              :class="i === 0 ? 'font-mono text-[13px]' : ''"
            >
              <template
                v-for="(seg, j) in highlightSegments(field, query)"
                :key="j"
              >
                <mark
                  v-if="seg.match"
                  class="rounded-sm bg-status-warn-bg text-status-warn-fg"
                >{{ seg.text }}</mark>
                <span v-else>{{ seg.text }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
