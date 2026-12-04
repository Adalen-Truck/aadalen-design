import { onBeforeUnmount, readonly, shallowRef, watch, type Ref } from "vue";

/** The phone nav bar's height (DetailNavBar), under the safe-area inset. */
export const DETAIL_NAV_HEIGHT = 52;

/**
 * Whether a page's h1 has scrolled under the phone nav bar: the moment the bar
 * takes the title, and its hairline (design handoff "Nav bar"). The observer's
 * top edge is pulled down to the bar's bottom, so the h1 counts as gone once it
 * is hidden behind the bar rather than behind the screen edge.
 *
 * `root` is for a bar that sits above its own scroller rather than over the
 * page (the service job drawer): the h1 counts as gone once it has scrolled out
 * of the top of that scroller, with no bar to pull the edge down for.
 */
export function useTitleUnderNav (
    target: Readonly<Ref<HTMLElement | null>>,
    options: { root?: Readonly<Ref<HTMLElement | null>> } = {}
): Readonly<Ref<boolean>> {
    const underNav = shallowRef(false);
    let observer: IntersectionObserver | undefined;

    watch([target, () => options.root?.value ?? null], ([el, root]) => {
        observer?.disconnect();
        underNav.value = false;
        if (!el || typeof IntersectionObserver === "undefined") return;
        if (options.root && !root) return;
        observer = new IntersectionObserver(([entry]) => {
            if (!entry) return;
            underNav.value = !entry.isIntersecting
                && entry.boundingClientRect.top < (entry.rootBounds?.top ?? (root ? 0 : DETAIL_NAV_HEIGHT));
        }, root ? { root } : { rootMargin: `-${DETAIL_NAV_HEIGHT}px 0px 0px 0px` });
        observer.observe(el);
    });

    onBeforeUnmount(() => observer?.disconnect());

    return readonly(underNav);
}
