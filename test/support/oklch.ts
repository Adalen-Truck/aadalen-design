/** WCAG contrast between two theme.css colours given as `oklch(L C H)`. */

const RE = /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)/;

/** Linear sRGB of an oklch colour, clamped to the gamut. */
function linear (value: string): [number, number, number] {
    const match = RE.exec(value);
    if (!match) throw new Error(`not an oklch() colour: ${value}`);
    const [L, C, h] = match.slice(1).map(Number) as [number, number, number];
    const a = C * Math.cos(h * Math.PI / 180);
    const b = C * Math.sin(h * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    const clamp = (x: number): number => Math.min(1, Math.max(0, x));
    return [
        clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
        clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
        clamp(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    ];
}

const luminance = (value: string): number => {
    const [r, g, b] = linear(value);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast (a: string, b: string): number {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
    return (hi + 0.05) / (lo + 0.05);
}

/** `color-mix(in oklab, a p%, b)` of two oklch colours, as an oklch colour. */
export function mixOklab (a: string, percent: number, b: string): string {
    const lab = (value: string): [number, number, number] => {
        const match = RE.exec(value);
        if (!match) throw new Error(`not an oklch() colour: ${value}`);
        const [L, C, h] = match.slice(1).map(Number) as [number, number, number];
        return [L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)];
    };
    const p = percent / 100;
    const [la, aa, ba] = lab(a);
    const [lb, ab, bb] = lab(b);
    const L = la * p + lb * (1 - p);
    const A = aa * p + ab * (1 - p);
    const B = ba * p + bb * (1 - p);
    const hue = (Math.atan2(B, A) * 180 / Math.PI + 360) % 360;
    return `oklch(${L} ${Math.hypot(A, B)} ${hue})`;
}
