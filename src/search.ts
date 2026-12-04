/**
 * How the app reads a search term, the same everywhere: as words, each of
 * which must turn up in at least one of a row's fields — not all in the same
 * one, so "arjo kløfta" finds the Arjo job in Kløfta. Server-side lists match
 * this way in the API (`searchWords`/`buildSearchFilter` in
 * apps/api/src/common/paginate-prisma.ts), client-side lists and DataTable
 * with `matchesSearch`, and HighlightText marks each word. Keep the API's
 * split in step with this one, or a row will highlight or explain a match the
 * server never made.
 */

/** Words past this many are dropped, as on the server. */
export const MAX_SEARCH_WORDS = 6;

/** The words of a term, lower-cased: split on whitespace, commas and semicolons. */
export function searchWords (query: string | null | undefined): string[] {
    return (query ?? "")
        .toLowerCase()
        .split(/[\s,;]+/)
        .filter(Boolean)
        .slice(0, MAX_SEARCH_WORDS);
}

export type SearchValue = string | number | boolean | null | undefined;

/** The values as lower-cased text, missing ones dropped. */
export function searchHaystacks (values: readonly unknown[]): string[] {
    return values
        .map(value => (value === null || value === undefined ? "" : String(value).toLowerCase()))
        .filter(Boolean);
}

/**
 * A client-side list's filter: true when every word of the term is in at
 * least one of the values (and always true for an empty term).
 */
export function matchesSearch (values: readonly unknown[], query: string | null | undefined): boolean {
    const words = searchWords(query);
    if (words.length === 0) return true;
    const fields = searchHaystacks(values);
    return words.every(word => fields.some(field => field.includes(word)));
}

export type HighlightSegment = { text: string; match: boolean };

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * `text` cut into runs that do and do not match a word of the query, for
 * HighlightText. Longer words are tried first, so "ao-1" inside "ao-12"
 * marks the whole of the longer match.
 */
export function highlightSegments (text: string | null | undefined, query: string | null | undefined): HighlightSegment[] {
    const raw = text ?? "";
    const words = [...new Set(searchWords(query))].sort((a, b) => b.length - a.length);
    if (!raw || words.length === 0) return [{ text: raw, match: false }];

    // split() with one capture group puts the matches at the odd indices.
    return raw
        .split(new RegExp(`(${words.map(escapeRegExp).join("|")})`, "i"))
        .map((part, index) => ({ text: part, match: index % 2 === 1 }))
        .filter(segment => segment.text.length > 0);
}
