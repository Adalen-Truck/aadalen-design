import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueShellApp from "../demos/CatalogueShellApp.vue";
import CatalogueShellBell from "../demos/CatalogueShellBell.vue";
import CatalogueShellCrumbs from "../demos/CatalogueShellCrumbs.vue";
import CatalogueShellPage from "../demos/CatalogueShellPage.vue";
import CatalogueShellProfile from "../demos/CatalogueShellProfile.vue";
import CatalogueShellSidebar from "../demos/CatalogueShellSidebar.vue";

export default [
    { name: "AppShellLayout", what: "The frame around every page: the dark menu on the left, the bar along the top.", href: "/components/shell.html#app-frame", group: "Page frame", preview: CatalogueShellApp, scale: 0.5 },
    { name: "SidebarMenu", what: "The app's menu, in sections, with counts and folding groups.", href: "/components/shell.html#sidebar-menu", group: "Page frame", preview: CatalogueShellSidebar, scale: 0.6 },
    { name: "TopbarCrumbs", what: "The trail in the top bar that leads back up to the parent pages.", href: "/components/shell.html#breadcrumbs", group: "Page frame", preview: CatalogueShellCrumbs, scale: 0.55 },
    { name: "PageLayout", what: "The head of a list or form page: title, a line under it, the page's buttons.", href: "/components/shell.html#page-header", group: "Page frame", preview: CatalogueShellPage, scale: 0.5 },
    { name: "NavProfilePopover", what: "Who is signed in, their own pages, and «Logg ut».", href: "/components/shell.html#profile-and-notifications", group: "Page frame", preview: CatalogueShellProfile, scale: 0.6 },
    { name: "NavNotificationsPopover", what: "The bell: what has happened since the reader last looked.", href: "/components/shell.html#profile-and-notifications", group: "Page frame", preview: CatalogueShellBell, scale: 0.5 }
] satisfies CatalogueEntry[];
