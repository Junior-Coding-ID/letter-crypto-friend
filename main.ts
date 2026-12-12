// Letter v3 — make.fun slug: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Node-only (no dependencies). Writes the exact entry to /output/entry.txt.
// Local test override: ENTRY_OUTPUT=/tmp/... node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Hey, I heard the trade went against you, and I'm sorry. If you're feeling that itch to fix it before midnight just so you stop feeling stupid, I get it. After my first real loss in crypto, I stayed up past 2 AM jumping into another coin on a half-dead phone because I hated going to bed down. That second move hurt way worse than the first, and I still showed up to work wrecked. The first mistake is rarely what breaks you—it's the rush to erase the embarrassment the same night. Call me later if you want, and we can talk about anything else.";

// --- self-check v2 (strengthened): exact lock, not just a window ---
function selfCheck(text: string): void {
  const fail = (msg: string): never => {
    throw new Error(`self-check failed: ${msg}`);
  };
  // Length window required by the brief, plus the exact locked size.
  if (text.length < 1 || text.length > 700) fail(`length ${text.length} outside 1-700`);
  if (text.length !== 544) fail(`length ${text.length} !== 544 chars`);
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes !== 546) fail(`byte length ${bytes} !== 546 (544 chars, em dash = 3 bytes)`);
  // Single paragraph, clean edges, single spacing.
  if (/[\r\n]/.test(text)) fail("must be a single paragraph (no newlines)");
  if (text !== text.trim()) fail("leading/trailing whitespace");
  if (text.includes("  ")) fail("double space found");
  if (/\t/.test(text)) fail("tab found");
  // Exact framing.
  if (!text.startsWith("Hey, I heard the trade went against you,")) fail("unexpected opening");
  if (!text.endsWith("we can talk about anything else.")) fail("unexpected ending");
  // Em dash: exactly one, in "you—it's", never a hyphen substitute there.
  const emDashes = [...text].filter((c) => c === "—").length;
  if (emDashes !== 1) fail(`em dash count ${emDashes} !== 1`);
  if (!text.includes("breaks you—it's the rush")) fail("em dash context changed");
  if (text.includes("you-it")) fail("em dash degraded to hyphen");
  // No smart quotes / stray non-ASCII besides the single em dash.
  const nonAscii = [...text].filter((c) => c.charCodeAt(0) > 127);
  if (nonAscii.length !== 1 || nonAscii[0] !== "—") fail("unexpected non-ASCII character");
  // Shape locks: 105 words, 6 sentences.
  const words = text.split(" ").length;
  if (words !== 105) fail(`word count ${words} !== 105`);
  const sentences = (text.match(/\./g) ?? []).length;
  if (sentences !== 6) fail(`sentence count ${sentences} !== 6`);
}

selfCheck(entry);

const outPath: string = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
