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
    for (const step of ["--text-micro", "--text-xs", "--text-caption", "--text-meta", "--text-sm", "--text-body", "--text-h4", "--text-lead"]) {
        it(step, () => {
            expect(declared(step)).toMatch(/^calc\([\d.]+rem \* var\(--type-hold, 1\)\)$/);
        });
    }

    it("micro, the smallest step, is 11px; xs, the smallest for mixed case, 12px", () => {
        expect(declared("--text-micro")).toContain("0.6875rem");
        expect(declared("--text-xs")).toContain("0.75rem");
    });
});

/** Every arbitrary px text size in the kit's source, and whether it sizes an icon. */
function pxTextSizes (): { at: string; size: number; icon: boolean }[] {
    const found: { at: string; size: number; icon: boolean }[] = [];
    const files = readdirSync(join(ROOT, "src"), { recursive: true, encoding: "utf8" })
        .filter(file => /\.(vue|ts)$/.test(file));
    for (const file of files) {
        const source = readFileSync(join(ROOT, "src", file), "utf8");
        for (const match of source.matchAll(/(?<![\w-])text-\[([\d.]+)px\]/g)) {
            const before = source.slice(0, match.index);
            // The element the class sits on: an icon is an <i>, or an icon class
            // beside it (the sidebar's), or a badge's `iconClass`.
            const tag = /<([\w-]+)[^<]*$/.exec(before)?.[1];
            const line = before.slice(before.lastIndexOf("\n"));
            const icon = tag === "i" || /(item|child)\.icon|iconClass/.test(source.slice(before.lastIndexOf("<"), match.index)) || /iconClass/.test(line);
            found.push({ at: `${relative(ROOT, join(ROOT, "src", file))}: ${match[1]}px`, size: Number(match[1]), icon });
        }
    }
    return found;
}

/** Text that is a mark, not words to read, may keep a px size. Each says why. */
const MARKS = [
    // The file type ("PDF") inside a 32px file tile.
    "src/components/detail/DetailFileRow.vue: 9px",
    // The initials in a 24px avatar.
    "src/components/NavProfilePopover.vue: 10px"
];

describe("text sizes come from the scale", () => {
    const sizes = pxTextSizes();

    it("finds the icons' px sizes (the guard is looking)", () => {
        expect(sizes.filter(({ icon }) => icon).length).toBeGreaterThan(5);
    });

    it("no text is sized in px: a px size ignores the reader's browser size and the scale both", () => {
        const typed = sizes.filter(({ icon, at }) => !icon && !MARKS.includes(at)).map(({ at }) => at);
        expect(typed).toEqual([]);
    });
});

describe("weights are Avenir Next's two", () => {
    // The apps serve Regular for 100–500 and Demi for 600–900: a 500 draws
    // Regular and a 700 the same Demi as 600, so h1 and h2, or an active and an
    // idle tab, looked alike while the code said otherwise.
    const sources = readdirSync(join(ROOT, "src"), { recursive: true, encoding: "utf8" })
        .filter(file => /\.(vue|ts|css)$/.test(file))
        .map(file => [file, readFileSync(join(ROOT, "src", file), "utf8")] as const);

    it("the kit asks only for font-normal (400) and font-semibold (600)", () => {
        const others = sources.flatMap(([file, source]) =>
            [...source.matchAll(/(?<![\w-])font-(thin|extralight|light|medium|bold|extrabold|black|\[\d+\])(?![\w-])|font-weight:\s*(?!400|600|inherit)[\w]+|fontWeight:\s*"(?!400|600)\d+"|--font-weight:\s*(?!400|600)\d+/g)]
                .map(match => `${file}: ${match[0]}`));
        expect(others).toEqual([]);
    });
});
