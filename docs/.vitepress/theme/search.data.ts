// The site's search index, built from the pages: each page's title and
// description, and each section heading (## and ###) with its anchor.
import { createContentLoader } from "vitepress";

export interface SearchItem {
    title: string
    /** The page a section is on, for a section; empty for a page. */
    page: string
    text: string
    url: string
}

// VitePress's own heading slug (its default `slugify`), so an anchor lands.
const slugify = (text: string) => text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
     
    .replace(/[\u0000-\u001F]/g, "")
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\;:"'“”‘’<>,.?/]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^(\d)/, "_$1")
    .toLowerCase();

const plain = (text: string) => text.replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_]/g, "").trim();

declare const data: SearchItem[];
export { data };

export default createContentLoader("**/*.md", {
    includeSrc: true,
    transform (pages): SearchItem[] {
        return pages.flatMap(page => {
            const title = String(page.frontmatter.title ?? "");
            const url = page.url.endsWith("/") ? `${page.url}index.html` : page.url;
            const items: SearchItem[] = [{ title, page: "", text: String(page.frontmatter.description ?? ""), url }];
            for (const match of (page.src ?? "").matchAll(/^#{2,3} (.+)$/gm)) {
                const heading = plain(match[1] ?? "");
                if (heading) items.push({ title: heading, page: title, text: "", url: `${url}#${slugify(heading)}` });
            }
            return items;
        });
    }
});
