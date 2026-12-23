import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
    OPENVUE_ALLOWED,
    OPENVUE_IMPORT_RULE,
    OPENVUE_PLUMBING,
    OPENVUE_PRIMITIVES,
    OPENVUE_REPLACED
} from "../primitives.js";

/**
 * primitives.js is the line between the kit's second and third layers: the
 * OpenVue parts an app imports itself, and the ones the kit replaces. These
 * specs keep it honest: every module exists, every part has its section on
 * the design site and in the catalogue, and its look comes from where the
 * list says.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path: string) => readFileSync(join(root, path), "utf8");

/** VitePress's heading anchors: lower case, punctuation to dashes, a leading digit behind `_`. */
function slugify (heading: string): string {
    const slug = heading
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .toLowerCase();
    return /^\d/.test(slug) ? `_${slug}` : slug;
}

/** A page's `## ` sections, by anchor: the text up to the next one. */
function sections (page: string): Map<string, string> {
    const text = read(`docs${page}.md`);
    const found = new Map<string, string>();
    const parts = text.split(/^## /m).slice(1);
    for (const part of parts) {
        const heading = part.slice(0, part.indexOf("\n"));
        found.set(slugify(heading), part);
    }
    return found;
}

const ALL = [...OPENVUE_PRIMITIVES, ...OPENVUE_PLUMBING, ...OPENVUE_REPLACED].map(entry => entry.module);

describe("primitives.js", () => {
    it("names modules OpenVue has", () => {
        // A type-only module (menuitem) has its index.d.ts and nothing else.
        const missing = ALL.filter(module => !["index.mjs", "index.d.ts"].some(file => existsSync(join(root, "node_modules/openvue", module, file))));
        expect(missing).toEqual([]);
    });

    it("puts each module in one list only", () => {
        const twice = ALL.filter((module, index) => ALL.indexOf(module) !== index);
        expect(twice).toEqual([]);
    });

    it("allows the primitives and the plumbing, never a replaced module", () => {
        expect([...OPENVUE_ALLOWED].sort()).toEqual([...OPENVUE_PRIMITIVES, ...OPENVUE_PLUMBING].map(entry => entry.module).sort());
        for (const { module } of OPENVUE_REPLACED) expect(OPENVUE_ALLOWED).not.toContain(module);
    });

    it("gives the lint rule every replaced module, and the tag of each that draws one", () => {
        expect(Object.keys(OPENVUE_IMPORT_RULE.replaced).sort()).toEqual(OPENVUE_REPLACED.map(entry => entry.module).sort());
        expect(OPENVUE_IMPORT_RULE.components).toEqual({ Toast: expect.any(String), Card: expect.any(String) });
    });

    it("never bans a tag the kit draws itself", () => {
        // The template check matches tags by name: OpenVue's ConfirmDialog and
        // the kit's share one, and every app draws the kit's.
        const kitExports = [...read("src/index.ts").matchAll(/\b(?:default as )?([A-Z][A-Za-z]+)\b/g)].map(match => match[1]);
        expect(Object.keys(OPENVUE_IMPORT_RULE.components).filter(tag => kitExports.includes(tag))).toEqual([]);
    });
});

describe("every primitive is documented", () => {
    it.each(OPENVUE_PRIMITIVES.map(entry => [entry.name, entry] as const))("%s has its section, which shows its import", (_name, entry) => {
        const [page, anchor] = entry.docs.split("#") as [string, string];
        const section = sections(page).get(anchor);
        expect(section, `docs${page}.md has no heading for #${anchor}`).toBeDefined();
        expect(section).toContain(`"openvue/${entry.module}"`);
    });

    it("every section that documents a primitive is in the catalogue", () => {
        const catalogue = readdirSync(join(root, "docs/components/catalogue")).map(file => read(`docs/components/catalogue/${file}`)).join("\n");
        const hrefs = new Set([...catalogue.matchAll(/href: `\$\{page\}#([^`]+)`/g)].map(match => match[1]));
        const missing = [...new Set(OPENVUE_PRIMITIVES.map(entry => entry.docs.split("#")[1]))].filter(anchor => !hrefs.has(anchor));
        expect(missing).toEqual([]);
    });
});

describe("every primitive's look comes from where the list says", () => {
    // The kit's own blocks, read from the source: the built preset also holds
    // every one of Aura's, which says nothing about the kit's look.
    const preset = read("src/preset.ts");
    const components = preset.slice(preset.indexOf("\n    components: {"));
    const presetBlocks = [...components.matchAll(/^ {8}([a-z]+): \{/gm)].map(match => match[1] as string);
    const theme = read("src/styles/theme.css");

    it.each(OPENVUE_PRIMITIVES.filter(entry => entry.look === "preset").map(entry => [entry.name, entry.module]))("%s has its block in the preset", (_name, module) => {
        expect(presetBlocks).toContain(module);
    });

    it.each(OPENVUE_PRIMITIVES.filter(entry => entry.look === "theme.css").map(entry => [entry.name, entry.module]))("%s has rules in theme.css", (_name, module) => {
        expect(theme).toMatch(new RegExp(`\\.p-${module}\\b`));
    });

    it("every preset block belongs to a primitive or a part the kit draws itself", () => {
        // `card` is replaced, but keeps its look until no app draws one: the portal's
        // tests already refuse it, so its block and theme.css rules can go in a later version.
        // `togglebutton` is SelectButton's look: it draws its options as
        // ToggleButtons, whose tokens hold the colours (0.18.0).
        const documented = new Set([...OPENVUE_PRIMITIVES.map(entry => entry.module), "card", "togglebutton"]);
        expect(presetBlocks.filter(key => !documented.has(key))).toEqual([]);
    });
});

describe("the design site follows the list", () => {
    /** Every file under docs/ an app could copy from: the demos and the pages' code. */
    function demoFiles (dir: string): string[] {
        return readdirSync(join(root, dir), { withFileTypes: true }).flatMap(entry => {
            if (entry.name === ".vitepress" || entry.name === "public") return [];
            const path = `${dir}/${entry.name}`;
            if (entry.isDirectory()) return demoFiles(path);
            return /\.(vue|ts|md)$/.test(entry.name) ? [path] : [];
        });
    }

    it("imports only the modules an app may", () => {
        const offList = demoFiles("docs").flatMap(file => [...read(file).matchAll(/from "openvue\/([a-z]+)"/g)]
            .map(match => match[1] as string)
            .filter(module => !OPENVUE_ALLOWED.includes(module))
            .map(module => `${file}: openvue/${module}`));
        expect(offList).toEqual([]);
    });
});
