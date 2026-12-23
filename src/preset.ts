import Aura from "@openvue/themes/aura";
import { definePreset } from "@openvue/themes";

/** A Message severity in one of theme.css's status pairs (pale ground, dark text, the mark for the edge). */
function statusMessage (status: "info" | "ok" | "warn" | "danger") {
    const fg = `var(--color-status-${status}-fg)`;
    return {
        background: `var(--color-status-${status}-bg)`,
        borderColor: `color-mix(in oklab, ${fg} 25%, transparent)`,
        color: fg,
        shadow: "none",
        closeButton: { hoverBackground: `color-mix(in oklab, ${fg} 10%, transparent)`, focusRing: { color: fg, shadow: "none" } },
        outlined: { color: fg, borderColor: fg },
        simple: { color: fg },
    };
}

const LisaPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: "hsl(194, 15%, 96%)",
            100: "hsl(194, 20%, 90%)",
            200: "hsl(194, 25%, 82%)",
            300: "hsl(194, 30%, 72%)",
            400: "hsl(194, 30%, 61%)",
            500: "hsl(194, 30%, 50%)",
            600: "hsl(194, 35%, 38%)",
            700: "hsl(194, 38%, 28%)",
            800: "hsl(194, 40%, 20%)",
            900: "hsl(194, 40%, 14%)",
            950: "hsl(194, 42%, 8%)"
        },
        accent: {
            50: "hsl(46, 45%, 96%)",
            100: "hsl(46, 50%, 90%)",
            200: "hsl(46, 55%, 82%)",
            300: "hsl(46, 60%, 72%)",
            400: "hsl(46, 60%, 61%)",
            500: "hsl(46, 60%, 50%)",
            600: "hsl(46, 65%, 38%)",
            700: "hsl(46, 68%, 28%)",
            800: "hsl(46, 70%, 20%)",
            900: "hsl(46, 70%, 14%)",
            950: "hsl(46, 72%, 8%)"
        },
        green: {
            50: "hsl(93, 85%, 96%)",
            100: "hsl(93, 80%, 90%)",
            200: "hsl(93, 75%, 80%)",
            300: "hsl(93, 70%, 68%)",
            400: "hsl(93, 70%, 58%)",
            500: "hsl(93, 70%, 47%)",
            600: "hsl(93, 72%, 38%)",
            700: "hsl(93, 74%, 30%)",
            800: "hsl(93, 76%, 22%)",
            900: "hsl(93, 78%, 16%)",
            950: "hsl(93, 80%, 9%)"
        },
        yellow: {
            50: "hsl(47, 85%, 96%)",
            100: "hsl(47, 80%, 90%)",
            200: "hsl(47, 75%, 80%)",
            300: "hsl(47, 70%, 68%)",
            400: "hsl(47, 70%, 58%)",
            500: "hsl(47, 70%, 47%)",
            600: "hsl(47, 72%, 38%)",
            700: "hsl(47, 74%, 30%)",
            800: "hsl(47, 76%, 22%)",
            900: "hsl(47, 78%, 16%)",
            950: "hsl(47, 80%, 9%)"
        },
        red: {
            50: "hsl(0, 85%, 96%)",
            100: "hsl(0, 80%, 90%)",
            200: "hsl(0, 75%, 80%)",
            300: "hsl(0, 70%, 68%)",
            400: "hsl(0, 70%, 58%)",
            500: "hsl(0, 70%, 47%)",
            600: "hsl(0, 72%, 38%)",
            700: "hsl(0, 74%, 30%)",
            800: "hsl(0, 76%, 22%)",
            900: "hsl(0, 78%, 16%)",
            950: "hsl(0, 80%, 9%)"
        },
        blue: {
            50: "hsl(197, 85%, 96%)",
            100: "hsl(197, 80%, 90%)",
            200: "hsl(197, 75%, 80%)",
            300: "hsl(197, 70%, 68%)",
            400: "hsl(197, 70%, 58%)",
            500: "hsl(197, 70%, 47%)",
            600: "hsl(197, 72%, 38%)",
            700: "hsl(197, 74%, 30%)",
            800: "hsl(197, 76%, 22%)",
            900: "hsl(197, 78%, 16%)",
            950: "hsl(197, 80%, 9%)"
        },
        // The app-wide focus indicator: a SOLID accent outline. Everything that
        // is not a form field lands here — buttons, links, chips, table rows.
        //
        // It is deliberately not the handoff's "accent border + 3px accent-soft
        // ring": accent-soft on paper is 1.17:1, well under the 3:1 WCAG 2.2 SC
        // 1.4.11 asks of a focus indicator. That ring only works on an input
        // because it is paired with `border-color: accent` (6.6:1) and the
        // BORDER is the visible part -- see formField below. A button or a row
        // has no border to recolour, so the halo alone would be invisible.
        // Solid accent carries the same 6.6:1 and matches the hand-written
        // `.nav-chip` / `.dt-row` focus rules in theme.css.
        focusRing: { width: "2px", style: "solid", color: "var(--color-accent)", offset: "3px" },
        // formField is the shared semantic layer used by every input-style
        // component (InputText, Select, DatePicker, Textarea, ...). Setting
        // padding/radius here guarantees they all share the same height.
        formField: {
            paddingX: "0.875rem",
            // 40px on a desktop, 46px on a phone: see "Control density" in theme.css.
            paddingY: "var(--control-padding-y)",
            borderRadius: "var(--radius-control)",
            // The border colour is NOT set here: Aura declares it per colour
            // scheme, and its colorScheme.light value is emitted after a root-level
            // one and wins. See formField under colorScheme.light below.
            focusRing: {
                width: "3px",
                style: "solid",
                color: "var(--color-accent-soft)",
                offset: "0",
                shadow: "0 0 0 3px var(--color-accent-soft)",
            },
        },
        colorScheme: {
            light: {
                primary: {
                    color: "var(--color-accent)",
                    inverseColor: "var(--color-paper)",
                    hoverColor: "var(--color-accent-strong)",
                    activeColor: "var(--color-accent-ink)",
                },
                highlight: {
                    background: "var(--color-accent-soft)",
                    focusBackground: "var(--color-accent-soft)",
                    color: "var(--color-accent-ink)",
                    focusColor: "var(--color-accent-ink)",
                },
                // The light end of the neutral ramp is bridged to the ÅDALEN surface
                // tokens so generic component backgrounds/borders/hovers re-theme from
                // theme.css: 0 = raised content, 50 = page, 100 = sunken well, 200 =
                // border. The darker steps (400+) stay the neutral ramp.
                // Field edges. Aura's light scheme sets them to {surface.300}, which
                // the bridge below makes --color-border-2: the LIGHTEST border token,
                // about 1.1:1 against the field's own white fill, so every input,
                // select and textarea read as washed out. Controls get the strong
                // step. This lives here, not on the root formField: a root-level
                // value is emitted first and overwritten by Aura's colorScheme one
                // (the skeleton trap below) — which is how fields shipped with
                // border-2 while the preset said border-strong.
                formField: {
                    borderColor: "var(--color-border-strong)",
                    hoverBorderColor: "color-mix(in oklab, var(--color-text) 30%, var(--color-border-strong))",
                },
                surface: {
                    0: "var(--color-paper)",
                    50: "var(--color-canvas)",
                    100: "var(--color-sunken)",
                    200: "var(--color-border)",
                    300: "var(--color-border-2)",
                    400: "hsl(28, 3%, 63%)",
                    500: "var(--color-text-3)",
                    600: "var(--color-text-2)",
                    700: "var(--color-text)",
                    800: "hsl(28, 3%, 16%)",
                    900: "hsl(28, 3%, 10%)",
                    950: "hsl(28, 3%, 5%)"
                },
            },
        },
    },
    components: {
        // ─── Button ─────────────────────────────────────────────────────
        // The spec calls for a 42px base height with 600-weight label,
        // 10px corners, and a petrol primary with darker hover / active.
        // Text & link variants reuse the petrol family for inline actions.
        button: {
            root: {
                borderRadius: "var(--radius-control)",
                paddingX: "1rem",
                // The same height as a field beside it (theme.css, "Control density").
                paddingY: "var(--button-padding-y)",
                gap: "0.5rem",
                label: { fontWeight: "600" },
                sm: { paddingX: "0.75rem", paddingY: "0.375rem", fontSize: "var(--text-sm)" },
                lg: { paddingX: "1.25rem", paddingY: "0.75rem", fontSize: "1rem" },
                // Petrol primary — all bridged to the accent tokens (theme.css).
                primary: {
                    background: "var(--color-accent)",
                    hoverBackground: "var(--color-accent-strong)",
                    activeBackground: "var(--color-accent-ink)",
                    borderColor: "var(--color-accent)",
                    hoverBorderColor: "var(--color-accent-strong)",
                    activeBorderColor: "var(--color-accent-ink)",
                    color: "var(--color-paper)",
                    hoverColor: "var(--color-paper)",
                    activeColor: "var(--color-paper)",
                    // No focusRing here: Aura's own is {primary.color}, the
                    // solid accent outline the root focusRing describes (8.98:1
                    // on paper). An accent-soft ring was 1.15:1, invisible.
                },
            },
            // Ghost / outlined buttons — quiet petrol-on-paper.
            //
            // `borderColor` is a plain `root` token, but the label colour and
            // the hover/active backgrounds are declared by Aura under
            // `colorScheme.light`, so overriding those at `root` is silently
            // discarded — both land in the same `:root` rule and Aura's is
            // emitted last. They therefore live in the colorScheme block below.
            // Aura's label colour is {surface.500}, a MUTED grey, which is why
            // outlined buttons read as disabled until it is overridden there.
            // (Same trap as skeleton; see the note there for how to verify.)
            outlined: {
                primary: {
                    borderColor: "var(--color-border)",
                },
                secondary: {
                    borderColor: "var(--color-border)",
                },
            },
            colorScheme: {
                light: {
                    // The danger button: the dulled status red, never Aura's
                    // bright {red.500} (red is the logo's). White on
                    // status-danger-fg is 7.6:1.
                    root: {
                        danger: {
                            background: "var(--color-status-danger-fg)",
                            hoverBackground: "color-mix(in oklab, var(--color-status-danger-fg) 88%, black)",
                            activeBackground: "color-mix(in oklab, var(--color-status-danger-fg) 78%, black)",
                            borderColor: "var(--color-status-danger-fg)",
                            hoverBorderColor: "color-mix(in oklab, var(--color-status-danger-fg) 88%, black)",
                            activeBorderColor: "color-mix(in oklab, var(--color-status-danger-fg) 78%, black)",
                            color: "var(--color-paper)",
                            hoverColor: "var(--color-paper)",
                            activeColor: "var(--color-paper)",
                            // The outline in the danger text colour: the pale
                            // danger-bg ring was 1.17:1 on paper, invisible.
                            focusRing: {
                                color: "var(--color-status-danger-fg)",
                                shadow: "none",
                            },
                        },
                    },
                    // Text variants — inline actions ("Se detaljer", a dialog's
                    // "Avbryt"). Here, not at `root`: Aura declares them under
                    // colorScheme.light, and a root-level value was silently
                    // discarded, which left secondary text buttons Aura's muted
                    // grey and their hover the canvas (0.9.1).
                    text: {
                        primary: {
                            color: "var(--color-accent-strong)",
                            hoverBackground: "var(--color-accent-soft)",
                            activeBackground: "var(--color-accent-soft)",
                        },
                        secondary: {
                            color: "var(--color-accent-strong)",
                            hoverBackground: "var(--color-accent-soft)",
                            activeBackground: "var(--color-accent-soft)",
                        },
                        danger: {
                            color: "var(--color-status-danger-fg)",
                            hoverBackground: "var(--color-status-danger-bg)",
                            activeBackground: "var(--color-status-danger-bg)",
                        },
                    },
                    // Link variant — "Track order" style minimal CTA. Same trap as text.
                    link: {
                        color: "var(--color-accent-strong)",
                        hoverColor: "var(--color-accent-ink)",
                        activeColor: "var(--color-accent-ink)",
                    },
                    outlined: {
                        // Outlined buttons sit ON paper cards, so Aura's
                        // surface-50 hover is a ~4% lightness step — invisible on a
                        // small icon-only button. Sunken is a clear step, with a
                        // deeper press so hover and active stay distinguishable.
                        // `color` is the full text ramp, not Aura's muted
                        // {surface.500}: an outlined button is a real action and
                        // should not read as disabled.
                        primary: {
                            color: "var(--color-accent-strong)",
                            hoverBackground: "var(--color-canvas)",
                            activeBackground: "var(--color-sunken)",
                        },
                        secondary: {
                            color: "var(--color-text)",
                            hoverBackground: "var(--color-sunken)",
                            activeBackground: "color-mix(in oklab, var(--color-sunken) 70%, var(--color-border))",
                        },
                        danger: {
                            color: "var(--color-status-danger-fg)",
                            borderColor: "color-mix(in oklab, var(--color-status-danger-fg) 30%, var(--color-border))",
                            hoverBackground: "var(--color-status-danger-bg)",
                            activeBackground: "var(--color-status-danger-bg)",
                        },
                    },
                },
            },
        },

        // ─── Message ───────────────────────────────────────────────────
        // A form's or a dialog's message, in the kit's status pairs like Tag
        // and Callout, not Aura's yellow, cyan and lime and its own reds
        // (0.9.1). Under colorScheme.light, where Aura declares them.
        message: {
            colorScheme: {
                light: {
                    info: statusMessage("info"),
                    success: statusMessage("ok"),
                    warn: statusMessage("warn"),
                    error: statusMessage("danger"),
                },
            },
        },

        // ─── ToggleSwitch ──────────────────────────────────────────────
        // Aura's off track is {surface.300}, which the preset maps to a border
        // grey: about 1.1:1 on white, so an off switch all but vanished. A
        // control needs 3:1; the muted text grey mixed toward paper gives 3.2:1
        // (0.9.1). The on track is the accent, as Aura's {primary.color}.
        toggleswitch: {
            colorScheme: {
                light: {
                    root: {
                        background: "color-mix(in oklab, var(--color-text-3) 75%, var(--color-paper))",
                        hoverBackground: "color-mix(in oklab, var(--color-text-3) 90%, var(--color-paper))",
                        checkedBackground: "var(--color-accent)",
                        checkedHoverBackground: "var(--color-accent-strong)",
                    },
                },
            },
        },

        // ─── ToggleButton (and SelectButton, built of them) ─────────────
        // Aura's chosen option is a white chip on a {surface.100} track, about
        // 1.1:1, with the others in {surface.500}: «Ja | Nei» read as two
        // greys (portal QA, 2026-12-23). The chip stays white — the accent read
        // as a primary button — but the track is a step darker (the muted text
        // grey 12% into the well), the chip gets a fine edge (the control edge at
        // half strength) and a soft shadow, and its word is ink while the others are `text-2` (4.8:1 on
        // the track). One weight for both, so moving the choice moves nothing.
        togglebutton: {
            content: {
                checkedShadow: "0 1px 3px rgb(20 28 36 / 0.16), 0 0 0 1px color-mix(in oklab, var(--color-border-strong) 50%, transparent)",
            },
            colorScheme: {
                light: {
                    root: {
                        background: "color-mix(in oklab, var(--color-text-3) 12%, var(--color-sunken))",
                        hoverBackground: "color-mix(in oklab, var(--color-text-3) 12%, var(--color-sunken))",
                        checkedBackground: "color-mix(in oklab, var(--color-text-3) 12%, var(--color-sunken))",
                        borderColor: "color-mix(in oklab, var(--color-text-3) 12%, var(--color-sunken))",
                        checkedBorderColor: "color-mix(in oklab, var(--color-text-3) 12%, var(--color-sunken))",
                        color: "var(--color-text-2)",
                        hoverColor: "var(--color-text)",
                        checkedColor: "var(--color-text)",
                    },
                    content: {
                        checkedBackground: "var(--color-paper)",
                    },
                    icon: {
                        color: "var(--color-text-2)",
                        hoverColor: "var(--color-text)",
                        checkedColor: "var(--color-text)",
                    },
                },
            },
        },

        // ─── Card ──────────────────────────────────────────────────────
        // Bridged to the ÅDALEN tokens (theme.css) so cards re-theme from there:
        // background = the raised-content surface, radius = the card radius, text =
        // the text ramp. The border + shadow live in theme.css's `.p-card` rule.
        card: {
            root: {
                background: "var(--color-paper)",
                color: "var(--color-text)",
                borderRadius: "var(--radius-card)",
                shadow: "none",
            },
            body: {
                padding: "var(--card-padding)",
                gap: "1rem",
            },
            title: {
                fontSize: "1.25rem",
                fontWeight: "600",
            },
            subtitle: {
                color: "var(--color-text-2)",
            },
        },

        // ─── Tag (status pills) ────────────────────────────────────────
        // Re-tint each severity to the spec's status palette, one token pair
        // per severity. Brand red is reserved for the logo; danger uses the
        // handoff's separate dulled red (see the `danger` note below).
        //
        // The shape lives at `root`, where Aura declares it. The severities
        // live under `colorScheme.light`, also where Aura declares them: set
        // at the top level of `tag` they were emitted first and overwritten by
        // Aura's own {green.700} on {green.100} (4.07:1, under AA) — the same
        // trap as the outlined button and the skeleton.
        tag: {
            root: {
                borderRadius: "9999px",
                padding: "0.125rem 0.5rem",
                // 12px on every screen (theme.css, Type scale): 0.75rem was
                // 10.5px on a computer.
                fontSize: "var(--text-xs)",
                fontWeight: "600",
                gap: "0.375rem",
            },
            colorScheme: {
                light: {
                    success: {
                        background: "var(--color-status-ok-bg)",
                        color: "var(--color-status-ok-fg)",
                    },
                    warn: {
                        background: "var(--color-status-warn-bg)",
                        color: "var(--color-status-warn-fg)",
                    },
                    info: {
                        background: "var(--color-status-info-bg)",
                        color: "var(--color-status-info-fg)",
                    },
                    // Danger carries the handoff's dulled red (#93291f on
                    // #fbe9e7), NOT brand red -- that stays logo-only. Danger
                    // used to borrow the warn palette to avoid "an aggressive
                    // red", but that made overdue and due-soon the same colour,
                    // which is the one distinction the status ramp exists to draw.
                    danger: {
                        background: "var(--color-status-danger-bg)",
                        color: "var(--color-status-danger-fg)",
                    },
                    secondary: {
                        background: "var(--color-sunken)",
                        color: "var(--color-text-3)",
                    },
                },
            },
        },

        // ─── Skeleton ──────────────────────────────────────────────────
        // Aura fills skeletons with {surface.200}, which this preset bridges
        // to --color-border — a COOL grey (oklch hue 250) that reads blue-ish
        // against the warm surface ramp. Loading placeholders use the warm
        // recessed neutral instead so they blend with the cards they stand in
        // for, and the shimmer sweeps in paper rather than pure white for the
        // same reason.
        //
        // `background` and `animationBackground` MUST be overridden inside
        // `colorScheme.light`, not at `root`: Aura declares them there, and
        // both declarations land in the same `:root` rule, so a root-level
        // override is emitted FIRST and then overwritten by Aura's own
        // `--p-skeleton-background: var(--p-surface-200)`. `borderRadius` is
        // the opposite case — Aura declares it at `root`, so it is overridden
        // there. Verify with Theme.getComponent("skeleton") after any change:
        // the generated rule must contain exactly one declaration per token.
        skeleton: {
            root: {
                // Aura's default is {content.border.radius} = 6px, which is too
                // tight for the block placeholders that stand in for cards and
                // is why call sites hand-add a radius. 12px is right for text
                // lines and small blocks; card-sized skeletons still opt up to
                // `rounded-card` explicitly.
                borderRadius: "var(--radius-control)",
            },
            colorScheme: {
                light: {
                    root: {
                        background: "var(--color-sunken)",
                        animationBackground: "color-mix(in oklab, var(--color-paper) 40%, transparent)",
                    },
                },
            },
        },

        // InputText / Select / DatePicker / Textarea all inherit padding,
        // border-radius and focus-ring from semantic.formField above, so
        // no per-component overrides are needed here.
    },
});

export default LisaPreset;

/**
 * OpenVue's theme options, passed with the preset:
 * `app.use(OpenVue, { theme: { preset: LisaPreset, options: lisaThemeOptions } })`.
 *
 * - **Light only.** The kit has no dark palette (0.14.0 removed a dormant one that mapped the
 *   lightest surface to white). Without a `darkModeSelector`, OpenVue follows the system's dark
 *   mode and every field, checkbox and divider turns dark on a light page (TryggJobb's sign-in,
 *   2026-12-07). The selector names a class no app sets. theme.css declares
 *   `color-scheme: light` and the head `only light`, so the browser draws its own controls and
 *   scrollbars light and does not darken the page on its own (Chrome's auto dark theme).
 * - **One cascade layer**, `openvue`, between Tailwind's base and its utilities: a component
 *   keeps its own look over the base styles, and a utility class on it still applies. The app's
 *   stylesheet declares the order first: `@layer theme, base, openvue, components, utilities;`.
 */
export const lisaThemeOptions = {
    darkModeSelector: ".aadalen-dark",
    cssLayer: { name: "openvue", order: "theme, base, openvue" }
} as const;