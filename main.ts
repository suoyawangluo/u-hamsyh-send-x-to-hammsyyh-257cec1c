// Entry program for the "Send X to @hammsyyh_" bounty (program/v1, Node 22,
// standard library only). The entry itself is the X post: a short video about
// following @hammsyyh_ for AI agents, Web3 and crypto insights, posted natively
// on X. This program's only job is to hand the house the post's address: it
// copies POST.json from the repository root to the output directory, where the
// gate reads it and checks the post through FxTwitter. Nothing written here
// about the post is scored; the house reads the post itself.
//
// POST.json ships with a placeholder address. Before submitting, replace it
// with the real post's address: {"url": "https://x.com/<handle>/status/<id>"}.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dst = join(OUTPUT_DIR, 'POST.json');

// Fail loudly on a malformed POST.json instead of copying garbage: the gate
// refuses an entry whose POST.json does not parse or names no URL.
const parsed = JSON.parse(readFileSync(src, 'utf8')) as { url?: unknown };
if (typeof parsed.url !== 'string' || !parsed.url.startsWith('https://')) {
  console.error(`POST.json at ${src} names no https URL`);
  process.exit(1);
}
// A real post address looks like https://x.com/<handle>/status/<digits>.
// The placeholder still ships until the post is up: warn about it instead of
// failing, so local runs keep working before the URL is replaced.
const PLACEHOLDER = 'https://x.com/<handle>/status/<id>';
const STATUS_RE = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (parsed.url !== PLACEHOLDER && !STATUS_RE.test(parsed.url)) {
  console.error(`POST.json at ${src} names a URL that is not an X status link: ${parsed.url}`);
  process.exit(1);
}
if (parsed.url === PLACEHOLDER) {
  console.warn('POST.json still holds the placeholder address — replace it with the real post URL before submitting.');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, dst);
console.log(`copied POST.json -> ${dst}: ${parsed.url}`);
