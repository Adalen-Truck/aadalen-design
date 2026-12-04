import { unref, type MaybeRefOrGetter } from "vue";

export const DEFAULT_DISPLAY_FALLBACK = "—";

export type DateFormatterOptions = {
    /** App locale shorthand ("nb", "sv", "en") or BCP-47 tag; reactive sources supported. */
    locale?: MaybeRefOrGetter<string>
    dateStyle?: Intl.DateTimeFormatOptions["dateStyle"]
    timeStyle?: Intl.DateTimeFormatOptions["timeStyle"]
    fallback?: string
};

const LOCALE_BCP47: Record<string, string> = {
    nb: "nb-NO",
    sv: "sv-SE",
    en: "en-GB"
};

function toBcp47 (raw: string): string {
    return LOCALE_BCP47[raw] ?? raw;
}

/**
 * Locale-aware date/number formatting shared by apps/web.
 * Locale defaults to "nb-NO"; apps with i18n pass a reactive locale getter.
 */
export function useDateFormatter (options: DateFormatterOptions = {}) {
    const {
        locale = "nb-NO",
        dateStyle = "medium",
        timeStyle,
        fallback = DEFAULT_DISPLAY_FALLBACK
    } = options;

    function resolveLocale (): string {
        const raw = typeof locale === "function" ? locale() : unref(locale);
        return toBcp47(String(raw));
    }

    function toDate (value: string | Date | null | undefined): Date | null {
        if (!value) {
            return null;
        }
        const date = value instanceof Date ? value : new Date(value);
        return Number.isNaN(date.getTime()) ? null : date;
    }

    function formatDate (value: string | Date | null | undefined): string {
        const date = toDate(value);
        if (!date) {
            return fallback;
        }
        return new Intl.DateTimeFormat(resolveLocale(), { dateStyle, timeStyle }).format(date);
    }

    function formatDateTime (value: string | Date | null | undefined): string {
        const date = toDate(value);
        if (!date) {
            return fallback;
        }
        return new Intl.DateTimeFormat(resolveLocale(), {
            dateStyle,
            timeStyle: timeStyle ?? "short"
        }).format(date);
    }

    function formatMonth (value: string | Date | null | undefined): string {
        const date = toDate(value);
        if (!date) {
            return fallback;
        }
        return new Intl.DateTimeFormat(resolveLocale(), { month: "short", year: "numeric" }).format(date);
    }

    function formatDuration (ms: number | null | undefined): string {
        if (typeof ms !== "number" || Number.isNaN(ms) || ms < 0) {
            return fallback;
        }
        if (ms < 1000) {
            return `${Math.round(ms)}ms`;
        }
        const totalSeconds = Math.floor(ms / 1000);
        if (totalSeconds < 60) {
            return `${totalSeconds}s`;
        }
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}m ${seconds}s`;
    }

    function formatNumber (value: number | null | undefined): string {
        if (typeof value !== "number" || Number.isNaN(value)) {
            return fallback;
        }
        return new Intl.NumberFormat(resolveLocale()).format(value);
    }

    return {
        formatDate,
        formatDateTime,
        formatMonth,
        formatDuration,
        formatNumber
    };
}
