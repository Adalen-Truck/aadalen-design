import { onScopeDispose, readonly, ref, type Ref } from "vue";

/**
 * Reactive `matchMedia` wrapper. Returns a readonly ref that tracks whether the
 * given media query currently matches. Adds the change listener immediately and
 * removes it when the surrounding effect scope is disposed (component unmount, or
 * an explicit `effectScope`). Safe to call during SSR / without `window` — it
 * returns a ref that is always `false`.
 */
export function useMediaQuery (query: string): Readonly<Ref<boolean>> {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return readonly(ref(false));
    }

    const mql = window.matchMedia(query);
    const matches = ref(mql.matches);

    const onChange = (event: MediaQueryListEvent) => {
        matches.value = event.matches;
    };

    mql.addEventListener("change", onChange);
    onScopeDispose(() => mql.removeEventListener("change", onChange));

    return readonly(matches);
}

/**
 * True while the viewport is at or below the mobile breakpoint (760px), matching
 * the `mobile:` Tailwind variant. Drives the additive mobile shell (bottom tab
 * bar, sheets, sticky bars) without touching the desktop render path.
 */
export function useIsMobile (): Readonly<Ref<boolean>> {
    return useMediaQuery("(max-width: 760px)");
}
