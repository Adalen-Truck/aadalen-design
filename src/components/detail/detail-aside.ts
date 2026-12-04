import { inject, type InjectionKey } from "vue";

/**
 * True inside a flat detail page's desktop side column (DetailPageLayout's
 * `aside` slot, via DetailAsideScope). The side column has no horizontal rules:
 * its sections are set apart by space alone, and fact rows lose their
 * hairlines, so the parts that draw those read this and leave them out. The
 * main column, and every phone layout, keep them.
 */
export const DETAIL_IN_ASIDE: InjectionKey<boolean> = Symbol("detail-in-aside");

export function useDetailAside (): boolean {
    return inject(DETAIL_IN_ASIDE, false);
}
