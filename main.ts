// Letter to a friend after a bad crypto buy.
//
// Bounty: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Output contract: write the exact entry text (612 chars, 3 paragraphs
// separated by blank lines, no trailing newline) to /output/entry.txt.
// Node-only: uses node:fs / node:path, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Hey, I know that hollow feeling when a coin drops and you realize you don't even know what you bought.

My first crypto mess was buying one a coworker swore by over lunch. I copied the name in the parking lot without reading a word. Two weeks later it dropped in half, and I sat there stuck because I had no idea what I was holding. After that I stopped buying anything I couldn't explain out loud in plain words.

It stings, and it's okay to be mad at yourself for a bit. You're still learning, not hopeless. Next time a coin sounds good, take ten minutes to read what it does first, and text me what you think.`;

// Self-checks — fail loudly instead of writing a malformed entry:
// 1. Length within the 1-700 character limit.
// 2. Exactly 3 paragraphs (blank-line separated).
// 3. No blank / whitespace-only paragraph.
// 4. No leading/trailing whitespace (exact byte contract).
if (entry.length < 1 || entry.length > 700) {
  throw new Error(`entry length ${entry.length} outside 1-700`);
}
const paragraphs = entry.split("\n\n");
if (paragraphs.length !== 3) {
  throw new Error(`expected exactly 3 paragraphs, got ${paragraphs.length}`);
}
for (const [i, p] of paragraphs.entries()) {
  if (p.trim().length === 0) {
    throw new Error(`paragraph ${i + 1} is blank`);
  }
}
if (entry !== entry.trim()) {
  throw new Error("entry has leading/trailing whitespace");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
