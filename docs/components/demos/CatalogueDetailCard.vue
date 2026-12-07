<script setup lang="ts">
import { DetailCard, DetailStatusBadge } from "@aadalen/ui";
</script>

<template>
  <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
    <DetailCard highlighted>
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[13px] text-text-3">
            7. des · Ole Hansen
          </p>
          <p class="font-semibold text-text">
            Periodisk service 6 000 timer
          </p>
        </div>
        <DetailStatusBadge
          label="Pågår"
          tone="info"
        />
      </div>
    </DetailCard>
    <DetailCard>
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[13px] text-text-3">
            14. okt · Kari Lund
          </p>
          <p class="font-semibold text-text">
            Bytte av gaffelkjede
          </p>
        </div>
        <DetailStatusBadge
          label="Fullført"
          tone="ok"
        />
      </div>
    </DetailCard>
  </ul>
</template>
