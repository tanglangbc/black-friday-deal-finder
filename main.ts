// Deal Beacon's hand-in program (Node 22, standard library only).
//
// The entry is the static site in app/ next to this file: plain HTML, CSS and ES
// modules, no build step, nothing fetched from another origin. This program hands it
// in by copying app/ and screenshots/ into the grader's output directory and writing
// /output/dossier.json with the kit's vendored library, which the scorer rebuilds
// from the same files and compares byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.)
// Serve the site while you work with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate caps the whole of /output at 1,000 entries and 64 MiB, shared by app/,
// screenshots/ and dossier.json — so refuse early rather than hand in an oversize entry.
function countEntries(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += 1;
    if (statSync(path).isDirectory()) total += countEntries(path);
  }
  return total;
}

const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");
if (!existsSync(join(appDir, "index.html"))) {
  throw new Error("app/index.html is missing — the site cannot be handed in without it");
}
const appEntries = countEntries(appDir);
const shotEntries = existsSync(shotsDir) ? readdirSync(shotsDir).length : 0;
if (appEntries > 993) throw new Error(`app/ holds ${appEntries} entries, over the 993 cap`);
if (shotEntries > 4) throw new Error(`screenshots/ holds ${shotEntries} files, over the 4 cap`);

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`handed in ${appEntries} app entries and ${shotEntries} screenshots to ${outputDir}`);
