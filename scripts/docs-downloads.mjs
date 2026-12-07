// The design site's Downloads page files (docs/public/downloads/), made from
// the repository's own files on every docs build, so a download is never a
// stale copy: the logo as SVG and as PNG at three widths, the symbol, each
// app's icons, and the profile's colours as CSS and JSON.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = join(root, "docs/public/downloads");
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "app-icons"), { recursive: true });

const logo = join(root, "logo/aadalen-pille.svg");
copyFileSync(logo, join(out, "aadalen-logo.svg"));
for (const width of [400, 1200, 2400]) {
    await sharp(readFileSync(logo), { density: 600 }).resize({ width }).png().toFile(join(out, `aadalen-logo-${width}.png`));
}

const symbol = join(root, "logo/aadalen-symbol.png");
copyFileSync(symbol, join(out, "aadalen-symbol.png"));
await sharp(symbol).resize(512, 512).png().toFile(join(out, "aadalen-symbol-512.png"));

for (const id of readdirSync(join(root, "icons"))) {
    mkdirSync(join(out, "app-icons", id), { recursive: true });
    for (const file of ["icon-512.png", "icon-maskable-512.png", "og-image.png", "favicon.ico"]) {
        copyFileSync(join(root, "icons", id, file), join(out, "app-icons", id, file));
    }
}

copyFileSync(join(root, "profil/tokens.css"), join(out, "aadalen-colours.css"));
copyFileSync(join(root, "profil/tokens.json"), join(out, "aadalen-profile.json"));
console.log("docs/public/downloads/ written.");
