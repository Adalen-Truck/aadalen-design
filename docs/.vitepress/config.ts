// The design site: the profile, the tokens and the kit, shown with the kit
// itself. VitePress for the pages (the handbook's convention for a docs site),
// with a theme of our own built from @aadalen/ui's app shell rather than
// VitePress's default theme, whose global styles would restyle the very
// components the site shows.
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitepress";

import { aadalenHead, headTags } from "../../head.js";

const root = (path: string) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

export default defineConfig({
    lang: "en",
    title: "Ådalen design",
    titleTemplate: ":title — Ådalen design",
    description: "Ådalen's design system: the profile, the tokens and the Vue kit, with every part shown working.",
    // oauth2-proxy serves the files as they are (the handbook's note): links end in .html.
    cleanUrls: false,
    // The writers' guide for the site itself, not a page of it.
    srcExclude: ["WRITING.md"],
    lastUpdated: false,
    head: headTags("design", { openGraph: false }),
    markdown: {
        theme: "github-light",
        lineNumbers: false
    },
    vite: {
        plugins: [tailwindcss(), aadalenHead("design", { html: false })],
        resolve: {
            // The demos import the kit by its package name, as an app does.
            alias: [
                { find: /^@aadalen\/ui$/, replacement: root("src/index.ts") },
                { find: /^@aadalen\/ui\/preset$/, replacement: root("src/preset.ts") },
                { find: /^@aadalen\/ui\/search$/, replacement: root("src/search.ts") },
                { find: /^@aadalen\/ui\/title$/, replacement: root("src/document-title.ts") },
                { find: /^@aadalen\/ui\/notifications$/, replacement: root("src/notifications/notifications.ts") },
                { find: /^@aadalen\/ui\/theme\.css$/, replacement: root("src/styles/theme.css") },
                { find: /^@aadalen\/ui\/(profil|logo|icons)\/(.*)$/, replacement: root("$1/$2") }
            ]
        },
        ssr: {
            // Source packages and CSS-importing ones: let Vite transform them.
            noExternal: ["openvue", "@openvue/themes", "@openvue/core", "@tanstack/vue-table"]
        },
        server: { fs: { allow: [root("")] } },
        // One bundle for the whole kit is expected: the site shows all of it.
        build: { chunkSizeWarningLimit: 2000 }
    }
});
