// Entry program for the post-x-nine-seconds bounty (Node 22, standard library only).
// The entry itself is an X post carrying the video: this program only hands the
// grader the post's address, by copying POST.json from the repository into the
// output directory. Nothing this program writes about the post is scored; the
// house reads the post itself from X.
//
// The copy is byte-for-byte on purpose: the grader runs this program twice and
// both runs must write the same bytes, so there is no timestamp, no network
// call and no file outside the repository involved here.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outDir, 'POST.json');

let text: string;
try {
  text = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`cannot read ${source}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be an object with a string "url" field');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, text);
