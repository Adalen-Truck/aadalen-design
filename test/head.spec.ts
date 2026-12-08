import { describe, expect, it } from "vitest";

import { aadalenApp, aadalenHead, appFiles, headTags, manifestJson, transformAppHtml } from "../vite.js";

const BARE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body><div id="app"></div></body>
</html>`;

describe("aadalenHead", () => {
    it("writes the app's lang, name and head into index.html", () => {
        const html = transformAppHtml(BARE, "utleie");
        expect(html).toContain("<html lang=\"nb\">");
        expect(html).toContain("<title>Utleiepark</title>");
        expect(html).toMatch(/<link rel="icon" href="\/icons\/favicon\.ico\?v=[0-9a-f]{8}" sizes="48x48">/);
        expect(html).toContain("<meta name=\"apple-mobile-web-app-title\" content=\"Utleiepark\">");
        expect(html).toContain("<meta name=\"robots\" content=\"noindex, nofollow\">");
        expect(html).toContain("<meta property=\"og:image\" content=\"https://utleie.aadalen.cloud/icons/og-image.png\">");
    });

    it("adds lang to an <html> that has none", () => {
        expect(transformAppHtml(BARE.replace(" lang=\"en\"", ""), "portal")).toContain("<html lang=\"nb\">");
    });

    it("lets a customer app be indexed", () => {
        expect(headTags("portal").some(([, attrs]) => attrs.name === "robots")).toBe(false);
        expect(appFiles("portal").has("robots.txt")).toBe(false);
        expect(appFiles("trygg-jobb").get("robots.txt")?.toString()).toContain("Disallow: /");
    });

    it("refuses an index.html that writes its own title or icon", () => {
        const withTitle = BARE.replace("</head>", "<title>Mine</title></head>");
        const withIcon = BARE.replace("</head>", "<link rel=\"icon\" href=\"/x.png\" /></head>");
        expect(() => transformAppHtml(withTitle, "utleie")).toThrow(/<title>/);
        expect(() => transformAppHtml(withIcon, "utleie")).toThrow(/icon/);
    });

    it("leaves out link previews when asked, and adds a dark theme colour", () => {
        const tags = headTags("handbok", { openGraph: false, themeColors: { dark: "#1b1b1f" } });
        expect(tags.some(([, attrs]) => attrs.property?.startsWith("og:"))).toBe(false);
        expect(tags.filter(([, attrs]) => attrs.name === "theme-color").map(([, attrs]) => attrs.media))
            .toEqual(["(prefers-color-scheme: light)", "(prefers-color-scheme: dark)"]);
        expect(tags.find(([, attrs]) => attrs.name === "color-scheme")?.[1].content).toBe("light dark");
    });

    it("declares an app without a dark scheme light only, so no browser darkens it on its own", () => {
        const tags = headTags("trygg-jobb");
        expect(tags.find(([, attrs]) => attrs.name === "color-scheme")?.[1].content).toBe("only light");
    });

    it("builds a manifest with the app's names and both kinds of icon", () => {
        const manifest = JSON.parse(manifestJson("trygg-jobb", { base: "/app/" }));
        expect(manifest).toMatchObject({ name: "TryggJobb · Ådalen", short_name: "TryggJobb", start_url: "/app/", lang: "nb", display: "standalone" });
        expect(manifest.icons.map((icon: { purpose: string }) => icon.purpose)).toEqual(["any", "any", "maskable", "maskable"]);
        expect(manifest.icons[0].src).toMatch(/^\/app\/icons\/icon-192\.png\?v=/);
    });

    it("emits the icons, the manifest and robots.txt", () => {
        const plugin = aadalenHead("film-studio") as unknown as {
            configResolved: (config: { base: string; publicDir: string }) => void
            generateBundle: (this: { emitFile: (file: { fileName: string }) => void }) => void
        };
        plugin.configResolved({ base: "/", publicDir: "/nowhere" });
        const emitted: string[] = [];
        plugin.generateBundle.call({ emitFile: file => emitted.push(file.fileName) });
        expect(emitted).toEqual(expect.arrayContaining(["icons/favicon.ico", "icons/og-image.png", "manifest.webmanifest", "robots.txt"]));
    });

    it("resolves its own files when a component imports one (Vue turns <img src> into an import)", () => {
        const plugin = aadalenHead("portal") as unknown as {
            configResolved: (config: { base: string; publicDir: string }) => void
            resolveId: (source: string) => string | null
            load: (id: string) => string | null
        };
        plugin.configResolved({ base: "/", publicDir: "/nowhere" });
        const id = plugin.resolveId("/icons/apple-touch-icon.png");
        expect(id).toBeTruthy();
        expect(plugin.load(id!)).toBe("export default \"/icons/apple-touch-icon.png\";");
        expect(plugin.resolveId("/icons/elsewhere.png")).toBeNull();
    });

    it("names the apps there are when one is misspelt", () => {
        expect(() => aadalenApp("utleiepark")).toThrow(/there are: portal, utleie/);
    });
});
