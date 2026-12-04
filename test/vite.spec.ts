import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { AADALEN_UI_IMPORTS, aadalenUiOptimizeDeps } from "../vite.js";

const SRC = join(__dirname, "..", "src");

function sourceFiles (dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) return sourceFiles(full);
        return /\.(ts|vue)$/.test(entry.name) ? [full] : [];
    });
}

/** Bare specifiers (not relative) in import/export-from statements. */
function bareImports (file: string): string[] {
    const text = readFileSync(file, "utf8");
    return [...text.matchAll(/\bfrom\s+["']([^"'./][^"']*)["']/g)].map(match => match[1]!);
}

describe("@aadalen/ui/vite", () => {
    it("lists every module the kit imports, so an app pre-bundles them up front", () => {
        const imported = new Set(sourceFiles(SRC).flatMap(bareImports));
        imported.delete("vue");
        expect([...imported].sort()).toEqual([...AADALEN_UI_IMPORTS].sort());
    });

    it("excludes the package itself from pre-bundling", () => {
        expect(aadalenUiOptimizeDeps.exclude).toEqual(["@aadalen/ui"]);
        expect(aadalenUiOptimizeDeps.include).toEqual(AADALEN_UI_IMPORTS);
    });
});
