// What a Vite app needs to load @aadalen/ui, for its vite.config.ts (and a
// Vitest browser config):
//
//   import { aadalenUiOptimizeDeps } from "@aadalen/ui/vite";
//   export default defineConfig({ optimizeDeps: aadalenUiOptimizeDeps, … });
//
// or merged into an app's own lists. Plain JavaScript, so a config file can
// import it from node_modules without a TypeScript loader.
//
// - `exclude`: the package is .vue and .ts source, which the dependency
//   pre-bundler cannot read; the app's own plugins compile it.
// - `include`: Vite's import scan does not enter an excluded package, so the
//   modules the kit imports would only be found when a page first loads one.
//   Vite then re-bundles and reloads the page, which in a Vitest browser run
//   fails every test file already loading. Listing them up front avoids it.
//   test/vite.spec.ts fails when a kit import is missing here.

/** Every bare module src/ imports, except vue itself. */
export const AADALEN_UI_IMPORTS = [
    "@openvue/themes",
    "@openvue/themes/aura",
    "@tanstack/vue-table",
    "openvue/button",
    "openvue/dialog",
    "openvue/iconfield",
    "openvue/inputicon",
    "openvue/inputtext",
    "openvue/menu",
    "openvue/message",
    "openvue/overlaybadge",
    "openvue/popover",
    "openvue/select",
    "openvue/skeleton",
    "openvue/toast",
    "openvue/toolbar",
    "openvue/usetoast",
    "vue-router"
];

export const aadalenUiOptimizeDeps = {
    exclude: ["@aadalen/ui"],
    include: [...AADALEN_UI_IMPORTS]
};

// The app's head, icons and manifest from profil/apps.json (head.js).
export {
    AADALEN_APPS,
    APP_ICON_FILES,
    TITLE_SEPARATOR,
    aadalenApp,
    aadalenHead,
    appFiles,
    assertHeadUnowned,
    headTags,
    manifestJson,
    transformAppHtml
} from "./head.js";
