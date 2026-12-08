import type { DetailStatusTone } from "@aadalen/ui";

/** Not part of any example: the machines RecordDrawerDemo lists and opens. */
export type DemoMachine = {
    id: string
    model: string
    category: string
    serial: string
    location: string
    hours: number
    customer: string | null
    status: { label: string; tone: DetailStatusTone }
};

export const machines: DemoMachine[] = [
    { id: "1", model: "Linde H25", category: "Motvektstruck", serial: "H2X391F01234", location: "Trondheim", hours: 6850, customer: "Bygg & Anlegg AS", status: { label: "Utleid", tone: "info" } },
    { id: "2", model: "Linde E20", category: "Elektrisk motvekt", serial: "E1X386W05521", location: "Trondheim", hours: 2140, customer: null, status: { label: "Ledig", tone: "ok" } },
    { id: "3", model: "Genie GS-1932", category: "Sakselift", serial: "GS3013A-118204", location: "Orkanger", hours: 412, customer: "Trøndelag Elektro AS", status: { label: "Utleid", tone: "info" } },
    { id: "4", model: "JLG 450AJ", category: "Bomlift", serial: "0300241876", location: "Steinkjer", hours: 3378, customer: null, status: { label: "På service", tone: "warn" } },
    { id: "5", model: "Manitou MT 1440", category: "Teleskoptruck", serial: "MAN1440-77215", location: "Orkanger", hours: 1587, customer: "Fosen Betong AS", status: { label: "Utleid", tone: "info" } }
];
