<script setup lang="ts">
const sections = [
    { href: "/profile/colours.html", icon: "pi pi-palette", title: "Profile", text: "The colours, the faces and the logo from Ådalen's profile manual, and each app's own icon and name." },
    { href: "/foundations/tokens.html", icon: "pi pi-sliders-h", title: "Foundations", text: "The tokens every screen is drawn with, how an app installs the kit, and the OpenVue controls as the preset styles them." },
    { href: "/components/lists.html", icon: "pi pi-th-large", title: "Components", text: "Every part of the kit running live: the shell, lists, filters, the table, record pages, forms, feedback, the phone." },
    { href: "/patterns/list-page.html", icon: "pi pi-clone", title: "Patterns", text: "Whole screens put together from the parts, the way the portal builds them, region by region." }
];
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <a
      v-for="section in sections"
      :key="section.href"
      class="surface-quiet is-interactive flex gap-4 p-5"
      :href="section.href"
    >
      <span class="flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent">
        <i
          aria-hidden="true"
          :class="section.icon"
        />
      </span>
      <span class="flex flex-col gap-1">
        <span class="text-h4 text-text">{{ section.title }}</span>
        <span class="text-caption text-text-2">{{ section.text }}</span>
      </span>
    </a>
  </div>
</template>
