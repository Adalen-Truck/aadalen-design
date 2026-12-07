// The site's theme: no VitePress default theme, only the kit. The pages run
// inside the portal's own shell (AppShellLayout + SidebarMenu), with OpenVue
// set up exactly as an app sets it up.
import OpenVue from "openvue/config";
import ConfirmationService from "openvue/confirmationservice";
import Ripple from "openvue/ripple";
import ToastService from "openvue/toastservice";
import type { Theme } from "vitepress";
import { createMemoryHistory, createRouter } from "vue-router";

import { UI_LABELS } from "@aadalen/ui";
import LisaPreset, { lisaThemeOptions } from "@aadalen/ui/preset";

import Demo from "./Demo.vue";
import { NB_UI_LABELS } from "./labels";
import Layout from "./Layout.vue";
import Swatch from "./Swatch.vue";

import "./style.css";
import "@openvue/openicons/primeicons.css";

/**
 * The kit's links are vue-router links, and its sidebar reads the route. The
 * site's pages are VitePress's, so a vue-router on a memory history stands in:
 * the layout keeps it on VitePress's page, and a click on one of its links
 * becomes a VitePress navigation (Layout.vue).
 */
export function createKitRouter () {
    return createRouter({
        history: createMemoryHistory(),
        routes: [{ path: "/:path(.*)*", name: "page", component: { render: () => null } }]
    });
}

export default {
    Layout,
    enhanceApp ({ app }) {
        app.use(OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } });
        app.use(ToastService);
        app.use(ConfirmationService);
        // The sidebar uses v-ripple; an app registers it (the portal through its auto-import resolver).
        app.directive("ripple", Ripple);
        app.use(createKitRouter());
        app.provide(UI_LABELS, NB_UI_LABELS);
        app.component("Demo", Demo);
        app.component("Swatch", Swatch);
    }
} satisfies Theme;
