import { describe, expect, it } from "vitest";

import { GLANCE_CARD_CLASS, GLANCE_ICON_CLASS } from "../src/components/detail/glance-tone";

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

describe("a key-figure card", () => {
    it("covers the same tones as the icon", () => {
        expect(Object.keys(GLANCE_CARD_CLASS).sort()).toEqual(Object.keys(GLANCE_ICON_CLASS).sort());
    });

    it("is a plain card when neutral or accent, and tinted with its status pair otherwise", () => {
        expect(GLANCE_CARD_CLASS.neutral).toBe("bg-paper border-border");
        expect(GLANCE_CARD_CLASS.accent).toBe("bg-paper border-border");
        for (const tone of ["ok", "warn", "danger", "info"] as const) {
            expect(GLANCE_CARD_CLASS[tone]).toBe(`bg-status-${tone}-bg border-status-${tone}-bg text-status-${tone}-fg`);
        }
    });
});
