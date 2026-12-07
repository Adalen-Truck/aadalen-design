<script setup lang="ts">
import { DetailPageLayout, DetailSection, ListRowSkeleton } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-col px-4 py-6 md:px-6 lg:px-8">
    <!-- `title` is ignored while loading: no stand-in name that then changes. -->
    <DetailPageLayout
      back-label="Ordrer"
      loading
      :loading-actions="2"
      title=""
    >
      <DetailSection title="Ordrelinjer">
        <ul class="grid grid-cols-[minmax(0,1fr)] gap-2">
          <ListRowSkeleton :count="3" />
        </ul>
      </DetailSection>
    </DetailPageLayout>
  </div>
</template>
