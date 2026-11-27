// Entry point for this site: app/ is a folder of plain static files a browser opens directly (app/index.html), with
// no build step, no framework and nothing fetched from the network — every script, style and icon is a file in app/,
// and the deal data lives in app/data/. This program hands the site in: it copies app/ and screenshots/ from beside
// this file into the output directory (MAKEFUN_OUTPUT_DIR outside the grader's container, /output inside it) and
// writes dossier.json there, the summary built by the vendored make.fun library from what was copied.
//
// vendor/makefun-frontend.ts is vendored and must stay byte for byte as shipped: dossier.json has to equal what the
// same library writes.
//
// Run it with Node 22 or newer, standard library only:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'app', 'index.html'))) {
  console.error(`main: no app/index.html beside ${here}: nothing to hand in`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps the scorer's gate applies: only text_max_bytes shapes the dossier's bytes; the rest refuse an entry the
// scorer would refuse anyway (more than 4 screenshots or one over 256 KiB, more than 993 entries in app/ or 16 MiB
// of app files).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`main: app/ and screenshots/ copied to ${out}, dossier.json written (${dossier.length} bytes)`);
