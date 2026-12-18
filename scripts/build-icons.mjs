// Writes icons/<app>/ from profil/apps.json and the Å symbol in logo/: every
// icon an app's head links to, on the app's own ground. `pnpm icons` after
// changing apps.json, the symbol or this script; test/icons.spec.ts fails when
// a file is stale.
//
//   node scripts/build-icons.mjs          write icons/
//   node scripts/build-icons.mjs --check  exit 1 if a file differs
//
// The symbol is a raster (1721 px, the portal's favicon source) until the
// manual's owner supplies the vector (tokens.json `open`). It is two colours,
// its red ground and its white Å, with the edges between them anti-aliased.
// An app's icon maps those two onto the app's ground and glyph pixel by pixel:
// the same mark, recoloured, never redrawn.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

import sharp from "sharp";

const root = new URL("../", import.meta.url);
export const appsPath = fileURLToPath(new URL("profil/apps.json", root));
export const tokensPath = fileURLToPath(new URL("profil/tokens.json", root));
export const iconsDir = fileURLToPath(new URL("icons/", root));

/** The symbol file's own two colours (measured, not the manual's red). */
const SOURCE_GROUND = [217, 37, 41];
const SOURCE_GLYPH = [254, 255, 253];

/** The share card's backdrop: the apps' canvas. */
const CARD_BACKDROP = "#FAFBFB";

/**
 * The files of one app's icon set. `round` is the symbol as it is, a disc with
 * transparent corners: tabs and bookmarks. `filled` fills the square with the
 * ground and puts the Å inside the maskable safe zone: home screens, which
 * crop to their own shape.
 */
export const ICON_FILES = [
    "favicon.ico",
    "favicon-96x96.png",
    "icon-192.png",
    "icon-512.png",
    "apple-touch-icon.png",
    "icon-maskable-192.png",
    "icon-maskable-512.png",
    "og-image.png"
];

/** How much of a filled icon the symbol's disc covers. The Å then sits inside the 80 % safe zone of a maskable icon. */
const FILLED_SCALE = 0.8;

const hexRgb = hex => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16));

export function loadApps () {
    return JSON.parse(readFileSync(appsPath, "utf8"));
}

/** A colour name in tokens.json, or a hex given as is. */
export function colourHex (tokens, name) {
    if (/^#[0-9A-F]{6}$/i.test(name)) return name.toUpperCase();
    const colour = tokens.color[name];
    if (!colour) throw new Error(`apps.json: "${name}" is not a colour in tokens.json`);
    return colour.hex;
}

/** The symbol, recoloured: raw RGBA at full size. */
async function recolouredSymbol (symbolPath, groundHex, glyphHex) {
    const { data, info } = await sharp(symbolPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const ground = hexRgb(groundHex);
    const glyph = hexRgb(glyphHex);
    const out = Buffer.alloc(data.length);
    // The green channel separates the two source colours best (37 against 255).
    const span = SOURCE_GLYPH[1] - SOURCE_GROUND[1];
    for (let i = 0; i < data.length; i += 4) {
        const t = Math.min(1, Math.max(0, (data[i + 1] - SOURCE_GROUND[1]) / span));
        for (let c = 0; c < 3; c++) out[i + c] = Math.round(ground[c] + (glyph[c] - ground[c]) * t);
        out[i + 3] = data[i + 3];
    }
    return { data: out, width: info.width, height: info.height };
}

const raw = symbol => sharp(symbol.data, { raw: { width: symbol.width, height: symbol.height, channels: 4 } });

/** PNG options that give the same bytes on every run. */
const PNG = { compressionLevel: 9, palette: false };

async function roundPng (symbol, size) {
    return raw(symbol).resize(size, size, { kernel: "lanczos3" }).png(PNG).toBuffer();
}

/** The symbol with every pixel opaque: outside the disc it is already the ground, so a filled icon has no seam at the disc's soft edge. */
function opaque (symbol) {
    const data = Buffer.from(symbol.data);
    for (let i = 3; i < data.length; i += 4) data[i] = 255;
    return { ...symbol, data };
}

async function filledPng (symbol, size, groundHex) {
    const disc = Math.round(size * FILLED_SCALE);
    const inner = await raw(opaque(symbol)).resize(disc, disc, { kernel: "lanczos3" }).png().toBuffer();
    const offset = Math.round((size - disc) / 2);
    return sharp({ create: { width: size, height: size, channels: 4, background: groundHex } })
        .composite([{ input: inner, left: offset, top: offset }])
        .png(PNG)
        .toBuffer();
}

/**
 * 1200 × 630, the symbol on the canvas: what a link pasted in Teams shows.
 * The disc's soft edge is blended onto the backdrop here, in integers: libvips'
 * own composite rounds differently from one CPU to the next, and the icons are
 * checked byte for byte.
 */
async function shareCard (symbol) {
    const width = 1200;
    const height = 630;
    const disc = 360;
    const inner = await raw(symbol).resize(disc, disc, { kernel: "lanczos3" }).raw().toBuffer();
    const backdrop = hexRgb(CARD_BACKDROP);
    const card = Buffer.alloc(width * height * 4);
    for (let i = 0; i < card.length; i += 4) {
        card.set(backdrop, i);
        card[i + 3] = 255;
    }
    const left = (width - disc) / 2;
    const top = (height - disc) / 2;
    for (let y = 0; y < disc; y++) {
        for (let x = 0; x < disc; x++) {
            const from = (y * disc + x) * 4;
            const to = ((top + y) * width + left + x) * 4;
            const alpha = inner[from + 3];
            for (let c = 0; c < 3; c++) {
                card[to + c] = Math.round((inner[from + c] * alpha + backdrop[c] * (255 - alpha)) / 255);
            }
        }
    }
    return sharp(card, { raw: { width, height, channels: 4 } }).png(PNG).toBuffer();
}

/** An .ico holding PNG images (every browser since IE 11 reads them). */
export function icoFromPngs (images) {
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(images.length, 4);
    const entries = [];
    let offset = 6 + 16 * images.length;
    for (const { size, png } of images) {
        const entry = Buffer.alloc(16);
        entry.writeUInt8(size >= 256 ? 0 : size, 0);
        entry.writeUInt8(size >= 256 ? 0 : size, 1);
        entry.writeUInt8(0, 2);
        entry.writeUInt8(0, 3);
        entry.writeUInt16LE(1, 4);
        entry.writeUInt16LE(32, 6);
        entry.writeUInt32LE(png.length, 8);
        entry.writeUInt32LE(offset, 12);
        entries.push(entry);
        offset += png.length;
    }
    return Buffer.concat([header, ...entries, ...images.map(image => image.png)]);
}

/** Every icon file of one app, by file name. */
export async function renderAppIcons (app, { tokens, symbolPath }) {
    const groundHex = colourHex(tokens, app.ground);
    const glyphHex = colourHex(tokens, app.glyph);
    const symbol = await recolouredSymbol(symbolPath, groundHex, glyphHex);
    const ico = await Promise.all([16, 32, 48].map(async size => ({ size, png: await roundPng(symbol, size) })));
    return new Map([
        ["favicon.ico", icoFromPngs(ico)],
        ["favicon-96x96.png", await roundPng(symbol, 96)],
        ["icon-192.png", await roundPng(symbol, 192)],
        ["icon-512.png", await roundPng(symbol, 512)],
        ["apple-touch-icon.png", await filledPng(symbol, 180, groundHex)],
        ["icon-maskable-192.png", await filledPng(symbol, 192, groundHex)],
        ["icon-maskable-512.png", await filledPng(symbol, 512, groundHex)],
        ["og-image.png", await shareCard(symbol)]
    ]);
}

/** Every app's icons: Map<appId, Map<fileName, Buffer>>. */
export async function renderAllIcons () {
    const registry = loadApps();
    const tokens = JSON.parse(readFileSync(tokensPath, "utf8"));
    const symbolPath = fileURLToPath(new URL(registry.symbol, root));
    const result = new Map();
    for (const [id, app] of Object.entries(registry.apps)) {
        result.set(id, await renderAppIcons(app, { tokens, symbolPath }));
    }
    return result;
}

/** Files that differ from what is on disk, as "<app>/<file>"; also stray app folders. */
export async function staleIcons () {
    const all = await renderAllIcons();
    const stale = [];
    for (const [id, files] of all) {
        for (const [name, bytes] of files) {
            const path = join(iconsDir, id, name);
            if (!existsSync(path) || !readFileSync(path).equals(bytes)) stale.push(`${id}/${name}`);
        }
    }
    if (existsSync(iconsDir)) {
        for (const dir of readdirSync(iconsDir)) if (!all.has(dir)) stale.push(`${dir}/ (no such app)`);
    }
    return stale;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    if (process.argv.includes("--check")) {
        const stale = await staleIcons();
        if (stale.length) {
            console.error(`Stale icons (run \`pnpm icons\`):\n  ${stale.join("\n  ")}`);
            process.exit(1);
        }
        console.log("icons/ is up to date.");
    } else {
        for (const [id, files] of await renderAllIcons()) {
            mkdirSync(join(iconsDir, id), { recursive: true });
            for (const [name, bytes] of files) writeFileSync(join(iconsDir, id, name), bytes);
            console.log(`icons/${id}/: ${[...files.keys()].join(", ")}`);
        }
    }
}
