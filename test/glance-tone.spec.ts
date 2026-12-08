import { describe, expect, it } from "vitest";

import { GLANCE_ICON_CLASS, GLANCE_TILE_CLASS } from "../src/components/detail/glance-tone";

describe("a key figure's icon", () => {
    it("is coloured by a semantic token for every tone, never a palette class", () => {
        for (const [tone, klass] of Object.entries(GLANCE_ICON_CLASS)) {
            expect(klass, tone).toMatch(/^text-(accent|status-(ok|warn|danger|info)-fg|text-3)$/);
        }
    });

    it("covers every status tone and the accent", () => {
        expect(Object.keys(GLANCE_ICON_CLASS).sort()).toEqual(["accent", "danger", "info", "neutral", "ok", "warn"]);
    });
});

describe("a key-figure card's icon square", () => {
    it("covers the same tones as the icon", () => {
        expect(Object.keys(GLANCE_TILE_CLASS).sort()).toEqual(Object.keys(GLANCE_ICON_CLASS).sort());
    });

    it("is tinted by the tone's own soft token; the card itself stays white", () => {
        expect(GLANCE_TILE_CLASS.accent).toBe("bg-accent-soft");
        expect(GLANCE_TILE_CLASS.neutral).toBe("bg-sunken");
        for (const tone of ["ok", "warn", "danger", "info"] as const) {
            expect(GLANCE_TILE_CLASS[tone]).toBe(`bg-status-${tone}-bg`);
        }
    });
});
