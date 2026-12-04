// Pure, unit-tested error-state helpers for DataTable. Kept as a standalone
// `.ts` module (not inline in the .vue) so it is coverable under the node-env
// Vitest setup — `.vue` files are not instrumented for coverage in this repo.

function isRecord (value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

/**
 * Extract an HTTP status code from an arbitrary thrown/query error value.
 *
 * Probes the shapes the app's HTTP layer produces, in order: a bare numeric
 * status, `error.status` (the app `ApiError` thrown by the client error
 * interceptor — see apps/web/src/app/error-status.ts), `error.statusCode`
 * (NestJS's built-in exception body uses this field), then `error.response.status`
 * (the native `Response` on @hey-api client errors). Returns `null` when no
 * numeric status is present — importantly, TanStack Query's lifecycle *status*
 * string ("pending" | "error" | "success") yields `null`, so callers never
 * mistake it for an HTTP code.
 */
export function extractStatusCode (error: unknown): number | null {
    if (typeof error === "number") {
        return error;
    }
    if (isRecord(error) && typeof error.status === "number") {
        return error.status;
    }
    if (isRecord(error) && typeof error.statusCode === "number") {
        return error.statusCode;
    }
    if (isRecord(error) && isRecord(error.response) && typeof error.response.status === "number") {
        return error.response.status;
    }
    return null;
}

export interface ErrorCopyInput {
    statusCode: number | null
    /** Generic, localised fallback copy supplied by the consumer. */
    errorMessage?: string
    /** Localised permission-denied copy shown on HTTP 403. */
    forbiddenMessage?: string
}

export interface ErrorCopy {
    title: string
    description?: string
}

/**
 * Resolve user-facing error copy. A 403 gets the permission-denied title;
 * everything else gets the generic title. No status code is interpolated into
 * the copy — the "(status: …)" / "Status {n}" artifacts are intentionally gone.
 */
export function resolveErrorCopy (input: ErrorCopyInput): ErrorCopy {
    if (input.statusCode === 403) {
        return { title: input.forbiddenMessage ?? "You do not have permission to view this data." };
    }
    return { title: input.errorMessage ?? "Failed to load data." };
}

// ── Card mode ────────────────────────────────────────────────────────────────

export type CardColumns = 1 | 2 | 3 | 4 | 5 | 6;
export type CardGap = 2 | 4;

/**
 * The card list's grid classes. One column is the default: a list of like
 * things is a column of full-width ListRowCards, 8px apart, and reads as one
 * list. More columns are tiles (being retired), 16px apart unless the page
 * says otherwise, and always one column on a phone: 5 and 6 are dense tile
 * grids for wide screens, and two tiles across a 320px phone are ~140px each.
 *
 * The track is pinned to a zero minimum (`grid-cols-[minmax(0,1fr)]`) in the
 * template; a tile count adds its own breakpoints on top.
 */
export function cardListClass (columns: CardColumns = 1, gap?: CardGap): string[] {
    const tracks = {
        1: "",
        2: "md:grid-cols-2",
        3: "md:grid-cols-2 xl:grid-cols-3",
        4: "md:grid-cols-2 xl:grid-cols-4",
        5: "sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5",
        6: "sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-6"
    }[columns];
    const spacing = (gap ?? (columns === 1 ? 2 : 4)) === 2 ? "gap-2" : "gap-4";
    return [tracks, spacing].filter(Boolean);
}
