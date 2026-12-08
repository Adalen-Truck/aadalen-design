import type { Component } from "vue";

/**
 * One part in the components catalogue (docs/components/index.md). Each
 * component page's writer lists its parts in docs/components/catalogue/<page>.ts
 * as `export default [...] satisfies CatalogueEntry[]`; the catalogue reads
 * every such file.
 */
export interface CatalogueEntry {
    /** The part's name as a developer imports it: "Callout", "ListRowCard". */
    name: string
    /** One plain sentence: what it is for, for someone who does not know the kit. */
    what: string
    /** Its section on its page: "/components/feedback.html#callout". */
    href: string
    /** The catalogue's group heading (CATALOGUE_GROUPS). */
    group: CatalogueGroup
    /** A small static demo: the card shows it scaled down, not interactive. */
    preview: Component
    /** How much the preview is scaled (0.35–1); default 0.5. */
    scale?: number
}

/** The catalogue's groups, in the order it shows them. */
export const CATALOGUE_GROUPS = [
    "Page frame",
    "Lists",
    "Filters and search",
    "Tables",
    "Record pages",
    "Forms and dialogs",
    "Feedback",
    "Loading",
    "Phone"
] as const;

export type CatalogueGroup = typeof CATALOGUE_GROUPS[number];
