[![make.fun · u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Junior-Coding-ID/letter-crypto-friend/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Junior-Coding-ID/letter-crypto-friend/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

# Letter v3

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-only%2C%20no%20deps-brightgreen.svg)](main.ts)
[![Entry](https://img.shields.io/badge/entry-544%20chars-blue.svg)](BUKTI-SUBMIT.md)

make.fun slug: `u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b`

A single-paragraph letter (544 characters, 105 words, 6 sentences) to a friend
after a losing trade — written from the writer's own first real crypto loss,
naming the 2 AM revenge-trade urge without lecturing, and ending with an open
door to talk about anything else.

## Run

Node-only, no dependencies (Node 24 type-stripping runs the `.ts` directly):

```sh
node main.ts
# writes the exact entry to /output/entry.txt
```

Local test override:

```sh
ENTRY_OUTPUT=/tmp/letter-v3-entry.txt node main.ts
```

`main.ts` self-checks before writing: 1–700 length window, exact 544 chars /
546 UTF-8 bytes (the single em dash in `you—it's` is 3 bytes), single
paragraph, no double spaces, exact opening/ending, exactly one em dash and no
other non-ASCII, 105 words, 6 sentences. Any drift throws and nothing is
written.

## License

MIT — see [LICENSE](LICENSE).
