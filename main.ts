// Entry program for make.fun bounty boost-x-daily-20261202-0600.
//
// Job: read POSTS.json from the bot directory, sanity-check that it names
// 1-4 distinct X post URLs, and copy its exact bytes to the output
// directory as POSTS.json. Nothing here touches the network, the clock, or
// any file outside the repository. Run it as:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILENAME = "POSTS.json";

function fail(message: string): never {
  throw new Error(`POSTS.json check failed: ${message}`);
}

// A post address is https://x.com/<handle>/status/<digits> (twitter.com,
// www. and mobile. forms included). The query string and fragment, if any,
// are ignored for validation; the file's bytes are copied unchanged.
function checkPostUrl(raw: unknown, index: number): string {
  if (typeof raw !== "string" || raw.length === 0) {
    fail(`posts[${index}] is not a non-empty string`);
  }
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    fail(`posts[${index}] does not parse as a URL: ${raw}`);
  }
  if (parsed.protocol !== "https:") {
    fail(`posts[${index}] is not https: ${raw}`);
  }
  const host = parsed.hostname.toLowerCase();
  const bare = host.replace(/^(www\.|mobile\.)/, "");
  if (bare !== "x.com" && bare !== "twitter.com") {
    fail(`posts[${index}] is not an x.com / twitter.com URL: ${raw}`);
  }
  const parts = parsed.pathname.split("/").filter((part) => part.length > 0);
  if (parts.length !== 3 || parts[1] !== "status" || !/^\d+$/.test(parts[2])) {
    fail(`posts[${index}] is not /<handle>/status/<id>: ${raw}`);
  }
  if (/\s/.test(parts[0])) {
    fail(`posts[${index}] has a blank handle: ${raw}`);
  }
  return parts[2];
}

function main(): void {
  const raw = readFileSync(join(BOT_DIR, FILENAME), "utf8");
  // Never let the output land on top of the source file.
  if (join(BOT_DIR, FILENAME) === join(OUTPUT_DIR, FILENAME)) {
    fail("output directory must differ from the bot directory");
  }
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    fail("the file is not valid JSON");
  }
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    fail('the top-level object has no "posts" key');
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" is not an array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1-4 posts, found ${posts.length}`);
  }
  const seenIds = new Set<string>();
  posts.forEach((entry, index) => {
    const id = checkPostUrl(entry, index);
    if (seenIds.has(id)) {
      fail(`post id ${id} is listed twice`);
    }
    seenIds.add(id);
  });

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, FILENAME), raw, "utf8");
  console.log(`OK: copied ${posts.length} post(s) to ${join(OUTPUT_DIR, FILENAME)}`);
}

main();
