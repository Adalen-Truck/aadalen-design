<script setup lang="ts">
import apps from "../../profil/apps.json";

const icons = import.meta.glob<string>("../../icons/*/icon-192.png", { eager: true, import: "default" });
const iconOf = (id: string) => icons[`../../icons/${id}/icon-192.png`];
</script>

<template>
  <div class="flex flex-wrap gap-x-6 gap-y-4">
    <a
      v-for="(app, id) in apps.apps"
      :key="id"
      class="group flex w-24 flex-col items-center gap-2 text-center"
      href="/profile/apps.html"
    >
      <img
        alt=""
        class="size-14 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
        :src="iconOf(id)"
      >
      <span class="text-caption font-semibold text-text">{{ app.shortName }}</span>
    </a>
  </div>
</template>
