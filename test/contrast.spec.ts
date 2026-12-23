import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { contrast } from "./support/oklch";

// Non-text contrast (WCAG 1.4.11): the edges and rings that are the only sign
// of a control. Axe checks text contrast in each app's gates, not these.

const theme = readFileSync(join(import.meta.dirname, "../src/styles/theme.css"), "utf8");
const token = (name: string): string => {
    const value = new RegExp(`--color-${name}:\\s*([^;]+);`).exec(theme)?.[1];
    if (!value) throw new Error(`--color-${name} is not in theme.css`);
    return value;
};

describe("a control's edge and focus ring hold 3:1", () => {
    for (const ground of ["paper", "canvas"]) {
        it(`border-strong on ${ground}`, () => {
            expect(contrast(token("border-strong"), token(ground))).toBeGreaterThanOrEqual(3);
        });
        it(`the accent focus outline on ${ground}`, () => {
            expect(contrast(token("accent"), token(ground))).toBeGreaterThanOrEqual(3);
        });
    }
});

// Text contrast the tokens owe wherever they are paired (0.18.0). Axe checks
// AA in the apps; these hold the pairs above it, because AA alone read faint
// in a callout's regular 14px text (portal QA, 2026-12-23).
describe("each status text holds 7:1 on its own tint", () => {
    for (const tone of ["ok", "warn", "info", "danger"]) {
        it(`status-${tone}`, () => {
            expect(contrast(token(`status-${tone}-fg`), token(`status-${tone}-bg`))).toBeGreaterThanOrEqual(6.9);
        });
    }
});

describe("a SelectButton's options are readable and its choice visible", () => {
    it("the options' text on the sunken well holds 4.5:1", () => {
        expect(contrast(token("text-2"), token("sunken"))).toBeGreaterThanOrEqual(4.5);
    });
    it("the chosen option's text on the accent holds 4.5:1", () => {
        expect(contrast(token("paper"), token("accent"))).toBeGreaterThanOrEqual(4.5);
    });
    it("the chosen option stands 3:1 off the well", () => {
        expect(contrast(token("accent"), token("sunken"))).toBeGreaterThanOrEqual(3);
    });
});
