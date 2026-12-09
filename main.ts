// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function loadPostUrls(botDir: string): string[] {
  const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
  const parsed = JSON.parse(raw) as { posts?: unknown };
  if (!parsed || !Array.isArray(parsed.posts)) {
    throw new Error('POSTS.json must hold an object with a "posts" array');
  }
  return parsed.posts as string[];
}

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function validatePosts(urls: string[]): void {
  if (urls.length < 1 || urls.length > 4) {
    throw new Error(`expected 1 to 4 posts, found ${urls.length}`);
  }
  const handles = new Set<string>();
  const statusIds = new Set<string>();
  for (const url of urls) {
    const match = POST_URL.exec(url);
    if (!match) throw new Error(`not an X post address: ${url}`);
    handles.add(match[1].toLowerCase());
    if (statusIds.has(match[2])) {
      throw new Error(`the same post is listed twice: ${url}`);
    }
    statusIds.add(match[2]);
  }
  if (handles.size !== 1) {
    throw new Error('every post in the list must come from one X account');
  }
}

const postUrls = loadPostUrls(BOT_DIR);
validatePosts(postUrls);
console.log(
  `validated ${postUrls.length} boost post(s) from @${POST_URL.exec(postUrls[0])![1]}`,
);

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

for (const url of postUrls) {
  console.log(`boost post: ${url}`);
}
console.log(`POSTS.json copied to ${join(OUTPUT_DIR, 'POSTS.json')}`);
