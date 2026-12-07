<script setup lang="ts">
/** The four status pairs from theme.css, each shown as it is used: the tint, its text, and the mark beside neutral text. */
import { useTokenHex } from "./useTokenHex";

const STATUSES = [
    { id: "ok", sample: "Godkjent", line: "Service utført 4. desember", tint: "bg-status-ok-bg text-status-ok-fg", mark: "bg-status-ok-mark" },
    { id: "warn", sample: "Venter på signatur", line: "Leieavtalen er ikke signert", tint: "bg-status-warn-bg text-status-warn-fg", mark: "bg-status-warn-mark" },
    { id: "info", sample: "Til service", line: "Hentes på verkstedet torsdag", tint: "bg-status-info-bg text-status-info-fg", mark: "bg-status-info-mark" },
    { id: "danger", sample: "Feilet", line: "Betalingen ble avvist", tint: "bg-status-danger-bg text-status-danger-fg", mark: "bg-status-danger-mark" }
] as const;

const PARTS = ["fg", "bg", "mark"] as const;

const hex = useTokenHex(() => STATUSES.flatMap(status => PARTS.map(part => `status-${status.id}-${part}`)));
</script>

<template>
  <div class="not-doc grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-3">
    <div
      v-for="status in STATUSES"
      :key="status.id"
      class="flex flex-col gap-3 rounded-card border border-border bg-paper p-3"
    >
      <span
        class="self-start rounded-control px-2.5 py-1 text-sm font-semibold"
        :class="status.tint"
      >{{ status.sample }}</span>
      <span class="flex items-center gap-2 text-sm text-text">
        <span
          aria-hidden="true"
          class="size-2.5 shrink-0 rounded-full"
          :class="status.mark"
        />
        {{ status.line }}
      </span>
      <dl class="mt-1 flex flex-col gap-0.5 border-t border-border pt-2 text-xs">
        <div
          v-for="part in PARTS"
          :key="part"
          class="flex justify-between gap-2"
        >
          <dt class="font-mono text-text-2">
            status-{{ status.id }}-{{ part }}
          </dt>
          <dd class="font-mono text-text-3">
            {{ hex[`status-${status.id}-${part}`] }}
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>
