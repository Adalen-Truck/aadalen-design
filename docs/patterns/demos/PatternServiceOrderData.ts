// One service job, as the record page shows it. In the portal it comes from
// the API, and the dates are formatted by the app.
import type { DetailTrackerStep } from "@aadalen/ui";

export const PATTERN_ORDER = {
    number: 40213,
    title: "Årskontroll av Linde H25 T",
    customer: "Bygg & Anlegg AS",
    machine: "Linde H25 T",
    serial: "H2X391F04512",
    date: "9. des. 2026",
    time: "08:00–11:00",
    technician: "Ole Martin Haugen",
    site: "Lillestrøm",
    address: "Industriveien 12",
    /** The current step waits on the reader, so it is drawn in warn. */
    steps: [
        { key: "bestilt", label: "Bestilt", state: "done", note: "2. des." },
        { key: "planlagt", label: "Planlagt", state: "done", note: "4. des." },
        { key: "utfores", label: "Utføres", state: "now", attention: true, note: "Venter på svaret ditt" },
        { key: "rapport", label: "Rapport klar", state: "todo" }
    ] satisfies DetailTrackerStep[],
    files: [
        { name: "Tilbud tilleggsarbeid 40213.pdf", meta: "PDF · 182 kB · i dag 09:40" },
        { name: "Løftekjetting venstre.jpg", meta: "Bilde · 2,4 MB · i dag 09:31" },
        { name: "Årskontroll 2025 – sertifikat.pdf", meta: "PDF · 96 kB · 12. des. 2025" }
    ]
};
