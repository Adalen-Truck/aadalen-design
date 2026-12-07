<script setup lang="ts">
/**
 * One card per app in profil/apps.json, with the files `pnpm icons` made for
 * it: the round icon (tabs, bookmarks), the maskable one cropped as a home
 * screen crops it, and the favicon in a browser tab with a «Page — App» title.
 */
import registry from "../../../profil/apps.json";
import tokens from "../../../profil/tokens.json";

const round = import.meta.glob<string>("../../../icons/*/icon-192.png", { eager: true, import: "default" });
const maskable = import.meta.glob<string>("../../../icons/*/icon-maskable-192.png", { eager: true, import: "default" });
const favicon = import.meta.glob<string>("../../../icons/*/favicon-96x96.png", { eager: true, import: "default" });
const icon = (files: Record<string, string>, id: string) => Object.entries(files).find(([path]) => path.includes(`/icons/${id}/`))?.[1];

/** A page each app's tab could be showing (README, «App identity»). */
const EXAMPLE_PAGE: Record<string, string> = {
    "portal": "Ordre 40213",
    "utleie": "Maskiner",
    "trygg-jobb": "Avvik",
    "handbok": "Selge langtidsleie",
    "film-studio": "Filmer",
    "design": "Colours"
};

type Colour = { hex: string };
const palette = tokens.color as Record<string, Colour>;
/** A colour name in tokens.json, or a hex as is (as scripts/build-icons.mjs reads it). */
const colour = (name: string) => (name.startsWith("#") ? { label: name.toUpperCase(), hex: name } : { label: name.replace(/[A-Z]/g, c => ` ${c.toLowerCase()}`), hex: palette[name]?.hex ?? name });

type App = { name: string; shortName: string; url: string; audience: string; ground: string; glyph: string; groundNote?: string };
const apps = Object.entries(registry.apps as Record<string, App>).map(([id, app]) => ({
    id,
    ...app,
    host: app.url.replace(/^https:\/\//, ""),
    ground: colour(app.ground),
    glyph: colour(app.glyph),
    round: icon(round, id),
    maskable: icon(maskable, id),
    favicon: icon(favicon, id),
    tab: `${EXAMPLE_PAGE[id] ?? "Side"} — ${app.name}`
}));
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-3">
    <article
      v-for="app in apps"
      :key="app.id"
      class="flex flex-col overflow-hidden rounded-card border border-border bg-paper"
    >
      <div class="flex items-center gap-4 border-b border-border bg-canvas px-4 py-4">
        <img
          :alt="`${app.name}, round icon`"
          class="size-14"
          :src="app.round"
        >
        <img
          :alt="`${app.name}, home-screen icon`"
          class="size-14 rounded-[22%] shadow-sm"
          :src="app.maskable"
        >
        <span class="ml-auto self-start rounded-control border border-border bg-paper px-2 py-0.5 text-xs text-text-2">{{ app.audience }}</span>
      </div>

      <div class="bg-sunken px-3 pt-2">
        <div class="flex max-w-full items-center gap-2 rounded-t-control bg-paper px-3 py-2">
          <img
            alt=""
            class="size-4 shrink-0"
            :src="app.favicon"
          >
          <span class="truncate text-xs text-text">{{ app.tab }}</span>
          <i
            aria-hidden="true"
            class="pi pi-times ml-auto shrink-0 text-[10px] text-text-3"
          />
        </div>
      </div>

      <dl class="flex flex-col gap-1.5 p-4 text-sm">
        <div class="flex items-baseline justify-between gap-3">
          <dt class="text-h4 font-display">
            {{ app.name }}
          </dt>
          <dd class="font-mono text-xs text-text-3">
            {{ app.id }}
          </dd>
        </div>
        <div
          v-if="app.shortName !== app.name"
          class="flex gap-2"
        >
          <dt class="text-text-3">
            Short name
          </dt>
          <dd>{{ app.shortName }}</dd>
        </div>
        <div>
          <dt class="sr-only">
            Address
          </dt>
          <dd>
            <a
              class="text-accent underline decoration-accent/35 underline-offset-2 hover:decoration-current"
              :href="app.url"
              rel="noopener"
              target="_blank"
            >{{ app.host }}</a>
          </dd>
        </div>
        <div class="flex items-center gap-2">
          <dt class="text-text-3">
            Ground
          </dt>
          <dd class="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              class="size-3.5 rounded-full border border-border"
              :style="{ background: app.ground.hex }"
            />
            {{ app.ground.label }}, {{ app.glyph.label }} Å
          </dd>
        </div>
      </dl>
      <p
        v-if="app.groundNote"
        class="-mt-2 px-4 pb-4 text-xs leading-snug text-text-3"
      >
        {{ app.groundNote }}
      </p>
    </article>
  </div>
</template>
