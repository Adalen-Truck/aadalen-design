import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

// @ts-expect-error -- a plain .mjs script, untyped on purpose.
import { ICON_FILES, colourHex, icoFromPngs, loadApps, staleIcons, tokensPath } from "../scripts/build-icons.mjs";
import { APP_ICON_FILES } from "../vite.js";

interface App { name: string; shortName: string; ground: string; groundNote?: string; glyph: string; audience: string; lang: string; url: string }

const registry = loadApps() as { apps: Record<string, App> };
const tokens = JSON.parse(readFileSync(tokensPath, "utf8"));
const apps = Object.entries(registry.apps);

describe("profil/apps.json", () => {
    it("gives every app its own ground, so no two icons look alike", () => {
        const grounds = apps.map(([, app]) => colourHex(tokens, app.ground));
        expect(new Set(grounds).size).toBe(grounds.length);
    });

    it("takes grounds and glyphs from the brand profile's colours, or a hex it explains", () => {
        for (const [, app] of apps) {
            if (app.ground.startsWith("#")) {
                expect(app.ground).toMatch(/^#[0-9A-F]{6}$/);
                expect(app.groundNote).toBeTruthy();
            } else {
                expect(tokens.color).toHaveProperty(app.ground);
            }
            expect(tokens.color).toHaveProperty(app.glyph);
            expect(colourHex(tokens, app.glyph)).not.toBe(colourHex(tokens, app.ground));
        }
    });

    it("keeps short names to what fits under a home-screen icon", () => {
        for (const [, app] of apps) expect(app.shortName.length).toBeLessThanOrEqual(12);
    });

    it("says who each app is for, its language and its production origin", () => {
        for (const [, app] of apps) {
            expect(["customer", "internal"]).toContain(app.audience);
            expect(app.lang).toMatch(/^[a-z]{2}$/);
            expect(app.url).toMatch(/^https:\/\/[^/]+$/);
        }
    });
});

describe("icons/", () => {
    it("is generated from apps.json and the symbol (run `pnpm icons`)", async () => {
        expect(await staleIcons()).toEqual([]);
    }, 60_000);

    it("lists the same files the head links to", () => {
        expect(ICON_FILES).toEqual(APP_ICON_FILES);
    });

    it("writes an .ico whose directory points at each PNG", () => {
        const a = Buffer.from([1, 2, 3]);
        const b = Buffer.from([4, 5]);
        const ico = icoFromPngs([{ size: 16, png: a }, { size: 32, png: b }]);
        expect(ico.readUInt16LE(2)).toBe(1);
        expect(ico.readUInt16LE(4)).toBe(2);
        const first = ico.readUInt32LE(6 + 12);
        const second = ico.readUInt32LE(6 + 16 + 12);
        expect(ico.subarray(first, first + 3)).toEqual(a);
        expect(ico.subarray(second, second + 2)).toEqual(b);
    });
});
