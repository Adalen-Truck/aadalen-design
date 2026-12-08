import type { SidebarMenuItem } from "../../../src/types/sidebar-menu";

/**
 * The site's menu, for its two readers: Brand (marketing and developers: the
 * profile, ready to copy and download) and Build (developers: the kit). A
 * separator is a section's heading (SidebarMenu). Paths end in .html
 * (config.ts, cleanUrls).
 */
export const NAV: SidebarMenuItem[] = [
    { label: "Start", route: "/index.html", icon: "pi pi-home" },

    { label: "Brand", separator: true },
    { label: "Colours", route: "/profile/colours.html", icon: "pi pi-palette" },
    { label: "Logo", route: "/profile/logo.html", icon: "pi pi-star" },
    { label: "Typography", route: "/profile/typography.html", icon: "pi pi-pencil" },
    { label: "App icons", route: "/profile/apps.html", icon: "pi pi-th-large" },
    { label: "Downloads", route: "/profile/downloads.html", icon: "pi pi-download" },

    { label: "Build", separator: true },
    { label: "Getting started", route: "/foundations/install.html", icon: "pi pi-play" },
    { label: "All components", route: "/components/index.html", icon: "pi pi-objects-column" },
    { label: "Tokens", route: "/foundations/tokens.html", icon: "pi pi-sliders-h" },
    { label: "Buttons and fields", route: "/foundations/controls.html", icon: "pi pi-check-square" },
    { label: "Tables, photos and progress", route: "/foundations/display.html", icon: "pi pi-images" },
    {
        label: "Components",
        icon: "pi pi-box",
        children: [
            { label: "App frame", route: "/components/shell.html" },
            { label: "Lists", route: "/components/lists.html" },
            { label: "Filters and search", route: "/components/filters.html" },
            { label: "Tables", route: "/components/data-table.html" },
            { label: "Record pages", route: "/components/detail.html" },
            { label: "Forms and dialogs", route: "/components/forms.html" },
            { label: "Feedback", route: "/components/feedback.html" },
            { label: "Loading states", route: "/components/loading.html" },
            { label: "Phone", route: "/components/mobile.html" }
        ]
    },
    {
        label: "Whole screens",
        icon: "pi pi-clone",
        children: [
            { label: "A list page", route: "/patterns/list-page.html" },
            { label: "A record page", route: "/patterns/record-page.html" }
        ]
    }
];

/** Every page route in the menu, groups' children included. */
export const NAV_ROUTES = NAV.flatMap(item => [item, ...(item.children ?? [])]).map(item => item.route).filter((route): route is string => Boolean(route));
