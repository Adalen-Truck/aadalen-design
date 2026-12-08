<script setup lang="ts">
import { onMounted, onServerPrefetch, ref, watch } from "vue";
import { useData, useRoute as usePage, useRouter as usePager } from "vitepress";
import { useRouter } from "vue-router";

import { AppShellLayout, ConfirmHost, NotificationsHost, PageLayout, SidebarMenu } from "@aadalen/ui";

import pkg from "../../../package.json";
import logo from "../../../logo/aadalen-pille.svg";
import { NAV, NAV_ROUTES } from "./nav";
import SiteSearch from "./SiteSearch.vue";

const { frontmatter, page } = useData();
const vpRoute = usePage();
const vpRouter = usePager();
const kitRouter = useRouter();
const sidebarOpen = ref(false);

// VitePress owns the address; the kit's router follows it, so the sidebar
// marks the page you are on. SSR waits for it, so the first paint is right.
const pagePath = (path: string) => (path.endsWith("/") ? `${path}index.html` : path);
const follow = (path: string) => {
    const target = pagePath(path);
    return kitRouter.currentRoute.value.path === target ? Promise.resolve() : kitRouter.replace(target).then(() => undefined);
};
onServerPrefetch(() => follow(vpRoute.path));
watch(() => vpRoute.path, path => { void follow(path); }, { immediate: true });

// A kit link clicked (the sidebar, a crumb, a demo): a VitePress navigation.
kitRouter.afterEach(to => {
    if (to.path !== pagePath(vpRoute.path) && NAV_ROUTES.includes(to.path)) void vpRouter.go(to.fullPath);
});

// VitePress's copy buttons belong to its default theme: the site wires its own.
onMounted(() => {
    document.addEventListener("click", event => {
        const button = (event.target as HTMLElement).closest("button.copy");
        const code = button?.parentElement?.querySelector("pre code");
        if (!button || !code) return;
        void navigator.clipboard.writeText(code.textContent ?? "").then(() => {
            button.classList.add("copied");
            setTimeout(() => button.classList.remove("copied"), 1500);
        });
    });
});
</script>

<template>
  <AppShellLayout
    v-model:sidebar-open="sidebarOpen"
    mode="ink"
  >
    <template #brand="{ mode }">
      <a
        class="flex items-center gap-2.5"
        href="/index.html"
      >
        <img
          alt="Ådalen"
          class="h-9 w-auto"
          :src="logo"
        >
        <span
          class="font-display text-base font-semibold tracking-tight"
          :class="mode === 'ink' ? 'text-white/85' : 'text-text'"
        >Design</span>
      </a>
    </template>
    <template #start-actions>
      <SiteSearch />
    </template>
    <template #end-actions>
      <span class="nav-chip text-text-2 tabular-nums">@aadalen/ui {{ pkg.version }}</span>
      <a
        class="nav-chip text-text-2"
        href="https://github.com/Adalen-Truck/aadalen-design"
        rel="noopener"
        target="_blank"
      >
        <i
          aria-hidden="true"
          class="pi pi-github text-[14px]"
        />
        <span class="mobile:hidden">GitHub</span>
      </a>
    </template>
    <template #sidebar="{ mode, close }">
      <SidebarMenu
        active-match="path"
        :menu-items="NAV"
        :mode="mode"
        :on-item-click="close"
      />
    </template>

    <PageLayout
      v-if="!page.isNotFound"
      :subtitle="frontmatter.description"
      :title="frontmatter.title ?? page.title"
    >
      <article class="doc">
        <Content />
      </article>
    </PageLayout>
    <PageLayout
      v-else
      title="Not here"
    >
      <article class="doc">
        <p>There is no page at this address. <a href="/index.html">Back to the overview</a>.</p>
      </article>
    </PageLayout>
    <ClientOnly>
      <NotificationsHost />
      <ConfirmHost />
    </ClientOnly>
  </AppShellLayout>
</template>
