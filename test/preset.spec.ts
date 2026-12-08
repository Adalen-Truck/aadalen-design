import { describe, expect, it } from "vitest";

import LisaPreset from "../src/preset";

// The preset's accessibility guards: what OpenVue draws from these tokens is
// only seen in an app, so the values themselves are held here.

type Tokens = Record<string, unknown>;

/** Every `focusRing` in the preset, with the path that leads to it. */
function focusRings (node: unknown, path: string[] = []): { path: string; ring: Tokens }[] {
    if (!node || typeof node !== "object") return [];
    return Object.entries(node as Tokens).flatMap(([key, value]) =>
        key === "focusRing"
            ? [{ path: [...path, key].join("."), ring: value as Tokens }]
            : focusRings(value, [...path, key]));
}

const rings = focusRings(LisaPreset);

describe("focus rings", () => {
    it("are found (the guard is looking)", () => {
        expect(rings.length).toBeGreaterThan(3);
    });

    it("are never drawn in a pale ground colour, which is invisible on paper (WCAG 2.4.7, 1.4.11)", () => {
        // A form field's soft halo is allowed: its accent border is the visible part.
        const pale = rings
            .filter(({ path }) => !path.includes("formField"))
            .filter(({ ring }) => /-soft|-bg\)/.test(String(ring.color ?? "")))
            .map(({ path }) => path);
        expect(pale).toEqual([]);
    });

    it("a primary button takes the app-wide solid accent outline", () => {
        const button = (LisaPreset as { components: { button: { root: { primary: Tokens } } } }).components.button;
        expect(button.root.primary.focusRing).toBeUndefined();
        expect((LisaPreset as { semantic: { focusRing: Tokens } }).semantic.focusRing.color).toBe("var(--color-accent)");
    });
});
