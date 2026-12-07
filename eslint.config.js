import config from "@drwade/eslint-config";

// Guard the design-token vocabulary: hand-written classes use the semantic
// tokens from src/styles/theme.css (surfaces paper/canvas/sunken,
// text/text-2/text-3, border/border-2, accent*, status-*), NOT raw Tailwind
// palette scales (surface-N00, primary-N00, gray/slate/red/…-N00). This keeps
// every app re-themable from one file.
// Scope: string LITERALS, i.e. classes in <script> (`:class` bindings, class
// consts, class-returning helpers). Static template `class="…"` attributes are
// VLiteral nodes the JS `Literal` selector can't see; review catches those.
// Directional borders are spelled out as alternatives: a nested optional group
// like `border(-[lrtb])?` silently breaks esquery's selector-regex parser.
const OFF_TOKEN_CLASS = String.raw`(bg|text|border|border-l|border-r|border-t|border-b|border-x|border-y|border-s|border-e|ring|from|to|via|divide|placeholder|fill|stroke|outline|decoration|shadow)-(surface|primary|gray|neutral|slate|zinc|stone|red|green|emerald|rose|amber|yellow|orange|blue|sky|cyan|teal|indigo|violet|purple|pink|lime)-[0-9]{1,3}`;

export default [
    ...config,
    {
        // The OpenVue preset legitimately names the palette scales.
        files: ["src/**/*.{vue,ts}"],
        ignores: ["src/preset.ts"],
        rules: {
            "no-restricted-syntax": [
                "error",
                {
                    selector: `Literal[value=/\\b${OFF_TOKEN_CLASS}\\b/]`,
                    message: "Use a design token from src/styles/theme.css (text-text-3, border-border, bg-accent-soft, bg-status-ok-bg …), not a raw Tailwind palette scale."
                }
            ]
        }
    },
    {
        ignores: ["**/dist/**", "**/coverage/**", "**/.vitepress/cache/**"]
    }
];
