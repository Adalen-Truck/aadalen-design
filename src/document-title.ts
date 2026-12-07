import { toValue, watchEffect, type MaybeRefOrGetter } from "vue";
import type { RouteLocationNormalized, Router, RouteRecordRaw } from "vue-router";

/**
 * The browser tab's title, the same way in every Ådalen app:
 *
 *   «Ordre 40213 — Ådalen»          a record: its own name first
 *   «Ordre — Ådalen»                a page: the route's title
 *   «Ådalen»                        no title (index.html says the same)
 *   «[dev] Ordre — Ådalen»          on a dev.* host or the local dev server
 *
 * The most specific part comes first because a narrow tab cuts from the right.
 * The app's name is its `name` in profil/apps.json, which `aadalenHead()` also
 * writes into index.html.
 */

/** Between the page and the app. */
export const TITLE_SEPARATOR = " — ";

/** In front of every title outside production, so a dev tab is never mistaken for the live app. */
export const DEV_TITLE_PREFIX = "[dev] ";

/** A dev host: the Dokploy Development environments (dev.*) and the local dev server. */
export function isDevHost (hostname: string = globalThis.location?.hostname ?? ""): boolean {
    return hostname.startsWith("dev.") || hostname === "localhost" || hostname === "127.0.0.1";
}

export function formatDocumentTitle (page: string | null | undefined, appName: string, dev = false): string {
    const text = page?.trim();
    const title = text ? `${text}${TITLE_SEPARATOR}${appName}` : appName;
    return dev ? `${DEV_TITLE_PREFIX}${title}` : title;
}

/** Reads a route's page title. The default takes the nearest matched record's `meta.title`. */
export type RouteTitle = (route: Pick<RouteLocationNormalized, "matched">) => string | null | undefined;

/** The nearest matched record's `meta[key]` that is a non-empty string, through `translate` (an i18n key, or the text itself). */
export function routeMetaTitle (key = "title", translate: (value: string) => string = value => value): RouteTitle {
    return route => {
        for (let i = route.matched.length - 1; i >= 0; i--) {
            const value = route.matched[i]?.meta?.[key];
            if (typeof value === "string" && value.length > 0) return translate(value);
        }
        return undefined;
    };
}

export interface DocumentTitleOptions {
    /** The app's `name` in profil/apps.json. */
    appName: string
    /** How a route names its page; defaults to `meta.title`. */
    title?: RouteTitle
    /** Defaults to `isDevHost()`. */
    dev?: boolean
}

const state: { appName: string; dev: boolean; title: RouteTitle; router?: Router } = {
    appName: "",
    dev: false,
    title: routeMetaTitle()
};

function setTitle (page: string | null | undefined): void {
    if (typeof document !== "undefined") document.title = formatDocumentTitle(page, state.appName, state.dev);
}

/**
 * Sets the tab's title after every navigation, and marks a dev host `noindex`.
 * Call once, where the router is made. Returns `refresh`, for when the title
 * changes without a navigation (the portal's language switch).
 */
export function installDocumentTitle (router: Router, options: DocumentTitleOptions): () => void {
    state.appName = options.appName;
    state.dev = options.dev ?? isDevHost();
    state.title = options.title ?? routeMetaTitle();
    state.router = router;
    if (state.dev && typeof document !== "undefined" && !document.querySelector("meta[name=robots]")) {
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex, nofollow";
        document.head.append(robots);
    }
    router.afterEach((to, _from, failure) => {
        if (!failure) setTitle(state.title(to));
    });
    const refresh = () => setTitle(state.title(router.currentRoute.value));
    refresh();
    return refresh;
}

/**
 * A record page's own title, once it has one: `useDocumentTitle(() => order.value && \`Ordre ${order.value.number}\`)`.
 * Until then, and for a falsy value, the route's title stands.
 */
export function useDocumentTitle (title: MaybeRefOrGetter<string | null | undefined | false>): void {
    watchEffect(() => {
        const page = toValue(title);
        if (page) setTitle(page);
    });
}

/**
 * The routes that would leave a tab with only the app's name: every leaf that
 * shows a page, with no title on itself or an ancestor. For an app's test:
 * `expect(untitledRoutes(routes)).toEqual([])`. `isTitled` reads a record's
 * own meta; the default asks for a non-empty `meta.title`.
 */
export function untitledRoutes (
    routes: readonly RouteRecordRaw[],
    isTitled: (record: RouteRecordRaw) => boolean = record => typeof record.meta?.title === "string" && record.meta.title.length > 0
): string[] {
    const missing: string[] = [];
    const walk = (records: readonly RouteRecordRaw[], parent: string, inherited: boolean) => {
        for (const record of records) {
            const path = record.path.startsWith("/") ? record.path : `${parent.replace(/\/$/, "")}/${record.path}`;
            const titled = inherited || isTitled(record);
            if (record.children?.length) walk(record.children, path, titled);
            else if (!("redirect" in record && record.redirect) && !titled) missing.push(path);
        }
    };
    walk(routes, "", false);
    return missing;
}
