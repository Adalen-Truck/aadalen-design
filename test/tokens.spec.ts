import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

// @ts-expect-error -- a plain .mjs script, untyped on purpose.
import { cssPath, jsonPath, renderTokensCss } from "../scripts/build-tokens.mjs";

const tokens = JSON.parse(readFileSync(jsonPath, "utf8"));

describe("the brand profile", () => {
    it("profil/tokens.css is generated from profil/tokens.json (run `pnpm tokens`)", () => {
        expect(readFileSync(cssPath, "utf8")).toBe(renderTokensCss(tokens));
    });

    it("every colour is a six-digit hex", () => {
        const hexes = [
            ...Object.values(tokens.color).map(color => (color as { hex: string }).hex),
            ...Object.values(tokens.web.color)
        ];
        for (const hex of hexes) {
            expect(hex).toMatch(/^#[0-9A-F]{6}$/);
        }
    });

    it("keeps the manual's core colours", () => {
        expect(tokens.color.red.hex).toBe("#ED1D24");
        expect(tokens.color.graphite.hex).toBe("#2D2C2C");
        expect(tokens.color.petrol.hex).toBe("#152B2E");
        expect(tokens.color.orange.hex).toBe("#F08A00");
    });
});
