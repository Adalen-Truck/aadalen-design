import { computed, inject, toValue, type ComputedRef, type InjectionKey, type MaybeRefOrGetter } from "vue";

/**
 * The words this package says itself, in the app's language: accessible names
 * ("Close", "Next page", "Open menu"), and the fallback for copy a page did not
 * pass ("No data available.", "Failed to load data."). @aadalen/ui has no i18n,
 * so the app provides these once (`app.provide(UI_LABELS, …)` in the portal's apps/web
 * main.ts, translated and reactive to the locale) and every component reads
 * them through useUiLabels(). A prop a page passes still wins.
 *
 * The English defaults are what a component shows with no provider at all — a
 * test harness, a story. In the app, reaching them means a key is missing.
 */
export type UiLabels = {
    /** The accessible name of the row of active-filter chips. */
    activeFilters: string
    apply: string
    breadcrumb: string
    /** ConfirmDialog's way out, beside the action. */
    cancel: string
    clear: string
    /** The quiet empty state's way out when only the search narrows the list. */
    clearSearch: string
    close: string
    create: string
    download: string
    /** The "more filters" control when the page has no primary filters beside it. */
    filters: string
    /** A list or page the reader has no access to (HTTP 403). */
    forbidden: string
    loadError: string
    loading: string
    /** The accessible name of the main navigation. */
    mainMenu: string
    /** The control that opens a list's secondary filters. */
    moreFilters: string
    nextPage: string
    /** `false` in a table cell. */
    no: string
    noData: string
    /** The quiet empty state while filters narrow the list to nothing. */
    noMatches: string
    /** The quiet empty state while only the search narrows the list to nothing. */
    noSearchMatches: string
    notifications: string
    /** The bell's accessible name while something is unread: "Notifications, 3 unread". */
    notificationsUnread: (count: number) => string
    /** The notifications popover's empty state. */
    notificationsEmpty: string
    /** The notifications popover's "mark every one read" action. */
    markAllRead: string
    openMenu: string
    /** A table row's open button: "Open Ola Nordmann". */
    openRow: (name: string) => string
    /** RecordDrawer's link to the record's full page. */
    openAsPage: string
    /** RecordDrawer's step to the record above in the list. */
    previousRecord: string
    /** RecordDrawer's step to the record below in the list. */
    nextRecord: string
    /** RecordDrawer's place in the list: "3 of 24". */
    recordPosition: (index: number, total: number) => string
    /** MoreActions' button: the page's secondary actions on a phone. */
    moreActions: string
    /** The phone nav bar's round back button: "Back to Machines". */
    backTo: (page: string) => string
    /** A pager's context line: "Page 2 of 7", plus "(134 total)" when known. */
    pageContext: (page: number, totalPages: number, total?: number) => string
    previousPage: string
    /** A range filter's lower-end field, when the page names none. */
    rangeFrom: string
    /** A range filter's upper-end field, when the page names none. */
    rangeTo: string
    /** Prefix of an active-filter chip's accessible name: "Remove filter: Status: Active". */
    removeFilter: string
    resetFilters: string
    retry: string
    search: string
    /** Closes the filter panel/sheet; the filters already apply as they change. */
    showResults: string
    /** The view toggle's card button. */
    viewCards: string
    /** The view toggle's table button. */
    viewTable: string
    /** `true` in a table cell. */
    yes: string
};

export const DEFAULT_UI_LABELS: UiLabels = {
    activeFilters: "Active filters",
    apply: "Apply",
    breadcrumb: "Breadcrumb",
    cancel: "Cancel",
    clear: "Clear",
    clearSearch: "Clear search",
    close: "Close",
    create: "Create",
    download: "Download",
    filters: "Filters",
    forbidden: "You do not have permission to view this data.",
    loadError: "Failed to load data.",
    loading: "Loading",
    mainMenu: "Main menu",
    moreFilters: "More filters",
    nextPage: "Next page",
    no: "No",
    noData: "No data available.",
    noMatches: "No results match these filters.",
    noSearchMatches: "No results for this search.",
    notifications: "Notifications",
    notificationsUnread: count => `Notifications, ${count} unread`,
    notificationsEmpty: "You're all caught up",
    markAllRead: "Mark all read",
    openMenu: "Open menu",
    openRow: name => `Open ${name}`,
    openAsPage: "Open as page",
    previousRecord: "Previous",
    nextRecord: "Next",
    recordPosition: (index, total) => `${index} of ${total}`,
    moreActions: "More actions",
    backTo: page => `Back to ${page}`,
    pageContext: (page, totalPages, total) =>
        total === undefined ? `Page ${page} of ${totalPages}` : `Page ${page} of ${totalPages} (${total} total)`,
    previousPage: "Previous page",
    rangeFrom: "From",
    rangeTo: "To",
    removeFilter: "Remove filter",
    resetFilters: "Reset filters",
    retry: "Try again",
    search: "Search",
    showResults: "Show results",
    viewCards: "Card view",
    viewTable: "Table view",
    yes: "Yes"
};

/** Provide a getter (or ref) so the labels follow a locale switch. */
export const UI_LABELS: InjectionKey<MaybeRefOrGetter<Partial<UiLabels>>> = Symbol("aadalen-ui-labels");

export function useUiLabels (): ComputedRef<UiLabels> {
    const provided = inject(UI_LABELS, {});
    return computed(() => ({ ...DEFAULT_UI_LABELS, ...toValue(provided) }));
}
