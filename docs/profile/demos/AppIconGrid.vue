<script setup lang="ts">
/**
 * Every app in profil/apps.json with its icon (icons/<id>/, made by
 * `pnpm icons`), what it is, and its colour. The line under each name
 * says in English what the app's own description says in Norwegian.
 */
import registry from "../../../profil/apps.json";

const icons = import.meta.glob<string>("../../../icons/*/icon-512.png", { eager: true, import: "default" });
const iconOf = (id: string) => icons[`../../../icons/${id}/icon-512.png`];

const WHAT: Record<string, string> = {
    "portal": "The customer portal: their machines, orders, service, documents and agreements.",
    "utleie": "Ådalen Utleie's rental fleet: machines, on and off, insurance and financing.",
    "trygg-jobb": "Internal control: routines, checklists, deviations, actions and absence.",
    "handbok": "The staff handbook: how things are done at Ådalen, role by role.",
    "film-studio": "Videos for the handbook, made from a description.",
    "design": "This site: the profile and the apps' building blocks."
};

/** Colour names in tokens.json, in words; a hex is the apps' own colour. */
const COLOUR: Record<string, string> = {
    "red": "red",
    "orange": "orange",
    "graphite": "graphite",
    "lightGrey": "light grey",
    "white": "white",
    "#12505F": "petrol"
};
const colour = (name: string) => COLOUR[name] ?? name;

const apps = Object.entries(registry.apps).map(([id, app]) => ({
    id,
    name: app.name,
    what: WHAT[id] ?? app.description,
    audience: app.audience === "customer" ? "For customers" : "For staff",
    ground: app.glyph === "white" ? `Å on ${colour(app.ground)}` : `${colour(app.glyph)} Å on ${colour(app.ground)}`,
    icon: iconOf(id)
}));
</script>

<template>
  <div class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
    <figure
      v-for="app in apps"
      :key="app.id"
      class="flex min-w-0 flex-col items-center gap-2 text-center"
    >
      <img
        :alt="`${app.name}, app icon`"
        class="size-20 drop-shadow-sm"
        :src="app.icon"
      >
      <figcaption class="flex flex-col items-center gap-1">
        <span class="text-h4 font-display text-text">{{ app.name }}</span>
        <span class="text-caption leading-snug text-text-2">{{ app.what }}</span>
        <span class="text-caption text-text-3">{{ app.audience }} · {{ app.ground }}</span>
      </figcaption>
    </figure>
  </div>
</template>
