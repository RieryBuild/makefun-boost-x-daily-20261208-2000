// Entry for boost-x-daily-20261208-2000 (Node 22, standard library only).
// The posts themselves are the entry: four quote posts by @Rieryoff on X,
// each quoting a different one of make.fun's newest posts on @makefunai,
// each carrying @makefunai, the bounty link
// https://make.fun/bounty/boost-x-daily-20261208-2000 and the play code
// makefun-candy-planter-radish.
// This program only hands in their addresses: it reads POSTS.json from the
// repository root, checks it is a list of 1 to 4 post addresses from one
// account with no post named twice, copies it to /output/POSTS.json, and
// exits 0. Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)(\/.*)?$/;

function fail(message) {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${err.message}`);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(raw);
} catch {
  fail('not valid JSON');
}

if (!data || !Array.isArray(data.posts)) {
  fail('top level must be {"posts": [...]}');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  fail(`must name 1 to 4 posts, got ${data.posts.length}`);
}

const seen = new Set();
let account = null;
for (let i = 0; i < data.posts.length; i++) {
  const url = data.posts[i];
  if (typeof url !== 'string') fail(`post ${i + 1} is not a string URL`);
  const m = POST_URL.exec(url);
  if (!m) fail(`post ${i + 1} is not an X post address: ${url}`);
  if (account === null) account = m[3];
  if (m[3] !== account) fail('all posts must come from one X account');
  if (seen.has(m[4])) fail(`post named twice: ${m[4]}`);
  seen.add(m[4]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${err.message}`);
  process.exit(1);
}
console.log(`OK: ${data.posts.length} post(s) from @${account}, copied to ${OUTPUT_DIR}/POSTS.json`);
