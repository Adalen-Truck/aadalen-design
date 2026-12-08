import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

// The type scale's guards (theme.css, "Type scale" and "Desktop density"):
// the root follows the reader's browser size, reading text holds its size on a
// computer, and no text in the kit is smaller than the floor.

const ROOT = join(import.meta.dirname, "..");
const theme = readFileSync(join(ROOT, "src/styles/theme.css"), "utf8");

/** The value a custom property is given in theme.css, at its first declaration. */
const declared = (name: string): string | undefined =>
    new RegExp(`${name}:\\s*([^;]+);`).exec(theme)?.[1]?.trim();

describe("the root size", () => {
    it("is never set in px, so a reader's larger browser text still applies (WCAG 1.4.4)", () => {
        const rules = [...theme.matchAll(/(?:^|[\s,}])html\s*\{([^}]*)\}/g)].map(m => m[1]);
        for (const body of rules) {
            expect(body).not.toMatch(/font-size:\s*[\d.]+px/);
        }
        expect(theme).toMatch(/html\s*\{\s*font-size:\s*87\.5%;/);
    });

    it("and --type-hold undo each other: 87.5% × 8/7 = 1", () => {
        expect(theme).toMatch(/--type-hold:\s*calc\(8 \/ 7\);/);
    });

    it("body text is sized in rem through the body step, not in px", () => {
        const body = /\nbody\s*\{([^}]*font-family[^}]*)\}/.exec(theme)?.[1] ?? "";
        expect(body).toMatch(/font-size:\s*var\(--text-body\);/);
    });
});

describe("reading text holds its size on a computer", () => {
    for (const step of ["--text-xs", "--text-sm", "--text-caption", "--text-body", "--text-h4"]) {
        it(step, () => {
            expect(declared(step)).toMatch(/^calc\([\d.]+rem \* var\(--type-hold, 1\)\)$/);
        });
    }
});

/** Every class string in the kit's components that sets an arbitrary px text size. */
function pxTextSizes (): { file: string; size: number; classes: string }[] {
    const found: { file: string; size: number; classes: string }[] = [];
    const walk = (dir: string): void => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
            const path = join(dir, entry.name);
            if (entry.isDirectory()) walk(path);
            else if (/\.(vue|ts)$/.test(entry.name)) {
                const source = readFileSync(path, "utf8");
                for (const [, classes = ""] of source.matchAll(/["'`]([^"'`\n]*text-\[[\d.]+px\][^"'`\n]*)["'`]/g)) {
                    for (const [, size] of classes.matchAll(/(?<![\w-])text-\[([\d.]+)px\]/g)) {
                        found.push({ file: relative(ROOT, path), size: Number(size), classes });
                    }
                }
            }
        }
    };
    walk(join(ROOT, "src"));
    return found;
}

/**
 * Sizes under the floor that are not reading text: a glyph in a fixed tile, or
 * a platform convention. Each says why.
 */
const BELOW_THE_FLOOR: Record<string, number[]> = {
    // The file type ("PDF") inside a 32px file tile: a mark, not a word to read.
    "src/components/detail/DetailFileRow.vue": [9],
    // The initials in a 24px avatar.
    "src/components/NavProfilePopover.vue": [10],
    // A phone's tab labels: 11px, as iOS's own tab bar.
    "src/components/BottomTabBar.vue": [11],
    // The counts in the sidebar's round badges: figures, tabular.
    "src/components/SidebarMenu.vue": [11],
    // The badge's icon sizes (its `iconClass`), not its text.
    "src/components/detail/status-badge.ts": [10, 11],
    // A label's icon.
    "src/components/detail/DetailGlanceItem.vue": [11]
};

describe("the text floor", () => {
    const sizes = pxTextSizes().filter(({ classes }) => !/(?<![\w-])pi(?![\w-])|pi-/.test(classes));

    it("finds the kit's px sizes (the guard is looking)", () => {
        expect(sizes.length).toBeGreaterThan(10);
    });

    it("no text under 11px, and mixed-case text under 12px only where an exception says why", () => {
        const offenders = sizes
            .filter(({ file, size, classes }) => {
                if (BELOW_THE_FLOOR[file]?.includes(size)) return false;
                if (size >= 12) return false;
                // Capitals read larger: an uppercase label may be 11px.
                return !(size >= 11 && /(?<![\w-])uppercase(?![\w-])/.test(classes));
            })
            .map(({ file, size }) => `${file}: ${size}px`);
        expect(offenders).toEqual([]);
    });
});
