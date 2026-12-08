import { inject, onBeforeUnmount, watchEffect, type InjectionKey, type Ref } from "vue";

/**
 * One record view, two frames. A record page (DetailPageLayout, or PageLayout
 * for a simpler one) renders as a page, or inside RecordDrawer over its list on
 * a computer. The drawer provides RECORD_DRAWER; a layout that finds it renders
 * compactly (one column, no breadcrumbs, no back button) and hands the drawer
 * its title, so the dialog is named by the record's own heading.
 */

/** The record's heading, as the layout inside the drawer renders it. */
export type RecordDrawerTitle = {
    /** The id of the heading element: the drawer's `aria-labelledby`. */
    id: string
    /** Its text, for the drawer's bar once the heading has scrolled away. */
    text: string
    /** The record is still loading: the heading is a placeholder. */
    loading: boolean
};

export type RecordDrawerContext = {
    /** A layout in the drawer announces its heading; `null` when it goes. */
    setTitle: (title: RecordDrawerTitle | null, el?: Readonly<Ref<HTMLElement | null>>) => void
};

export const RECORD_DRAWER: InjectionKey<RecordDrawerContext> = Symbol("record-drawer");

/** The drawer this component renders in, or null on a page. */
export function useRecordDrawer (): RecordDrawerContext | null {
    return inject(RECORD_DRAWER, null);
}

/** True when the component renders inside a RecordDrawer. */
export function useInRecordDrawer (): boolean {
    return useRecordDrawer() !== null;
}

/**
 * For a layout: hand the drawer the record's heading while it is mounted. A
 * no-op on a page.
 */
export function useRecordDrawerTitle (
    drawer: RecordDrawerContext | null,
    title: () => RecordDrawerTitle,
    el: Readonly<Ref<HTMLElement | null>>
): void {
    if (!drawer) return;
    watchEffect(() => drawer.setTitle(title(), el));
    onBeforeUnmount(() => drawer.setTitle(null));
}

// ── Unsaved changes ──────────────────────────────────────────────────────────

/** Answers whether the record may be left: true lets it go. */
export type RecordLeaveGuard = () => boolean | Promise<boolean>;

export type RecordGuards = {
    /** Adds a guard; the function returned removes it. */
    add: (guard: RecordLeaveGuard) => () => void
    /** Asks every guard in turn; false as soon as one says no. */
    check: () => Promise<boolean>
    /**
     * The guards are asked by the router (ListRecordView's navigation guards),
     * so the drawer must not ask them again before it navigates.
     */
    routed: boolean
};

export const RECORD_GUARDS: InjectionKey<RecordGuards> = Symbol("record-guards");

export function createRecordGuards (routed = false): RecordGuards {
    const guards = new Set<RecordLeaveGuard>();
    return {
        add: guard => {
            guards.add(guard);
            return () => guards.delete(guard);
        },
        check: async () => {
            for (const guard of [...guards]) {
                if (!(await guard())) return false;
            }
            return true;
        },
        routed
    };
}

/**
 * Asks before the record is left while it has unsaved changes: before the
 * drawer closes or steps to another record, and, under ListRecordView, before
 * any navigation away from the record (a row, Back, a link), in the drawer and
 * on the page alike. The guard returns true to let the record go, false to
 * stay; it may ask the reader first (a confirm, a dialog).
 *
 * Returns true when it was registered. Outside a drawer and a ListRecordView it
 * does nothing and returns false, so a page that guards itself another way
 * (the router's `onBeforeRouteLeave`) keeps doing so there, and only there.
 */
export function onBeforeRecordLeave (guard: RecordLeaveGuard): boolean {
    const guards = inject(RECORD_GUARDS, null);
    if (!guards) return false;
    const remove = guards.add(guard);
    onBeforeUnmount(remove);
    return true;
}
