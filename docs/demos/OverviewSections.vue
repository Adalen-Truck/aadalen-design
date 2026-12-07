<script setup lang="ts">
const doors = [
    {
        title: "Brand",
        for: "For anyone making something with Ådalen's name on it",
        text: "The colours with their codes, the logo and how to place it, the typefaces, and every file to download.",
        icon: "pi pi-palette",
        links: [
            { label: "Colours", href: "/profile/colours.html" },
            { label: "Logo", href: "/profile/logo.html" },
            { label: "Typography", href: "/profile/typography.html" },
            { label: "Downloads", href: "/profile/downloads.html" }
        ]
    },
    {
        title: "Build",
        for: "For developers of Ådalen's apps",
        text: "Every part of the kit running live, when to use it, and the code: lists, tables, forms, record pages, the phone.",
        icon: "pi pi-code",
        links: [
            { label: "All components", href: "/components/index.html" },
            { label: "Getting started", href: "/foundations/install.html" },
            { label: "A list page", href: "/patterns/list-page.html" },
            { label: "A record page", href: "/patterns/record-page.html" }
        ]
    }
];
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <section
      v-for="door in doors"
      :key="door.title"
      class="surface-quiet flex flex-col gap-4 p-6"
    >
      <div class="flex items-start gap-4">
        <span class="flex size-12 shrink-0 items-center justify-center rounded-card bg-accent-soft text-accent">
          <i
            aria-hidden="true"
            class="text-xl"
            :class="door.icon"
          />
        </span>
        <div class="flex flex-col gap-1">
          <h2 class="text-h2 text-text">
            {{ door.title }}
          </h2>
          <p class="text-caption font-semibold uppercase tracking-wider text-text-3">
            {{ door.for }}
          </p>
        </div>
      </div>
      <p class="text-body text-text-2">
        {{ door.text }}
      </p>
      <nav
        :aria-label="door.title"
        class="mt-auto flex flex-wrap gap-2"
      >
        <a
          v-for="link in door.links"
          :key="link.href"
          class="nav-chip text-text"
          :href="link.href"
        >{{ link.label }}<i
          aria-hidden="true"
          class="pi pi-arrow-right text-[10px] text-text-3"
        /></a>
      </nav>
    </section>
  </div>
</template>
