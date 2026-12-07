import type { SidebarMenuItem } from "../../../src/types/sidebar-menu";

/** The site's menu: a separator is a section's heading (SidebarMenu). Paths end in .html (config.ts, cleanUrls). */
export const NAV: SidebarMenuItem[] = [
    { label: "Overview", route: "/index.html", icon: "pi pi-home" },

    { label: "Profile", separator: true },
    { label: "Colours", route: "/profile/colours.html", icon: "pi pi-palette" },
    { label: "Typography", route: "/profile/typography.html", icon: "pi pi-pencil" },
    { label: "Logo", route: "/profile/logo.html", icon: "pi pi-star" },
    { label: "App identity", route: "/profile/apps.html", icon: "pi pi-th-large" },

    { label: "Foundations", separator: true },
    { label: "Tokens", route: "/foundations/tokens.html", icon: "pi pi-sliders-h" },
    { label: "Getting started", route: "/foundations/install.html", icon: "pi pi-download" },
    { label: "OpenVue controls", route: "/foundations/controls.html", icon: "pi pi-check-square" },

    { label: "Components", separator: true },
    { label: "App shell", route: "/components/shell.html", icon: "pi pi-window-maximize" },
    { label: "Lists", route: "/components/lists.html", icon: "pi pi-list" },
    { label: "Filters and search", route: "/components/filters.html", icon: "pi pi-filter" },
    { label: "Data table", route: "/components/data-table.html", icon: "pi pi-table" },
    { label: "Detail pages", route: "/components/detail.html", icon: "pi pi-file" },
    { label: "Forms and dialogs", route: "/components/forms.html", icon: "pi pi-pencil" },
    { label: "Feedback", route: "/components/feedback.html", icon: "pi pi-info-circle" },
    { label: "Mobile", route: "/components/mobile.html", icon: "pi pi-mobile" },

    { label: "Patterns", separator: true },
    { label: "A list page", route: "/patterns/list-page.html", icon: "pi pi-bars" },
    { label: "A record page", route: "/patterns/record-page.html", icon: "pi pi-id-card" }
];
