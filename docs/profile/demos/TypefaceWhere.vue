<script setup lang="ts">
/**
 * The four typefaces of the profile (tokens.json `font`), each set in itself
 * with where it goes. Montserrat and Avenir Next are served by this site
 * (Avenir only when it has the files); Calibri and Helvetica Neue are shown
 * in the reader's own copy, if the computer has one.
 */
import { onMounted, ref } from "vue";

/** null until checked; false when this copy of the site has no Avenir files. */
const avenir = ref<boolean | null>(null);

onMounted(async () => {
    try {
        avenir.value = (await document.fonts.load("16px \"Aadalen Avenir\"")).length > 0;
    } catch {
        avenir.value = false;
    }
});

const FACES = [
    {
        name: "Montserrat",
        family: "Montserrat, sans-serif",
        where: "Presentations, posters, signs, vehicles, ads, social media, headings in print",
        note: "Free, from Google Fonts",
        href: "https://fonts.google.com/specimen/Montserrat"
    },
    {
        name: "Calibri",
        family: "Calibri, Carlito, sans-serif",
        where: "Body text in Word, Excel and Outlook, when Montserrat is not installed",
        note: "Shown here in your computer's Calibri, if it has one"
    },
    {
        name: "Avenir Next",
        family: "\"Aadalen Avenir\", \"Avenir Next\", sans-serif",
        where: "aadalen.no and the apps",
        note: "Licensed: ask IT before installing it"
    },
    {
        name: "Helvetica Neue",
        family: "\"Helvetica Neue\", Helvetica, Arial, sans-serif",
        where: "The e-mail signature",
        note: "Shown here in your computer's Helvetica Neue, if it has one"
    }
];
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2">
    <article
      v-for="face in FACES"
      :key="face.name"
      class="flex flex-col gap-3 rounded-card border border-border bg-paper p-5"
    >
      <div
        class="flex flex-col gap-1 text-text"
        :style="{ fontFamily: face.family }"
      >
        <span class="text-[2.25rem] font-bold leading-none tracking-tight">Aa Åå</span>
        <span class="text-[1.375rem] font-semibold leading-tight">{{ face.name }}</span>
        <span class="text-[0.9375rem] leading-normal text-text-2">Maskinen er klar for henting fra mandag.</span>
      </div>
      <div class="mt-auto flex flex-col gap-1 border-t border-border pt-3 text-sm">
        <span class="text-text"><strong class="font-semibold">For:</strong> {{ face.where }}</span>
        <a
          v-if="face.href"
          class="self-start text-accent-strong underline decoration-accent/35 underline-offset-2 hover:decoration-current"
          :href="face.href"
          rel="noopener"
          target="_blank"
        >{{ face.note }}</a>
        <span
          v-else
          class="text-caption text-text-3"
        >{{ face.note }}</span>
        <span
          v-if="face.name === 'Avenir Next' && avenir === false"
          class="mt-1 self-start rounded-control bg-status-warn-bg px-2.5 py-1 text-xs text-status-warn-fg"
        >This copy of the site has no Avenir files: the sample is Montserrat.</span>
      </div>
    </article>
  </div>
</template>
