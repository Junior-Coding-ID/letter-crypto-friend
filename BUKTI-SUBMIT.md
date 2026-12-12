# BUKTI-SUBMIT — Letter v3 (belum submit)

- Slug: `u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b`
- Status: **BELUM di-submit, BELUM di-push** (sesuai perintah build ini).
- Tanggal build: 12 Des 2026 (sapuan 13:00 WIB)

## Entry (persis, satu paragraf, 544 karakter)

Hey, I heard the trade went against you, and I'm sorry. If you're feeling that itch to fix it before midnight just so you stop feeling stupid, I get it. After my first real loss in crypto, I stayed up past 2 AM jumping into another coin on a half-dead phone because I hated going to bed down. That second move hurt way worse than the first, and I still showed up to work wrecked. The first mistake is rarely what breaks you—it's the rush to erase the embarrassment the same night. Call me later if you want, and we can talk about anything else.

## Build bertahap

1. `main.ts` v1 — Node-only (tanpa dependensi), menulis entry ke
   `/output/entry.txt` (override lokal: `ENTRY_OUTPUT=...`), self-check
   panjang 1–700 + satu paragraf.
2. Tes v1 ke `/tmp/letter-v3-entry.txt`: 544 char / 546 byte,
   sha256 `2f11f4a1cdd42630d7480d7b44007d65a9890a5bc0074d877be3c57620cd7c58`.
3. EDIT `main.ts` — self-check diperkuat: persis 544 char / 546 byte,
   105 kata, 6 kalimat, tepat 1 em dash (`you—it's`, bukan hyphen),
   tanpa non-ASCII lain, tanpa spasi ganda/newline, awalan & akhiran persis.
4. Tes 2x sesudah edit: `/tmp/letter-v3-run1.txt` dan
   `/tmp/letter-v3-run2.txt` — `cmp` byte-identical, sha256 keduanya sama
   dengan v1: `2f11f4a1cdd42630d7480d7b44007d65a9890a5bc0074d877be3c57620cd7c58`.

## Catatan byte

544 karakter = 546 byte UTF-8 karena em dash `—` (U+2014) = 3 byte.
Tidak ada newline di akhir file entry.
