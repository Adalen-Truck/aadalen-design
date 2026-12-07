// The service list's data and state, shared by the desktop screen and the
// phone one. In the portal the rows come from the API and the words from the
// app's i18n; the state below is what such a page holds.
import { computed, ref, watch } from "vue";

import { matchesSearch, type DetailStatusTone } from "@aadalen/ui";

export type ServiceStatus = "venter" | "planlagt" | "pagar" | "utfort" | "hoppet";

export type ServiceOrder = {
    number: number
    type: string
    machine: string
    serial: string
    site: string
    day: number
    month: string
    status: ServiceStatus
    /** Known once the job is invoiced. */
    cost?: string
};

/** Each status's words and tone: `warn` only for what waits on the reader. */
export const STATUS: Record<ServiceStatus, { label: string; tone: DetailStatusTone; icon?: string; upcoming: boolean }> = {
    venter: { label: "Venter på deg", tone: "warn", upcoming: true },
    planlagt: { label: "Planlagt", tone: "info", icon: "pi pi-calendar", upcoming: true },
    pagar: { label: "Pågår", tone: "info", icon: "pi pi-wrench", upcoming: true },
    utfort: { label: "Utført", tone: "ok", upcoming: false },
    hoppet: { label: "Hoppet over", tone: "neutral", upcoming: false }
};

export const ORDERS: ServiceOrder[] = [
    { number: 40213, type: "Årskontroll", machine: "Linde H25 T", serial: "H2X391F04512", site: "Lillestrøm", day: 9, month: "des", status: "venter" },
    { number: 40227, type: "Service 1000 t", machine: "Linde E20 PH", serial: "H2X386T08821", site: "Lillestrøm", day: 11, month: "des", status: "planlagt" },
    { number: 40231, type: "Reparasjon", machine: "Toyota Traigo 48", serial: "7FBEST18-61204", site: "Drammen", day: 12, month: "des", status: "pagar" },
    { number: 40240, type: "Årskontroll", machine: "Linde H25 T", serial: "H2X391F04498", site: "Lillestrøm", day: 16, month: "des", status: "planlagt" },
    { number: 40244, type: "Årskontroll", machine: "Still RX20-16", serial: "516216002781", site: "Hamar", day: 18, month: "des", status: "planlagt" },
    { number: 40252, type: "Service 500 t", machine: "Linde T20 SP", serial: "1311B05117", site: "Drammen", day: 7, month: "jan", status: "planlagt" },
    { number: 40258, type: "Årskontroll", machine: "Linde R14", serial: "1158F09344", site: "Lillestrøm", day: 13, month: "jan", status: "planlagt" },
    { number: 40188, type: "Reparasjon", machine: "Linde H25 T", serial: "H2X391F04512", site: "Lillestrøm", day: 21, month: "nov", status: "utfort", cost: "4 120 kr" },
    { number: 40171, type: "Årskontroll", machine: "Linde E20 PH", serial: "H2X386T08821", site: "Lillestrøm", day: 14, month: "nov", status: "utfort", cost: "2 890 kr" },
    { number: 40166, type: "Service 1000 t", machine: "Toyota Traigo 48", serial: "7FBEST18-61204", site: "Drammen", day: 6, month: "nov", status: "utfort", cost: "8 745 kr" },
    { number: 40152, type: "Årskontroll", machine: "Linde R14", serial: "1158F09344", site: "Lillestrøm", day: 29, month: "okt", status: "hoppet" },
    { number: 40139, type: "Reparasjon", machine: "Still RX20-16", serial: "516216002781", site: "Hamar", day: 17, month: "okt", status: "utfort", cost: "12 480 kr" },
    { number: 40121, type: "Service 500 t", machine: "Linde T20 SP", serial: "1311B05117", site: "Drammen", day: 2, month: "okt", status: "utfort", cost: "3 310 kr" },
    { number: 40117, type: "Årskontroll", machine: "Linde H25 T", serial: "H2X391F04498", site: "Lillestrøm", day: 26, month: "sep", status: "utfort", cost: "2 890 kr" }
];

export const SITES = ["Lillestrøm", "Drammen", "Hamar"];

const PAGE_SIZE = 6;

/** Every row opens the record page pattern: the site's own page stands in for the order. */
export const RECORD_PAGE = "/patterns/record-page.html";

export function usePatternServiceList () {
    const search = ref("");
    const status = ref<"alle" | ServiceStatus>("alle");
    /** A secondary filter, set from the start so the active-filter row shows. */
    const site = ref<string | null>("Lillestrøm");
    const page = ref(1);

    const searched = computed(() => ORDERS.filter(order =>
        (site.value === null || order.site === site.value)
        && matchesSearch([`Ordre ${order.number}`, order.type, order.machine, order.serial, order.site], search.value)));

    /** Counts over everything but the status, so each chip says what it would show. */
    const statusOptions = computed(() => {
        const count = (key: ServiceStatus) => searched.value.filter(order => order.status === key).length;
        return [
            { label: "Alle", value: "alle" as const, count: searched.value.length },
            { label: "Venter på deg", value: "venter" as const, count: count("venter"), attention: true },
            { label: "Planlagt", value: "planlagt" as const, count: count("planlagt") },
            { label: "Pågår", value: "pagar" as const, count: count("pagar") },
            { label: "Utført", value: "utfort" as const, count: count("utfort") }
        ];
    });

    const matches = computed(() => searched.value.filter(order => status.value === "alle" || order.status === status.value));
    const totalPages = computed(() => Math.max(1, Math.ceil(matches.value.length / PAGE_SIZE)));
    const pageRows = computed(() => matches.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE));

    /** The page's rows, grouped as the portal groups them. Empty groups drop out. */
    const groups = computed(() => [
        { key: "kommende", label: "Kommende", rows: pageRows.value.filter(order => STATUS[order.status].upcoming) },
        { key: "historikk", label: "Historikk", rows: pageRows.value.filter(order => !STATUS[order.status].upcoming) }
    ].filter(group => group.rows.length > 0));

    /** The secondary filters in force; the status chips already show theirs lit. */
    const activeChips = computed(() => (site.value ? [{ key: "site", label: `Sted: ${site.value}` }] : []));
    const hasFilters = computed(() => status.value !== "alle" || site.value !== null);

    // A narrower list starts again from its first page.
    watch([search, status, site], () => { page.value = 1; });

    function resetFilters (): void {
        status.value = "alle";
        site.value = null;
    }

    function clearNoMatch (): void {
        if (hasFilters.value) resetFilters();
        else search.value = "";
    }

    return {
        search, status, site, page, statusOptions, matches, totalPages, groups, activeChips, hasFilters,
        resetFilters, clearNoMatch
    };
}
