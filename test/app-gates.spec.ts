import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

/**
 * The apps' own gates, run on the kit before an app finds them. The portal's
 * test/frontend gates scan the kit in node_modules: 0.17.0 shipped a 6px
 * corner and boolean button props, and the portal's CI went red on the bump.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function vueFiles (dir: string): string[] {
    return readdirSync(join(root, dir), { withFileTypes: true }).flatMap(entry => {
        if (entry.name === ".vitepress" || entry.name === "node_modules") return [];
        const path = `${dir}/${entry.name}`;
        if (entry.isDirectory()) return vueFiles(path);
        return entry.name.endsWith(".vue") ? [path] : [];
    });
}

const KIT = vueFiles("src");
const ALL = [...KIT, ...vueFiles("docs")];

/** As the portal's flat-layout gate: a Tailwind radius step or a pixel value, not a token. */
// The portal's own reasoned exception: a search-hit highlight hugs the text,
// and a card or control radius would swallow it.
const RADIUS_EXCEPTIONS = new Set(["src/components/HighlightText.vue"]);
const isComment = (line: string) => /^\s*(\*|\/\/|<!--)/.test(line);
const OFF_TOKEN_RADIUS = /(?:^|[\s'"`:!])rounded(?:-[trblse]{1,2})?(?:-(?:xs|sm|md|lg|xl|2xl|3xl)|-\[(?!var\(--radius)[^\]]+\]|(?=[\s'"`]|$))/;

/** Each `<Button …>` opening tag's attributes. */
function buttonAttributes (content: string): string[] {
    return [...content.matchAll(/<Button\b([^>]*)>/g)].map(match => match[1] ?? "");
}

describe("the kit passes the apps' gates", () => {
    it("rounds only with the radius tokens (rounded-card, -control, -sheet, -full)", () => {
        const offenders = KIT.filter(file => !RADIUS_EXCEPTIONS.has(file)).flatMap(file => readFileSync(join(root, file), "utf8").split("\n")
            .filter(line => !isComment(line) && /class=|Class\b|_CLASS|"[^"]*rounded/.test(line) && OFF_TOKEN_RADIUS.test(line))
            .map(line => `${file}: ${line.trim()}`));
        expect(offenders).toEqual([]);
    });

    it("spells a button's look with variant, never the boolean outlined / text props", () => {
        // They draw at different heights, so a mixed row does not line up.
        const offenders = ALL.filter(file => buttonAttributes(readFileSync(join(root, file), "utf8"))
            .some(attrs => /(^|\s):?(outlined|text)(=|\s|$)/.test(attrs)));
        expect(offenders).toEqual([]);
    });
});
