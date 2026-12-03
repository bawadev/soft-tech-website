#!/usr/bin/env node
/**
 * SoftX World — build gate: refuse to ship a dead remote image URL.
 *
 * Every cover on softx.world used to be a hot-linked Unsplash URL that the
 * Next.js image optimizer fetched AT REQUEST TIME, so a photo deleted upstream
 * became a 404 hero on the page and a stream of optimizer errors in prod
 * (OPS-360). Covers are now local files under public/media/blog/; this gate
 * stops a remote URL from creeping back in unnoticed.
 *
 * What it does
 *   1. Scans the data/ tree (files ending .ts, .tsx, .js or .mjs) for every
 *      http(s) URL that either ends in an image extension or lives under
 *      images.unsplash.com/photo-.
 *   2. GETs each unique URL (plain GET: no HEAD, no Range header) with a
 *      descriptive User-Agent and a 15 s timeout.
 *   3. Exits 1 listing `FAIL <status> <url>` for any answer other than 200.
 *
 * Why plain GET + status 200 only (traps recorded in the OPS-361 dry run):
 *   - HEAD answered 400 on upload.wikimedia.org where GET was fine;
 *   - `Range: bytes=0-0` answered 206 on images.unsplash.com.
 * Either would make a HEAD/Range-based check misfire, so the rule is the
 * request a browser's <img> makes — plain GET — and 200 is the only success.
 *
 * A non-200 answer is re-checked (up to --retries more tries, see below): a
 * single timeout or 5xx from a third party must not block a good build. If a
 * retry answers 200 the URL passes; if none does, the first non-200 status is
 * reported. Known limit: a deleted photo that happens to answer 200 on every
 * try passes this build and is caught by the next one.
 *
 * No dependencies: Node >= 18 (global fetch). Exits 0 with the last line
 * `RESULT: all remote images answer 200` when nothing is wrong (also when
 * data/ holds no remote image URL at all, which is the intended steady state).
 *
 * Usage:  node scripts/check-remote-images.mjs [--dir data] [--retries 2] [--timeout-ms 15000]
 *         exit 0 = pass, 1 = at least one dead URL, 2 = bad usage / scan error.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The scan dir is resolved against the CURRENT WORKING DIRECTORY, not against
// this file's location: `npm run build` runs scripts from the package root,
// so the default `data` is the repo's data/ wherever the script file lives.
// (Anchoring it to the script made a copy run elsewhere scan a folder that did
// not exist and report "0 URLs" — a pass for the wrong reason.)
// `root` below is only used to print references relative to the package root.
const root = process.cwd();

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  if (i === -1) return fallback;
  const v = args[i + 1];
  if (v === undefined || v.startsWith('--')) throw new Error(`${name} needs a value`);
  return v;
};
let scanDirName = 'data';
let retries = 2;
let timeoutMs = 15000;
try {
  scanDirName = opt('--dir', 'data');
  retries = Number(opt('--retries', '2'));
  timeoutMs = Number(opt('--timeout-ms', '15000'));
  if (!Number.isInteger(retries) || retries < 0) throw new Error('--retries must be an integer >= 0');
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0) throw new Error('--timeout-ms must be a positive integer');
} catch (err) {
  console.error(`check-remote-images: ${err.message}`);
  console.error('usage: node scripts/check-remote-images.mjs [--dir data] [--retries 2] [--timeout-ms 15000]');
  process.exit(2);
}

const USER_AGENT = 'SoftXWebsiteImageCheck/1.0 (https://softx.world; build-time link check)';
const SCAN_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs']);
// An image URL: ends in an image extension (an optional query string may
// follow), or is an Unsplash photo regardless of extension (Unsplash serves
// them with no extension and picks the format from the Accept header).
const IMAGE_EXTENSION = /\.(?:avif|gif|jpe?g|png|svg|webp|bmp|ico|tiff?)(?:[?#][^\s'"`<>)]*)?$/i;
const UNSPLASH_PHOTO = /^https?:\/\/images\.unsplash\.com\/photo-/i;
// A URL stops at the first quote, backtick, whitespace, angle bracket or an
// unescaped closing paren — the delimiters used in the data files.
const URL_PATTERN = /https?:\/\/[^\s'"`<>()\\]+/g;

async function listSourceFiles(dir) {
  const out = [];
  // A missing scan dir is an ERROR, never "no URLs found": this gate must not
  // pass because it could not look.
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue;
      out.push(...(await listSourceFiles(full)));
    } else if (entry.isFile() && SCAN_EXTENSIONS.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

/** Every remote image URL in `dir`, unique, with the files that reference it. */
export async function collectRemoteImageUrls(dir) {
  const files = (await listSourceFiles(dir)).sort();
  const found = new Map(); // url -> Set(relative file)
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    for (const match of text.matchAll(URL_PATTERN)) {
      const url = match[0].replace(/[.,;:]+$/, ''); // trailing sentence punctuation
      if (!IMAGE_EXTENSION.test(url) && !UNSPLASH_PHOTO.test(url)) continue;
      if (!found.has(url)) found.set(url, new Set());
      found.get(url).add(path.relative(root, file));
    }
  }
  return found;
}

/** One plain GET. Resolves to a status number, or a string describing the failure. */
export async function probe(url, timeout) {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'user-agent': USER_AGENT, accept: 'image/*' },
      redirect: 'follow',
      signal: AbortSignal.timeout(timeout),
    });
    // Drain the body so the socket is released before we move on.
    await res.arrayBuffer().catch(() => {});
    return res.status;
  } catch (err) {
    const cause = err.cause && err.cause.code ? ` ${err.cause.code}` : '';
    return `${err.name || 'Error'}${cause}`;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Probe with re-checks. Returns { ok, result, attempts } where result is the
 * status to report: 200 when any try succeeded, otherwise the FIRST non-200
 * answer; attempts is how many probes were actually made (1 + retries used).
 */
export async function probeWithRetries(url, { timeout, retries: n }) {
  let first;
  let attempts = 0;
  for (let attempt = 0; attempt <= n; attempt += 1) {
    if (attempt > 0) await sleep(1500 * attempt);
    attempts += 1;
    const result = await probe(url, timeout);
    if (result === 200) return { ok: true, result, attempts };
    if (first === undefined) first = result;
  }
  return { ok: false, result: first, attempts };
}

async function main() {
  const scanDir = path.resolve(root, scanDirName);
  const found = await collectRemoteImageUrls(scanDir);
  // One success line whatever the count ("all answer 200" holds for zero
  // URLs); the count keeps "nothing was checked" visible in the build log.
  if (found.size === 0) {
    console.log(`check-remote-images: 0 remote image URLs in ${scanDirName}/ (every image is a local file)`);
    console.log('RESULT: all remote images answer 200');
    return 0;
  }
  console.log(
    `check-remote-images: ${found.size} remote image URL(s) in ${scanDirName}/ — plain GET, expecting 200`,
  );
  const dead = [];
  // A handful at a time: courteous to the host, still quick for a dozen URLs.
  const queue = [...found.keys()];
  const workers = Array.from({ length: Math.min(4, queue.length) }, async () => {
    while (queue.length) {
      const url = queue.shift();
      const { ok, result, attempts } = await probeWithRetries(url, { timeout: timeoutMs, retries });
      const status = ok ? 'ok' : 'FAIL';
      const again = attempts > 1 ? ` (after ${attempts} tries)` : '';
      console.log(`${status} ${result} ${url}${again}`);
      if (!ok) dead.push({ url, result });
    }
  });
  await Promise.all(workers);

  if (dead.length) {
    console.error('');
    console.error(`RESULT: ${dead.length} remote image URL(s) do not answer 200 — fix or self-host them under public/ before building.`);
    for (const { url, result } of dead) {
      const refs = [...found.get(url)].join(', ');
      console.error(`FAIL ${result} ${url}  <- ${refs}`);
    }
    return 1;
  }
  console.log('RESULT: all remote images answer 200');
  return 0;
}

const invokedDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  main().then(
    (code) => process.exit(code),
    (err) => {
      console.error(`check-remote-images: ${err && err.stack ? err.stack : err}`);
      process.exit(2);
    },
  );
}
