<script setup lang="ts">
import {
    DetailStatusBadge, ListRowCard, ListRowDate, ListRowFigure, ListRowGroup, ListRowIcon, ListRowItem, ListRowThumb
} from "@aadalen/ui";

import forklift from "./ListsForklift.svg";
import scissorLift from "./ListsScissorLift.svg";
</script>

<template>
  <div class="grid gap-6">
    <!-- A picture, landscape: where the photo is how the thing is chosen. -->
    <ListRowGroup
      :count="2"
      heading="Brukte maskiner til salgs"
    >
      <ListRowItem>
        <ListRowCard
          chip="Motvektstruck"
          meta="2018 · 7 420 timer · Trondheim"
          reference="BM-0318"
          title="Linde H25T"
          to="/markedsplass/0318"
        >
          <template #lead>
            <ListRowThumb
              shape="landscape"
              :src="forklift"
            />
          </template>
          <template #figures>
            <ListRowFigure
              emphasis="lead"
              label="Pris eks. mva."
              value="189 000 kr"
              width="lg"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
      <ListRowItem>
        <ListRowCard
          chip="Sakselift"
          meta="2020 · 655 timer · Orkanger"
          reference="BM-0322"
          title="Genie GS-1932"
          to="/markedsplass/0322"
        >
          <template #lead>
            <ListRowThumb
              shape="landscape"
              :src="scissorLift"
            />
          </template>
          <template #figures>
            <ListRowFigure
              emphasis="lead"
              label="Pris eks. mva."
              value="74 500 kr"
              width="lg"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>

    <!-- A date: a list read by when. -->
    <ListRowGroup
      :count="2"
      heading="Servicebesøk"
    >
      <ListRowItem>
        <ListRowCard
          meta="Bygg & Anlegg AS · Heggstadmoen 12, Heimdal"
          reference="AO-31330"
          title="Årlig kontroll, Linde H25T"
          to="/service/31330"
        >
          <template #lead>
            <ListRowDate
              day="14"
              month="des"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              icon="pi pi-calendar"
              label="Planlagt"
              tone="info"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
      <ListRowItem>
        <ListRowCard
          meta="Fosen Betong AS · Industriveien 4, Rissa"
          reference="AO-31352"
          title="Lekkasje hydraulikk, Manitou MT 1440"
          to="/service/31352"
        >
          <template #lead>
            <ListRowDate
              day="16"
              month="des"
            />
          </template>
          <template #status>
            <DetailStatusBadge
              label="Venter på deler"
              tone="warn"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>

    <!-- An icon: a thing without a picture. -->
    <ListRowGroup
      :count="2"
      heading="Lokasjoner"
    >
      <ListRowItem>
        <ListRowCard
          meta="Heggstadmoen 12, 7080 Heimdal"
          title="Lager Trondheim"
          to="/lokasjoner/trondheim"
        >
          <template #lead>
            <ListRowIcon icon="pi pi-warehouse" />
          </template>
          <template #figures>
            <ListRowFigure
              label="Maskiner"
              value="38"
              width="xs"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
      <ListRowItem>
        <ListRowCard
          meta="Grønøra 8, 7300 Orkanger"
          title="Byggeplass Grønøra"
          to="/lokasjoner/gronora"
        >
          <template #lead>
            <ListRowIcon icon="pi pi-map-marker" />
          </template>
          <template #figures>
            <ListRowFigure
              label="Maskiner"
              value="6"
              width="xs"
            />
          </template>
        </ListRowCard>
      </ListRowItem>
    </ListRowGroup>
  </div>
</template>
