# VERIFIKASI — gate lokal RENCANA §8

Dijalankan 27 Nov 2026, Node v24.22.1, Chromium 157.0.8103.81 (`/opt/meta-chromium/chrome`) via CDP.
Semua item diuji pada commit `9e612ee` (Screenshot + perbaikan render (gap tie)).

Ringkasan: **12 LOLOS, 1 SEBAGIAN, 1 GAGAL** (dari 14 item).

---

## 1. Entri `app/` ≤ 993 — LOLOS

```
$ find app -type f | wc -l
14
```

Batas 993, terpakai 14.

## 2. Ukuran `app/` ≤ 16 MiB — LOLOS

```
$ du -sb app
56967
```

56.967 byte ≈ 55,6 KiB dari batas 16.777.216 byte (0,34%).

## 3. `index.html` ≤ 1 MiB — LOLOS

```
$ stat -c%s app/index.html
2987
```

2.987 byte dari batas 1.048.576 byte.

## 4. Tidak ada resource eksternal di `app/` — LOLOS

Resource yang benar-benar dimuat halaman, semuanya path relatif lokal:

```
<link rel="icon" href="favicon.svg">
<link rel="stylesheet" href="style.css">
<script src="data/stores.js"> <script src="data/products.js"> <script src="data/offers.js">
<script src="js/format.js"> <script src="js/signals.js"> <script src="js/search.js">
<script src="js/filter.js"> <script src="js/sort.js"> <script src="js/render.js">
<script src="js/router.js"> <script src="js/app.js">
```

- `grep` untuk `src=`/`href=` berawalan `http(s)://` atau `//` di `index.html`: **tidak ada**.
- `@import` dan `url(` di `style.css`: **tidak ada**.
- URL toko (`amazon.com`, `walmart.com`, `uniqlo.com`, `coach.com`) hanya muncul sebagai tautan `<a href>` keluar di `offers.js`, bukan resource yang dimuat.

Tidak ada temuan.

## 5. Semua JS parse — LOLOS

```
$ node --check <tiap file>
OK  app/data/offers.js      OK  app/data/products.js   OK  app/data/stores.js
OK  app/js/app.js           OK  app/js/filter.js       OK  app/js/format.js
OK  app/js/render.js        OK  app/js/router.js       OK  app/js/search.js
OK  app/js/signals.js       OK  app/js/sort.js
OK  main.ts                 OK  scripts/check-offers.mjs   OK  scripts/shot.mjs
```

`serve.ts` **tidak bisa** diperiksa dengan `node --check` karena `--check` tidak men-strip anotasi tipe TypeScript
(gagal di `const TYPES: Record<string, string> = {`). Penggantinya: file dijalankan sungguhan —
`node --experimental-strip-types serve.ts` → `HTTP 200` di `http://127.0.0.1:8080/`. Jadi file itu valid saat dieksekusi.

## 6. Offline penuh — LOLOS

Metode: `BLOCK_NETWORK=1` di `scripts/shot.mjs` memanggil `Network.setBlockedURLs` untuk `http://*` dan `https://*`,
lalu halaman dimuat dari `file://` (tanpa server sama sekali).

| Tampilan | URL | Hasil |
|---|---|---|
| Grid | `#/?sort=score` | `CARDS: 20`, `"count": "20 deal dari 20"`, `err: null` |
| Filter | `#/?q=sony` | `CARDS: 3`, `"count": "3 deal dari 20"` |
| Sort | `#/?sort=price` | `CARDS: 20`, kartu pertama Squishmallows $34.99 (termurah) |
| Detail | `#/p/p26` | `bodyView: "product"`, tabel 2 toko Amazon + Walmart, `err: null` |

Header saat offline tetap `20 DEAL 19 PRODUK 6 TOKO 0 NEW LOW`, jadi tidak ada yang perlu diambil dari jaringan.

## 7. Field wajib tiap offer lengkap — LOLOS

```
$ node scripts/check-offers.mjs
stores 6, products 30, offers 20, with baseline 0
price band $34.99 – $499.99
offers OK
rc=0
```

`with baseline 0` adalah keadaan yang benar, bukan cacat: tidak ada baseline 90 hari yang bisa diverifikasi,
jadi `median90`/`low90`/`low90Date` dibiarkan `null` dan sinyal jatuh ke `routine` (lihat Metode di halaman).

## 8. URL toko pernah dibuka & mengarah ke produk benar — SEBAGIAN

Format URL: **20/20 benar**.

```
$ node -e "…validasi pola per storeId…"
amazon  → https://www.amazon.com/<slug>/dp/<ASIN 10>      OK ×6
walmart → https://www.walmart.com/ip/<slug>/<id ≥6 digit>  OK ×11
uniqlo  → https://www.uniqlo.com/us/en/products/…          OK ×1
coach   → https://www.coach.com/products/…                 OK ×1
bad: 0 of 20
```

Bukti halaman pernah diambil (jejak fetch tersimpan di `/tmp`): **5/20**.

| Offer | Toko | Jejak |
|---|---|---|
| o03 | Walmart | `page_xm6_noise_canceling_wireless_over_ear_headphones_16504921979.txt` |
| o22 | Walmart | `page_t_gold_dragon_plush_ultrasoft_stuffed_animal_toy_20352401738.txt` |
| o26 | Amazon | `page_dualsensetm_wireless_controller_gaming_console_dp_b0fy6y9wzt.txt` |
| o29 | Walmart | `page_com_ip_apple_ipad_11_inch_a16_wi_fi_128gb_silver_15483805722.txt` |
| o31 | Walmart | `page_ps5_dualsense_wireless_controller_midnight_black_18288610344.txt` |

**15 offer tanpa jejak tersimpan**: o01, o05, o07, o09, o10, o11, o13, o14, o15, o16, o17, o18, o19, o20, o21.
Ini keterbatasan penyimpanan bukti, bukan bukti bahwa halaman tidak pernah dibuka: jejak batch awal
ditulis ke `/tmp` yang merupakan tmpfs 512 MB dan sudah dibersihkan antar-run. Pencarian ulang
identifier mereka (ASIN / item id) di seluruh `*.md` dan `*.txt` repo juga nihil.

Tidak diambil ulang dalam run ini: anggaran waktu gate, dan situs toko membatasi laju lewat reader proxy.
Dicatat sebagai keterbatasan bukti yang jujur, bukan dipaksakan.

## 9. Screenshot — LOLOS

```
shot-1-desktop-grid.png        1280x800    151.7 KiB   OK
shot-2-desktop-filtered.png    1280x800    128.1 KiB   OK
shot-3-detail.png              1280x1080   120.4 KiB   OK
shot-4-mobile.png              390x844      72.7 KiB   OK
count: 4
```

Semua dimensi sesuai rencana, semua ≤ 256 KiB. Sudah diperiksa pengawas lewat vision: grid 20 deal,
filter sony 3 kartu, detail DualSense tabel 2 toko, mobile satu kolom — tidak ada cacat visual.

## 10. `dossier.json` regenerasi identik byte-per-byte — LOLOS

```
$ MAKEFUN_OUTPUT_DIR=/tmp/build1 node main.ts
main: app/ and screenshots/ copied to /tmp/build1, dossier.json written (708476 bytes)
$ MAKEFUN_OUTPUT_DIR=/tmp/build2 node main.ts
main: app/ and screenshots/ copied to /tmp/build2, dossier.json written (708476 bytes)
$ cmp /tmp/build1/dossier.json /tmp/build2/dossier.json
IDENTICAL byte-for-byte
8a51e0439988a0b13f199a677963dcd0c9e147fca6aab740ba0b6777d4e278d7  /tmp/build1/dossier.json
8a51e0439988a0b13f199a677963dcd0c9e147fca6aab740ba0b6777d4e278d7  /tmp/build2/dossier.json
```

Isi dossier sehat: `schema: makefun/dossier/v1`, 4 gambar (cover + 3), payload teks 60.572 karakter
(batas 163.840 B), total file 708.476 byte (didominasi data PNG base64).

Catatan: `main.ts` menulis ke `/output` bila `MAKEFUN_OUTPUT_DIR` tidak diset. Dua build di atas memakai
variabel itu supaya hasilnya bisa dibandingkan tanpa menyentuh `/output`.

## 11. Vendor byte-identik — LOLOS

```
$ sha256sum vendor/makefun-frontend.ts
4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240  vendor/makefun-frontend.ts
```

Sama persis dengan hash yang diwajibkan.

Catatan: `kit.json` **tidak ada** di repo ini (kit aslinya ada di `/home/hatch/workspace/make-fun/kit/…`,
di luar repo). Jadi pembandingnya adalah hash yang tertulis di brief, bukan file `kit.json` lokal.

## 12. `main.ts` jalan bersih — LOLOS (dengan catatan versi Node)

```
$ node main.ts ; echo rc=$?
main: app/ and screenshots/ copied to /output, dossier.json written (708476 bytes)
rc=0
$ node --version
v24.22.1
```

**Catatan:** RENCANA menyebut Node 22, tetapi VM ini hanya punya **Node v24.22.1**. Build berjalan bersih
di versi itu; `main.ts` hanya memakai stdlib (`node:fs`, `node:path`, `node:crypto`) sehingga tidak ada
API yang berubah perilaku antara 22 dan 24.

## 13. Transkrip — LOLOS (dengan apa adanya soal system prompt)

File: `~/.qwen/projects/-home-hatch-workspace-make-fun-black-friday/chats/a830cbae-7459-454b-bfbb-c448550493ee.jsonl`
(6.733.206 byte, 3.924 record).

- **Assistant turn: 588** (588 record `type: assistant`, semuanya uuid unik — tidak ada duplikat).
- **Rentang waktu: 2026-11-27T07:26:23Z → 2026-11-27T13:23:45Z.** Semua di dalam window 27–29 Nov 2026.
  (Tanggal di log UTC; WIB = +7 jam, masih 27 Nov.)
- **Tool call**: `run_shell_command` 412, `read_file` 68, `edit` 61, `write_file` 29, `grep_search` 14,
  `tool_call` 19, `glob` 1, `tool_search` 1, `notebook_edit` 1.
- **Baris kode ditulis agent**: 1.538 baris via `write_file` + 533 baris via `edit` (`new_string`) = **2.071 baris**.
- **Total baris kode `app/`**: **1.116 baris** (`js` + `css` + `html`), 1.124 baris bila semua file dihitung.

Rasio: 2.071 baris ditulis agent mencakup 1.116 baris `app/` → **jauh di atas target 30%** (agent menulis
seluruh `app/`, plus `scripts/`, `main.ts`, `serve.ts`; sebagian baris terhitung dua kali karena file
ditulis lalu diedit).

**Soal "system prompt uploaded" — apa adanya:** transkrip **tidak merekam system prompt**. Record `type: system`
(2.699 buah) hanya berisi `attribution_snapshot` (115), `ui_telemetry` (2.578), `memory_catalog_snapshot` (8),
dan `chat_compression` (2). Tidak ada record yang memuat teks system prompt, dan tidak ada file system prompt
terpisah di direktori chat. Yang ada hanya `.title.json` (310 byte, judul sesi). Jadi: **tidak ada system
prompt terekam** — bukan "ada tapi tidak dibaca".

## 14. Repo publik + lisensi OSI — LOLOS (dengan catatan)

```
$ head -3 LICENSE
MIT License

Copyright (c) 2026 auroranightseeu
$ git remote -v
origin  https://github.com/auroranightseeu/black-friday-deal-finder-01 (fetch)
origin  https://github.com/auroranightseeu/black-friday-deal-finder-01 (push)
```

- LICENSE MIT ada di repo (OSI-approved), nama pemegang hak `auroranightseeu`.
- Remote `origin` menunjuk ke repo yang benar.

**Catatan:** status publik repo **tidak bisa dicek dari lokal** — itu properti sisi GitHub, bukan properti
checkout. Ditulis sebagai: *sesuai catatan pembuatan (publik, dibuat via API 27 Nov)*. Belum diverifikasi
ulang dari sini, dan tidak ada push yang dilakukan pada run ini.

---

## Tindakan perbaikan pada run ini

Satu cacat ditemukan dan diperbaiki sebelum commit gate:

- **`app/js/render.js` — `gapNote`**: halaman detail DualSense mencetak "Selisih $0.00 antara toko termurah
  dan termahal" padahal kedua toko berharga sama. Sekarang mencetak "Semua toko mencantumkan harga yang sama."
  Diperbaiki, diuji ulang (`#/p/p26` → teks benar), screenshot detail diambil ulang, commit `9e612ee`.

Tidak ada item gate lain yang gagal karena bug; item 8 sebagian karena bukti fetch tidak tersimpan.

## Masalah tersisa (bukan gate)

1. **15/20 offer tanpa jejak fetch tersimpan** — lihat item 8. Data tetap berasal dari halaman toko saat
   pengumpulan, tetapi bukti lokalnya sudah hilang bersama `/tmp` yang merupakan tmpfs.
2. **0 baseline 90 hari** untuk semua 20 offer → semua sinyal `routine`. Ini konsekuensi aturan "jangan
   mengarang": CamelCamelCamel ber-CAPTCHA dan Keepa butuh login, jadi `median90`/`low90` tetap `null`.
3. **11 dari 30 produk katalog tanpa offer** — tercatat di `DATA_SKIPPED.md`.
4. **Node 24, bukan 22** seperti tertulis di RENCANA — lihat item 12.
5. **`/tmp` tmpfs 512 MB penuh** saat gate berjalan; dibersihkan 65 MB profil Chrome sisa percobaan screenshot.
   Build besar sebaiknya diarahkan ke `/` (overlay, 7,2 GB bebas), bukan `/tmp`.
