// DealSleuth — black-friday-deal-finder-01 entry, Node 22, stdlib only.
//
// What lives here: app/ (the static deal-finder site: index.html, the
// stylesheet, and the JavaScript modules that render the deals) and
// screenshots/ (renders of the site in a browser). This program stages both
// into the output directory and writes dossier.json with the kit's vendored
// buildDossier, exactly as the sealed scorer re-derives it. Nothing here
// touches the network, reads outside the repository, or depends on the time
// of day: the same input files always produce the same output bytes, so the
// grader's two runs agree.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory holding this file.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Wipe the stage first: a leftover file from an earlier run must never
// leak into the hand-in, and a deterministic run starts from empty.
// Only the stage's CONTENTS are removed, never the stage directory
// itself: the grader's /output may be a mount point or owned by another
// user, so removing the directory itself can fail (EPERM/EBUSY) even
// though its contents are writable — that killed the first v2 submission.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// The site itself, copied whole. Fail fast with a clear error if the
// folder is missing, instead of handing in an empty app/.
const appIn = join(repoRoot, "app");
if (!existsSync(appIn)) {
  throw new Error("app/ is missing next to main.ts — nothing to hand in");
}
cpSync(appIn, join(outputDir, "app"), { recursive: true });

// The screenshots, if the maker has taken them yet. An entry without any
// would fail the gate, so the directory is expected to exist by hand-in.
const shotsIn = join(repoRoot, "screenshots");
const shotsOut = join(outputDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// The gate's own caps, enforced here so a local run refuses what the
// sealed scorer would refuse: at most 4 screenshots of 256 KiB each, at
// most 993 files and directories in app/ totalling 16 MiB, and a dossier
// text of at most 160 KiB.
const dossierText = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossierText);
