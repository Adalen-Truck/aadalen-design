import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { effectScope } from "vue";

import { useIsMobile, useMediaQuery } from "../src/composables/useIsMobile";

type Listener = (e: { matches: boolean }) => void;

// The composable only touches `window.matchMedia`, so we run in the default
// `node` env and stub a minimal `window` on globalThis — no jsdom needed.
const hadWindow = "window" in globalThis;

function installMatchMedia (initialMatches: boolean) {
    const listeners = new Set<Listener>();
    const mql = {
        matches: initialMatches,
        addEventListener: vi.fn((_: string, cb: Listener) => listeners.add(cb)),
        removeEventListener: vi.fn((_: string, cb: Listener) => listeners.delete(cb))
    };
    const matchMedia = vi.fn(() => mql);
    (globalThis as unknown as { window: unknown }).window = { matchMedia };
    return {
        mql,
        matchMedia,
        emit (matches: boolean) {
            mql.matches = matches;
            for (const cb of listeners) cb({ matches });
        }
    };
}

describe("useMediaQuery", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    afterEach(() => {
        if (!hadWindow) {
            delete (globalThis as unknown as { window?: unknown }).window;
        }
    });

    it("returns the initial match state", () => {
        installMatchMedia(true);
        const scope = effectScope();
        const value = scope.run(() => useMediaQuery("(max-width: 760px)"))!;
        expect(value.value).toBe(true);
        scope.stop();
    });

    it("updates reactively when the query changes", () => {
        const mm = installMatchMedia(false);
        const scope = effectScope();
        const value = scope.run(() => useMediaQuery("(max-width: 760px)"))!;
        expect(value.value).toBe(false);
        mm.emit(true);
        expect(value.value).toBe(true);
        scope.stop();
    });

    it("removes its listener when the scope is disposed", () => {
        const mm = installMatchMedia(false);
        const scope = effectScope();
        scope.run(() => useMediaQuery("(max-width: 760px)"));
        expect(mm.mql.addEventListener).toHaveBeenCalledOnce();
        scope.stop();
        expect(mm.mql.removeEventListener).toHaveBeenCalledOnce();
    });

    it("useIsMobile queries the 760px breakpoint", () => {
        const mm = installMatchMedia(true);
        const scope = effectScope();
        scope.run(() => useIsMobile());
        expect(mm.matchMedia).toHaveBeenCalledWith("(max-width: 760px)");
        scope.stop();
    });

    it("returns a falsy ref when matchMedia is unavailable (SSR guard)", () => {
        (globalThis as unknown as { window?: unknown }).window = {};
        const scope = effectScope();
        const value = scope.run(() => useMediaQuery("(max-width: 760px)"))!;
        expect(value.value).toBe(false);
        scope.stop();
    });
});
