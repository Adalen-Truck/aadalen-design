import { describe, expect, it } from "vitest";

import { GLANCE_ICON_CLASS } from "../src/components/detail/glance-tone";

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
