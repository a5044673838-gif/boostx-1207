// boostx-1207 — entry program for the make.fun "Boost X posts" bounty.
//
// What this does, in plain terms: it reads POSTS.json from the repository
// root, checks that the file really lists one to four X post addresses
// (all https://x.com/.../status/<digits>, no repeats), and then writes an
// identical copy of that file into the output directory. Nothing else is
// produced, and nothing is fetched from the network.
//
// Two directories are configurable through the environment:
//   MAKEFUN_BOT_DIR    — where POSTS.json is read from (default: /bot)
//   MAKEFUN_OUTPUT_DIR — where the copy is written (default: /output)
// In this repository both are pointed at the current directory when the
// variables are set to ".", which is how the README runs it locally.
// Any validation failure prints an error to stderr and exits non-zero,
// so a bad POSTS.json can never silently produce an output file.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A post address is accepted only if it is an X status link:
//   https://x.com/<handle>/status/<digits>
// The handle may contain letters, digits and underscores; the status id
// is digits only. Anything else is rejected below.
const POST_ADDRESS = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const sourcePath = join(BOT_DIR, "POSTS.json");

  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch {
    fail(`${sourcePath} is not valid JSON`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POSTS.json must be a JSON object with a \"posts\" list");
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail("POSTS.json must contain a \"posts\" list");
  }

  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1 to 4 posts, found ${posts.length}`);
  }

  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !POST_ADDRESS.test(post)) {
      fail(`not a valid X post address: ${String(post)}`);
    }
    if (seen.has(post)) {
      fail(`duplicate post address: ${post}`);
    }
    seen.add(post);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw!, "utf8");

  console.log(
    `copied ${posts.length} post(s): ${sourcePath} -> ${join(OUTPUT_DIR, "POSTS.json")}`,
  );
}

main();
