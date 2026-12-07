import { afterEach, describe, expect, it, vi } from "vitest";
import { createMemoryHistory, createRouter, type RouteRecordRaw } from "vue-router";

import {
    formatDocumentTitle,
    installDocumentTitle,
    isDevHost,
    routeMetaTitle,
    untitledRoutes
} from "../src/document-title";

const Page = { render: () => null };

describe("formatDocumentTitle", () => {
    it("puts the page first and the app last", () => {
        expect(formatDocumentTitle("Ordre 40213", "Ådalen")).toBe("Ordre 40213 — Ådalen");
        expect(formatDocumentTitle(undefined, "Ådalen")).toBe("Ådalen");
        expect(formatDocumentTitle("  ", "Ådalen")).toBe("Ådalen");
    });

    it("marks a dev environment in front, where a narrow tab still shows it", () => {
        expect(formatDocumentTitle("Ordre", "Ådalen", true)).toBe("[dev] Ordre — Ådalen");
    });
});

describe("isDevHost", () => {
    it("knows the Dokploy dev hosts and the local server", () => {
        expect(isDevHost("dev.utleie.aadalen.cloud")).toBe(true);
        expect(isDevHost("localhost")).toBe(true);
        expect(isDevHost("utleie.aadalen.cloud")).toBe(false);
        expect(isDevHost("portal.aadalen.no")).toBe(false);
    });
});

describe("routeMetaTitle", () => {
    it("takes the nearest titled record, through the translator", () => {
        const read = routeMetaTitle("tittel", key => `nav.${key}`);
        const matched = [{ meta: { tittel: "avvik" } }, { meta: {} }] as never;
        expect(read({ matched })).toBe("nav.avvik");
    });
});

describe("installDocumentTitle", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("titles the tab after each navigation", async () => {
        const head: unknown[] = [];
        const doc = { title: "", head: { append: (el: unknown) => head.push(el) }, querySelector: () => null, createElement: () => ({}) };
        vi.stubGlobal("document", doc);
        const router = createRouter({
            history: createMemoryHistory(),
            routes: [
                { path: "/", component: Page },
                { path: "/ordre", component: Page, meta: { title: "Ordre" } }
            ]
        });
        installDocumentTitle(router, { appName: "Ådalen", dev: true });
        await router.push("/ordre");
        expect(doc.title).toBe("[dev] Ordre — Ådalen");
        expect(head).toEqual([{ name: "robots", content: "noindex, nofollow" }]);
        await router.push("/");
        expect(doc.title).toBe("[dev] Ådalen");
    });
});

describe("untitledRoutes", () => {
    it("finds the pages that would show only the app's name", () => {
        const routes: RouteRecordRaw[] = [
            { path: "/logg-inn", component: Page, meta: { title: "Logg inn" } },
            { path: "/", component: Page, children: [
                { path: "", component: Page, meta: { title: "Oversikt" } },
                { path: "ordre/:id", component: Page }
            ] },
            { path: "/innstillinger", component: Page, meta: { title: "Innstillinger" }, children: [
                { path: "profil", component: Page }
            ] },
            { path: "/gammel", redirect: "/" }
        ];
        expect(untitledRoutes(routes)).toEqual(["/ordre/:id"]);
    });

    it("reads another meta key when told", () => {
        const routes: RouteRecordRaw[] = [{ path: "/avvik", component: Page, meta: { tittel: "avvik" } }];
        expect(untitledRoutes(routes, record => Boolean(record.meta?.tittel))).toEqual([]);
    });
});
