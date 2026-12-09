// Entry for the make.fun bounty boost-x-daily-20261208-2000.
// One X account made four quote posts, each answering a different fresh
// post from @makefunai. Every quote brings the bounty link plus the
// edition's play code, written in the quoter's own words. All this little
// program does is check the list of those four addresses and hand it on
// unchanged, so the entry can be scored from the posts themselves.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

function die(message) {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

let text;
try {
  text = readFileSync(sourcePath, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${sourcePath}: ${err.message}`);
  process.exit(1);
}

let parsed;
try {
  parsed = JSON.parse(text);
} catch {
  die('not valid JSON');
}

if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !Array.isArray(parsed.posts)) {
  die('top level must be an object holding a "posts" array');
}

const listed = parsed.posts;
if (listed.length < 1 || listed.length > 4) {
  die(`must name 1 to 4 posts, got ${listed.length}`);
}

const addressPattern = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)(?:\/.*)?$/;

let handle = null;
const firstUse = new Map();
for (let i = 0; i < listed.length; i++) {
  const entry = listed[i];
  const n = i + 1;
  if (typeof entry !== 'string') {
    die(`post ${n} is not a string`);
  }
  const found = addressPattern.exec(entry);
  if (!found) {
    die(`post ${n} is not an X post address: ${entry}`);
  }
  if (handle === null) {
    handle = found[1];
  }
  if (found[1] !== handle) {
    die(`post ${n} is from @${found[1]}, expected @${handle}`);
  }
  if (firstUse.has(found[2])) {
    die(`post ${n} repeats id ${found[2]} already used by post ${firstUse.get(found[2])}`);
  }
  firstUse.set(found[2], n);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, join(outDir, 'POSTS.json'));
console.log(`OK: ${listed.length} post(s) from @${handle}, copied to ${join(outDir, 'POSTS.json')}`);
