<script setup lang="ts">
/**
 * The icons where people see them: a browser with one tab per app, each
 * titled «Page — App» (README «App identity»), and a phone's home screen with
 * the home-screen icons cropped as a phone crops them.
 */
import registry from "../../../profil/apps.json";
import tokens from "../../../profil/tokens.json";

const favicon = import.meta.glob<string>("../../../icons/*/favicon-96x96.png", { eager: true, import: "default" });
const maskable = import.meta.glob<string>("../../../icons/*/icon-maskable-192.png", { eager: true, import: "default" });
const file = (files: Record<string, string>, id: string, name: string) => files[`../../../icons/${id}/${name}`];

/** A page each app's tab could be showing. */
const PAGE: Record<string, string> = {
    "portal": "Ordre 40213",
    "utleie": "Maskiner",
    "trygg-jobb": "Avvik",
    "handbok": "Selge langtidsleie",
    "film-studio": "Filmer",
    "design": "Colours"
};

const apps = Object.entries(registry.apps).map(([id, app]) => ({
    id,
    shortName: app.shortName,
    host: app.url.replace(/^https:\/\//, ""),
    title: `${PAGE[id] ?? "Side"} — ${app.name}`,
    favicon: file(favicon, id, "favicon-96x96.png"),
    home: file(maskable, id, "icon-maskable-192.png")
}));
const active = apps[1] ?? apps[0];

const wallpaper = `linear-gradient(160deg, ${tokens.color.petrol.hex}, ${tokens.color.graphite.hex})`;
</script>

<template>
  <div class="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
    <figure class="flex min-w-0 flex-col gap-2">
      <div class="overflow-hidden rounded-card border border-border bg-paper shadow-card">
        <div class="flex items-end gap-1 bg-sunken px-2 pt-2">
          <div
            v-for="(app, index) in apps"
            :key="app.id"
            class="min-w-0 flex-1 items-center gap-2 rounded-t-control px-2.5 py-2"
            :class="[app.id === active?.id ? 'bg-paper' : '', index < 3 ? 'flex' : 'hidden md:flex']"
          >
            <img
              alt=""
              class="size-4 shrink-0"
              :src="app.favicon"
            >
            <span class="truncate text-xs text-text">{{ app.title }}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 border-b border-border px-3 py-2">
          <i
            aria-hidden="true"
            class="pi pi-lock text-[11px] text-text-3"
          />
          <span class="truncate rounded-full bg-sunken px-3 py-1 text-xs text-text-2">{{ active?.host }}</span>
        </div>
        <div class="flex h-24 flex-col gap-2 p-4">
          <span class="h-3 w-40 rounded-full bg-sunken" />
          <span class="h-2.5 w-64 max-w-full rounded-full bg-sunken" />
          <span class="h-2.5 w-52 max-w-full rounded-full bg-sunken" />
        </div>
      </div>
      <figcaption class="text-caption text-text-3">
        In a browser: the page first, then the app. A narrow tab still shows the page.
      </figcaption>
    </figure>

    <figure class="flex flex-col items-center gap-2">
      <div class="w-60 overflow-hidden rounded-[2.25rem] border-[7px] border-ink shadow-hero">
        <div
          class="flex flex-col gap-5 px-4 pb-8 pt-3"
          :style="{ background: wallpaper }"
        >
          <div class="flex justify-between text-[11px] font-semibold text-white">
            <span class="tabular-nums">09:41</span>
            <span class="flex gap-1">
              <i
                aria-hidden="true"
                class="pi pi-wifi text-[10px]"
              />
            </span>
          </div>
          <div class="grid grid-cols-3 gap-x-3 gap-y-4">
            <div
              v-for="app in apps"
              :key="app.id"
              class="flex min-w-0 flex-col items-center gap-1"
            >
              <img
                :alt="app.shortName"
                class="size-12 rounded-[22%]"
                :src="app.home"
              >
              <span class="w-full truncate text-center text-[10px] text-white">{{ app.shortName }}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption class="text-caption text-text-3">
        On a phone's home screen.
      </figcaption>
    </figure>
  </div>
</template>
