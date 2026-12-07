import type { Plugin } from "vite";

/** Every bare module the kit's source imports, except vue itself. */
export declare const AADALEN_UI_IMPORTS: string[];

/** Vite `optimizeDeps` for an app that imports @aadalen/ui (see vite.js). */
export declare const aadalenUiOptimizeDeps: {
    exclude: string[]
    include: string[]
};

/** An app's entry in profil/apps.json. */
export interface AadalenApp {
    repo: string
    /** In the tab, after the page: «Ordre 40213 — Ådalen». */
    name: string
    /** Under the home-screen icon; 12 characters at most. */
    shortName: string
    /** The installed app's name and og:site_name. */
    fullName: string
    description: string
    lang: string
    audience: "customer" | "internal"
    /** Production origin, for absolute og:image URLs. */
    url: string
    /** A colour name in profil/tokens.json, or a hex explained in `groundNote`. */
    ground: string
    groundNote?: string
    glyph: string
}

export type HeadTag = [string, Record<string, string>];

export interface AadalenHeadOptions {
    /** Defaults to the apps' canvas; `dark` adds a dark-scheme colour. */
    themeColors?: { light?: string; dark?: string }
    /** false leaves out the link-preview tags (a site behind a sign-in proxy). */
    openGraph?: boolean
    /** Overrides the app's production origin in og:image. */
    origin?: string
}

export declare const AADALEN_APPS: Record<string, AadalenApp>;
export declare const APP_ICON_FILES: string[];
export declare const TITLE_SEPARATOR: string;
export declare function aadalenApp (id: string): AadalenApp;
export declare function headTags (id: string, options?: AadalenHeadOptions & { base?: string }): HeadTag[];
export declare function manifestJson (id: string, options?: { base?: string; themeColor?: string }): string;
export declare function appFiles (id: string, options?: { base?: string; themeColor?: string; publicDir?: string }): Map<string, Uint8Array>;
export declare function assertHeadUnowned (html: string): void;
export declare function transformAppHtml (html: string, id: string, options?: AadalenHeadOptions & { base?: string }): string;

/**
 * The Vite plugin: <html lang>, <title> and the head tags in index.html, and
 * the icons, manifest and robots.txt served and emitted. `html: false` for a
 * site without index.html (VitePress: use `headTags()` for its `head`).
 */
export declare function aadalenHead (id: string, options?: AadalenHeadOptions & { html?: boolean }): Plugin;
