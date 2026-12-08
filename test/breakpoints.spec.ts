import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

// The breakpoints are named once, in theme.css; a component that needs one in
// script repeats it, and these hold the copies to the source.

const read = (path: string): string => readFileSync(join(import.meta.dirname, "..", path), "utf8");
const theme = read("src/styles/theme.css");

/** A `--breakpoint-*` token's width in px (media queries read rem at 16px). */
const breakpoint = (name: string): number => {
    const rem = new RegExp(`--breakpoint-${name}:\\s*([\\d.]+)rem;`).exec(theme)?.[1];
    if (!rem) throw new Error(`--breakpoint-${name} is not in theme.css`);
    return Number(rem) * 16;
};

describe("breakpoints", () => {
    it("md starts where mobile: ends, so no width gets the computer's shell with the phone's paddings", () => {
        expect(theme).toContain("@custom-variant mobile (@media (max-width: 760px));");
        expect(breakpoint("md")).toBe(761);
        expect(read("src/composables/useIsMobile.ts")).toContain("\"(max-width: 760px)\"");
    });

    it("DetailPageLayout's script stacks at the same width as its classes", () => {
        expect(read("src/components/DetailPageLayout.vue")).toContain(`useMediaQuery("(width < ${breakpoint("detail")}px)")`);
    });

    it("no component writes a breakpoint of its own", () => {
        const files = readdirSync(join(import.meta.dirname, "../src"), { recursive: true, encoding: "utf8" })
            .filter(file => file.endsWith(".vue"));
        const own = files.filter(file => /(?<![@\w/])(max|min)-\[\d+px\]:/.test(read(`src/${file}`)));
        expect(own).toEqual([]);
    });
});
