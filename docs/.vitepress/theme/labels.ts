import type { UiLabels } from "../../../src/labels";

/**
 * The kit's own words in Norwegian, as the apps provide them (the portal's
 * apps/web/src/app/ui-labels.ts reads the same keys from its nb locale), so a
 * demo reads like the app it comes from rather than the kit's English defaults.
 */
export const NB_UI_LABELS: UiLabels = {
    activeFilters: "Aktive filtre",
    apply: "Bruk",
    breadcrumb: "Brødsmulesti",
    cancel: "Avbryt",
    clear: "Tøm",
    clearSearch: "Tøm søket",
    close: "Lukk",
    create: "Opprett",
    download: "Last ned",
    filters: "Filtre",
    forbidden: "Du har ikke tilgang til disse dataene.",
    loadError: "Kunne ikke hente data.",
    loading: "Laster",
    mainMenu: "Hovedmeny",
    moreFilters: "Flere filtre",
    nextPage: "Neste side",
    no: "Nei",
    noData: "Ingen data.",
    noMatches: "Ingen treff for disse filtrene.",
    noSearchMatches: "Ingen treff for dette søket.",
    notifications: "Varsler",
    notificationsUnread: count => `Varsler, ${count} uleste`,
    notificationsEmpty: "Du er à jour",
    markAllRead: "Merk alle som lest",
    openMenu: "Åpne meny",
    openRow: name => `Åpne ${name}`,
    moreActions: "Flere handlinger",
    backTo: page => `Tilbake til ${page}`,
    pageContext: (page, totalPages, total) =>
        total === undefined ? `Side ${page} av ${totalPages}` : `Side ${page} av ${totalPages} (${total} totalt)`,
    previousPage: "Forrige side",
    rangeFrom: "Fra",
    rangeTo: "Til",
    removeFilter: "Fjern filter",
    resetFilters: "Nullstill filtre",
    retry: "Prøv igjen",
    search: "Søk",
    showResults: "Vis resultater",
    viewCards: "Kortvisning",
    viewTable: "Tabellvisning",
    yes: "Ja"
};
