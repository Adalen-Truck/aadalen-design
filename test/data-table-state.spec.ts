import { describe, expect, it } from "vitest";
import { extractStatusCode, resolveErrorCopy } from "../src/components/data-table-state";

describe("extractStatusCode", () => {
    it("reads a bare numeric status", () => {
        expect(extractStatusCode(403)).toBe(403);
    });

    it("reads error.status (ApiError shape)", () => {
        expect(extractStatusCode({ status: 404, message: "nope" })).toBe(404);
    });

    it("reads error.statusCode (NestJS built-in exception body)", () => {
        expect(extractStatusCode({ statusCode: 403, message: "Forbidden", error: "Forbidden" })).toBe(403);
    });

    it("reads error.response.status (@hey-api client error shape)", () => {
        expect(extractStatusCode({ response: { status: 500 } })).toBe(500);
    });

    it("prefers error.status over a nested response status", () => {
        expect(extractStatusCode({ status: 403, response: { status: 500 } })).toBe(403);
    });

    it("returns null for TanStack Query's lifecycle status string", () => {
        expect(extractStatusCode("error")).toBeNull();
        expect(extractStatusCode("pending")).toBeNull();
        expect(extractStatusCode("success")).toBeNull();
    });

    it("returns null for null / undefined / non-numeric status", () => {
        expect(extractStatusCode(null)).toBeNull();
        expect(extractStatusCode(undefined)).toBeNull();
        expect(extractStatusCode({ status: "403" })).toBeNull();
        expect(extractStatusCode({ response: {} })).toBeNull();
    });
});

describe("resolveErrorCopy", () => {
    it("shows the forbidden message on 403", () => {
        const copy = resolveErrorCopy({ statusCode: 403, errorMessage: "Generic", forbiddenMessage: "No access" });
        expect(copy.title).toBe("No access");
    });

    it("falls back to a default forbidden title when none is supplied", () => {
        const copy = resolveErrorCopy({ statusCode: 403 });
        expect(copy.title).toBe("You do not have permission to view this data.");
    });

    it("shows the generic message for non-403 errors", () => {
        const copy = resolveErrorCopy({ statusCode: 500, errorMessage: "Could not load", forbiddenMessage: "No access" });
        expect(copy.title).toBe("Could not load");
    });

    it("falls back to a default generic title when none is supplied", () => {
        const copy = resolveErrorCopy({ statusCode: null });
        expect(copy.title).toBe("Failed to load data.");
    });

    it("never interpolates the status code into the copy (no artifacts)", () => {
        for (const statusCode of [403, 404, 500, null]) {
            const copy = resolveErrorCopy({ statusCode, errorMessage: "Could not load", forbiddenMessage: "No access" });
            expect(copy.title).not.toMatch(/status/i);
            expect(copy.title).not.toMatch(/\d{3}/);
            expect(copy.description).toBeUndefined();
        }
    });
});
