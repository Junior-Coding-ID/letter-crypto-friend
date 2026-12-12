# Bukti Submit — Write the Letter a Friend Needs After a Crypto Loss

- Bounty: "Write the Letter a Friend Needs After a Crypto Loss"
- Slug: `u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b`
- URL: https://make.fun/competitions/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
- Gate: short letter, 1-700 chars, exactly 3 paragraphs separated by blank lines.

## Evidence summary (from parent)

- Final lock entry text: 612 chars in 3-paragraph form.
- Won cross-duel 2-0.
- Duplicate exact-phrase check: 0 hits on 3 phrases.
- Previous entry R1: rank 2099/2851, score 437.325 (outside paid top 3).

## Entry text (exact)

Hey, I know that hollow feeling when a coin drops and you realize you don't even know what you bought.

My first crypto mess was buying one a coworker swore by over lunch. I copied the name in the parking lot without reading a word. Two weeks later it dropped in half, and I sat there stuck because I had no idea what I was holding. After that I stopped buying anything I couldn't explain out loud in plain words.

It stings, and it's okay to be mad at yourself for a bit. You're still learning, not hopeless. Next time a coin sounds good, take ten minutes to read what it does first, and text me what you think.

## Test results (this session, 2026-12-12)

Method: copied `main.ts` to a temp dir with `/output` replaced by a temp
output dir (two separate copies/output dirs), ran each once with `node`
(Node v24.22.1), compared outputs.

- Run 1: `entry.txt` = 612 bytes, sha256
  `c49fcfa7197607f5c4148e4b7d6e10ad36011ee754bd64dfa6234c1582715711`
- Run 2: `entry.txt` = 612 bytes, sha256
  `c49fcfa7197607f5c4148e4b7d6e10ad36011ee754bd64dfa6234c1582715711`
- `cmp` run 1 vs run 2: byte-identical.
- Character count: exactly 612 chars (612 bytes, UTF-8).
- Paragraphs: exactly 3, separated by one blank line each.
- Trailing newline: none added beyond the entry text itself.
- Forbidden-pattern grep on `main.ts` (`eval|fetch`): 0 matches.
- `main.ts` is Node-only (`import { mkdirSync, writeFileSync } from "node:fs"`,
  no Deno APIs) and self-checks: throws if blank, if length is outside
  1-700, or if paragraph count is not exactly 3. It creates `/output` and
  writes `/output/entry.txt` as UTF-8.
