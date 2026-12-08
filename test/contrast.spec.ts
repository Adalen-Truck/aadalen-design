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
