// Copies the licensed Avenir Next files into the design site, for local work:
//
//   pnpm docs:fonts [path to a customer-portal clone]   (default ../customer-portal)
//
// They land in docs/public/fonts/, which .gitignore keeps out of this public
// repository. Without them the site sets its text in Montserrat. The deployed
// site gets them from the portal's image instead (Dockerfile).
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const portal = resolve(root, process.argv[2] ?? "../customer-portal");
const from = join(portal, "apps/web/src/assets/fonts");
const to = join(root, "docs/public/fonts");
const files = ["AvenirNextLTPro-Regular.woff2", "AvenirNextLTPro-Demi.woff2"];

const missing = files.filter(file => !existsSync(join(from, file)));
if (missing.length) {
    console.error(`No Avenir files in ${from} (${missing.join(", ")}). Check out the portal's develop branch there, or pass the clone's path.`);
    process.exit(1);
}
mkdirSync(to, { recursive: true });
for (const file of files) copyFileSync(join(from, file), join(to, file));
console.log(`Copied ${files.join(", ")} to docs/public/fonts/.`);
