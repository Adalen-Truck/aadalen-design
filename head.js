// An Ådalen app's <head>, icons, web manifest and robots.txt, from its entry in
// profil/apps.json. One source, so the apps cannot drift apart:
//
//   // vite.config.ts
//   import { aadalenHead } from "@aadalen/ui/vite";
//   export default defineConfig({ plugins: [vue(), aadalenHead("utleie")] });
//
// The plugin
// - sets <html lang> and <title> (the app's name; the router adds the page),
// - adds the description, theme colour, icons, manifest link, home-screen
//   name, `noindex` for an internal app, and the Open Graph tags a link
//   preview in Teams reads,
// - serves and emits icons/<file>, manifest.webmanifest and (internal apps)
//   robots.txt.
// It fails the build when index.html still carries its own <title>, icon,
// manifest, theme colour or description: the head has one author.
//
// VitePress has no index.html: use `headTags()` for `head` in its config, and
// the plugin with `{ html: false }` for the files.
//
// Plain JavaScript, like vite.js, so a config file can import it without a
// TypeScript loader.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = new URL("./", import.meta.url);
const registry = JSON.parse(readFileSync(new URL("profil/apps.json", packageRoot), "utf8"));

/** The files under icons/<app>/, as the app serves them under `<base>icons/`. */
export const APP_ICON_FILES = [
    "favicon.ico",
    "favicon-96x96.png",
    "icon-192.png",
    "icon-512.png",
    "apple-touch-icon.png",
    "icon-maskable-192.png",
    "icon-maskable-512.png",
    "og-image.png"
];

/** Every app in profil/apps.json, by id. */
export const AADALEN_APPS = registry.apps;

/** The tab's separator between the page and the app: «Ordre 40213 — Ådalen». */
export const TITLE_SEPARATOR = " — ";

/** An app's entry, or an error naming the ones there are. */
export function aadalenApp (id) {
    const app = registry.apps[id];
    if (!app) throw new Error(`@aadalen/ui: no app "${id}" in profil/apps.json (there are: ${Object.keys(registry.apps).join(", ")})`);
    return app;
}

function iconPath (id, file) {
    return fileURLToPath(new URL(`icons/${id}/${file}`, packageRoot));
}

const shortHash = bytes => createHash("sha256").update(bytes).digest("hex").slice(0, 8);

const withSlash = base => (base.endsWith("/") ? base : `${base}/`);

/** The web manifest of an app, as JSON text. */
export function manifestJson (id, { base = "/", themeColor = registry.themeColor } = {}) {
    const app = aadalenApp(id);
    const root = withSlash(base);
    const icon = (file, size, purpose) => ({
        src: `${root}icons/${file}?v=${shortHash(readFileSync(iconPath(id, file)))}`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose
    });
    return `${JSON.stringify({
        id: root,
        name: app.fullName,
        short_name: app.shortName,
        description: app.description,
        lang: app.lang,
        start_url: root,
        scope: root,
        display: "standalone",
        theme_color: themeColor,
        background_color: themeColor,
        icons: [
            icon("icon-192.png", 192, "any"),
            icon("icon-512.png", 512, "any"),
            icon("icon-maskable-192.png", 192, "maskable"),
            icon("icon-maskable-512.png", 512, "maskable")
        ]
    }, null, 2)}\n`;
}

const ROBOTS_INTERNAL = "# An internal Ådalen app: nothing here is for a search engine.\nUser-agent: *\nDisallow: /\n";

/**
 * The head tags of an app, without <title>, as `[tag, attributes]` pairs: the
 * shape VitePress's `head` takes. `themeColors.dark` adds a dark-scheme
 * colour; `openGraph: false` leaves out the link-preview tags (a site behind a
 * sign-in proxy, where a crawler only ever sees the sign-in page).
 */
export function headTags (id, { base = "/", themeColors = {}, openGraph = true, origin } = {}) {
    const app = aadalenApp(id);
    const root = withSlash(base);
    const href = file => `${root}icons/${file}?v=${shortHash(readFileSync(iconPath(id, file)))}`;
    const light = themeColors.light ?? registry.themeColor;
    const tags = [
        ["meta", { name: "description", content: app.description }],
        // Light only unless the app has a dark scheme of its own: without it a
        // browser's automatic dark theme recolours the page.
        ["meta", { name: "color-scheme", content: themeColors.dark ? "light dark" : "only light" }],
        ...(themeColors.dark
            ? [
                ["meta", { name: "theme-color", content: light, media: "(prefers-color-scheme: light)" }],
                ["meta", { name: "theme-color", content: themeColors.dark, media: "(prefers-color-scheme: dark)" }]
            ]
            : [["meta", { name: "theme-color", content: light }]]),
        ["link", { rel: "icon", href: href("favicon.ico"), sizes: "48x48" }],
        ["link", { rel: "icon", type: "image/png", sizes: "96x96", href: href("favicon-96x96.png") }],
        ["link", { rel: "apple-touch-icon", sizes: "180x180", href: href("apple-touch-icon.png") }],
        ["link", { rel: "manifest", href: `${root}manifest.webmanifest?v=${shortHash(manifestJson(id, { base, themeColor: light }))}` }],
        ["meta", { name: "application-name", content: app.shortName }],
        ["meta", { name: "apple-mobile-web-app-title", content: app.shortName }]
    ];
    if (app.audience !== "customer") tags.push(["meta", { name: "robots", content: "noindex, nofollow" }]);
    if (openGraph) {
        const site = (origin ?? app.url).replace(/\/$/, "");
        tags.push(
            ["meta", { property: "og:type", content: "website" }],
            ["meta", { property: "og:site_name", content: app.fullName }],
            ["meta", { property: "og:title", content: app.name }],
            ["meta", { property: "og:description", content: app.description }],
            ["meta", { property: "og:image", content: `${site}${root}icons/og-image.png` }],
            ["meta", { property: "og:image:width", content: "1200" }],
            ["meta", { property: "og:image:height", content: "630" }],
            ["meta", { property: "og:locale", content: app.lang === "nb" ? "nb_NO" : app.lang }]
        );
    }
    return tags;
}

/** What index.html must not carry itself, with the reason a build fails on it. */
const OWNED = [
    [/<title[\s>]/i, "<title>"],
    [/<link[^>]+rel=["'](?:shortcut )?icon["']/i, "an icon <link>"],
    [/<link[^>]+rel=["']apple-touch-icon["']/i, "an apple-touch-icon <link>"],
    [/<link[^>]+rel=["']manifest["']/i, "a manifest <link>"],
    [/<meta[^>]+name=["']theme-color["']/i, "a theme-color <meta>"],
    [/<meta[^>]+name=["']description["']/i, "a description <meta>"],
    [/<meta[^>]+name=["']apple-mobile-web-app-title["']/i, "an apple-mobile-web-app-title <meta>"]
];

/** Throws when index.html writes part of the head the plugin owns. */
export function assertHeadUnowned (html) {
    const found = OWNED.filter(([pattern]) => pattern.test(html)).map(([, what]) => what);
    if (found.length) {
        throw new Error(`aadalenHead: index.html carries ${found.join(", ")}. Remove it: the head comes from profil/apps.json in @aadalen/ui.`);
    }
}

/** index.html with the app's lang, title and head tags. */
export function transformAppHtml (html, id, options = {}) {
    assertHeadUnowned(html);
    const app = aadalenApp(id);
    const withLang = /<html\b[^>]*\blang=/i.test(html)
        ? html.replace(/(<html\b[^>]*\blang=)(["'])[^"']*\2/i, `$1"${app.lang}"`)
        : html.replace(/<html\b/i, `<html lang="${app.lang}"`);
    const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;");
    const lines = [
        `<title>${escape(app.name)}</title>`,
        ...headTags(id, options).map(([tag, attrs]) =>
            `<${tag} ${Object.entries(attrs).map(([key, value]) => `${key}="${escape(value)}"`).join(" ")}>`)
    ];
    return withLang.replace(/<\/head>/i, `    ${lines.join("\n    ")}\n  </head>`);
}

/** The files the plugin serves and emits, by path under the app's base. */
export function appFiles (id, { base = "/", themeColor, publicDir } = {}) {
    const app = aadalenApp(id);
    const files = new Map(APP_ICON_FILES.map(file => [`icons/${file}`, readFileSync(iconPath(id, file))]));
    files.set("manifest.webmanifest", Buffer.from(manifestJson(id, { base, themeColor })));
    const ownRobots = publicDir && existsSync(join(publicDir, "robots.txt"));
    if (app.audience !== "customer" && !ownRobots) files.set("robots.txt", Buffer.from(ROBOTS_INTERNAL));
    return files;
}

/** A file of the plugin's, imported from a component: its URL, as for a file in public/. */
const VIRTUAL = "\0aadalen-head:";

const CONTENT_TYPES = {
    ".ico": "image/x-icon",
    ".png": "image/png",
    ".webmanifest": "application/manifest+json",
    ".txt": "text/plain; charset=utf-8"
};

/**
 * The Vite plugin. Options: `html: false` for a site with no index.html
 * (VitePress, which takes `headTags()`); `themeColors`, `openGraph` and
 * `origin` as for `headTags()`.
 */
export function aadalenHead (id, options = {}) {
    aadalenApp(id);
    let base = "/";
    let files = new Map();
    const plugin = {
        name: "aadalen-head",
        configResolved (config) {
            base = withSlash(config.base || "/");
            files = appFiles(id, { base, themeColor: options.themeColors?.light, publicDir: config.publicDir });
        },
        configureServer (server) {
            server.middlewares.use((req, res, next) => {
                const path = (req.url ?? "").split("?")[0];
                if (!path.startsWith(base)) return next();
                const bytes = files.get(path.slice(base.length));
                if (!bytes) return next();
                const ext = path.slice(path.lastIndexOf("."));
                res.setHeader("Content-Type", CONTENT_TYPES[ext] ?? "application/octet-stream");
                res.end(bytes);
            });
        },
        // `<img src="/icons/apple-touch-icon.png">` in a component: Vue makes
        // it an import, which must find the file although it is not in public/.
        resolveId (source) {
            const path = source.split("?")[0];
            if (path.startsWith(base) && files.has(path.slice(base.length))) return `${VIRTUAL}${path}`;
            return null;
        },
        load (id) {
            if (id.startsWith(VIRTUAL)) return `export default ${JSON.stringify(id.slice(VIRTUAL.length))};`;
            return null;
        },
        generateBundle () {
            for (const [fileName, source] of files) this.emitFile({ type: "asset", fileName, source });
        }
    };
    if (options.html !== false) {
        plugin.transformIndexHtml = { order: "pre", handler: html => transformAppHtml(html, id, { ...options, base }) };
    }
    return plugin;
}
