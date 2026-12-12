import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Hey, I know that hollow feeling when a coin drops and you realize you don't even know what you bought.

My first crypto mess was buying one a coworker swore by over lunch. I copied the name in the parking lot without reading a word. Two weeks later it dropped in half, and I sat there stuck because I had no idea what I was holding. After that I stopped buying anything I couldn't explain out loud in plain words.

It stings, and it's okay to be mad at yourself for a bit. You're still learning, not hopeless. Next time a coin sounds good, take ten minutes to read what it does first, and text me what you think.`;

if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

if (entry.length < 1 || entry.length > 700) {
  throw new Error(`Entry length ${entry.length} is outside the allowed range 1-700.`);
}

const paragraphs = entry.split("\n\n");
if (paragraphs.length !== 3) {
  throw new Error(`Entry must have exactly 3 paragraphs, found ${paragraphs.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
