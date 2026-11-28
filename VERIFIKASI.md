# VERIFIKASI — gate lokal RENCANA §8

Dijalankan ulang **28 Nov 2026, 07:23–07:36 WIB (28 Nov 2026, 00:23–00:36 UTC)**, Node v24.22.1,
Chromium 157.0.8103.81 (`/opt/meta-chromium/chrome`) via CDP.

Commit yang diuji: **`22ff4fe`** (branch `master`) — commit final, HEAD saat pengukuran, dan
satu-satunya isi working tree selain `LAPORAN.md`. Screenshot di-retake dari situs final itu
(07:26–07:27 WIB), lalu dossier dibangun ulang **sesudah** retake. Tidak ada perubahan data
produk/offer atau harga.

Ringkasan: **12 LOLOS, 1 SEBAGIAN, 1 GAGAL** (dari 14 item).

| # | Item | Status |
|---|---|---|
| 1 | Entri `app/` ≤ 993 | LOLOS |
| 2 | Ukuran `app/` ≤ 16 MiB | LOLOS |
| 3 | `index.html` ≤ 1 MiB | LOLOS |
| 4 | Tidak ada resource eksternal | LOLOS |
| 5 | Semua JS parse | LOLOS |
| 6 | Offline penuh | LOLOS |
| 7 | Field wajib tiap offer | LOLOS |
| 8 | Link toko dibuka & benar | **SEBAGIAN** (7/22 jejak) |
| 9 | Screenshot | LOLOS |
| 10 | Dossier regenerasi identik | LOLOS |
| 11 | Vendor byte-identik | LOLOS |
| 12 | `main.ts` jalan bersih | LOLOS |
| 13 | Transkrip + system prompt | **GAGAL** (sub-syarat system prompt) |
| 14 | Repo publik + lisensi OSI | LOLOS (dengan catatan) |

---

## 1. Entri `app/` ≤ 993 — LOLOS

```
$ find app -type f | wc -l
14
$ find app -mindepth 1 | wc -l
16
```

Batas 993. Angka 16 adalah bentuk perintah yang tertulis di RENCANA (menghitung 2 direktori
`data/` dan `js/` juga); jumlah file 14. Keduanya jauh di bawah batas.

Isi: `index.html`, `style.css`, `favicon.svg`, 3 file `data/`, 8 file `js/`.

## 2. Ukuran `app/` ≤ 16 MiB — LOLOS

```
$ du -sb app
60202
```

60.202 byte ≈ 58,8 KiB dari batas 16.777.216 byte (0,36%). Naik 595 byte dari gate sebelumnya
(59.607) karena perbaikan teks sinyal di `signals.js` (komentar + bentuk pendek) dan `render.js`.

## 3. `index.html` ≤ 1 MiB — LOLOS

```
$ stat -c%s app/index.html
3514
```

3.514 byte dari batas 1.048.576 byte.

## 4. Tidak ada resource eksternal di `app/` — LOLOS

```
$ grep -nE 'https?://|//[a-z]' app/index.html app/style.css
no external in html/css
$ grep -nE 'url\(|@import' app/style.css
no css url/import
$ grep -nE 'fetch\(|XMLHttpRequest' app/js/*.js app/data/*.js
no fetch/XHR
```

Semua yang dimuat halaman tetap path relatif lokal: `favicon.svg`, `style.css`, 3 file `data/`,
8 file `js/`. Host toko (`amazon.com` 7, `walmart.com` 13, `uniqlo.com` 1, `coach.com` 1) hanya
muncul sebagai tautan keluar di `app/data/offers.js`, bukan resource yang dimuat.

## 5. Semua JS parse — LOLOS

```
$ for f in $(find app -name '*.js'); do node --check "$f"; done
all js parse   (11 file, tanpa FAIL)
```

Termasuk dua file yang diubah di run ini: `app/js/signals.js` dan `app/js/render.js`.

`serve.ts` tidak bisa diperiksa `node --check` (perintah itu tidak men-strip anotasi tipe TypeScript;
gagal di `const TYPES: Record<string, string> = {`). Penggantinya dijalankan sungguhan; lihat item 12.

## 6. Offline penuh — LOLOS

Metode: `BLOCK_NETWORK=1` di `scripts/shot.mjs` memanggil `Network.setBlockedURLs` untuk `http://*` dan
`https://*`, lalu halaman dimuat dari `file://` (tanpa server sama sekali). Diukur di 1280×800.

| Tampilan | URL | Hasil |
|---|---|---|
| Grid + sort skor | `#/?sort=score` | `"22 deal dari 22"`, 12 kartu penuh, kartu pertama Philips Hue, `err: null` |
| Filter | `#/?q=sony` | `"3 deal dari 22"`, 3 kartu, `err: null` |
| Sort harga | `#/?sort=price` | `"22 deal dari 22"`, kartu pertama Squishmallows (p22, termurah), `err: null` |
| Detail | `#/p/p26` | `bodyView: "product"`, strip sinyal penuh ("…against a list price of $74.99"), `err: null` |

Header saat offline **`22 DEAL 21 PRODUK 6 TOKO 0 NEW LOW`** di keempat tampilan; tidak ada yang perlu
diambil dari jaringan.

## 7. Field wajib tiap offer lengkap — LOLOS

```
$ node scripts/check-offers.mjs
stores 6, products 30, offers 22, with baseline 0
price band $34.99 – $499.99
offers OK
rc=0
```

22 offer lengkap (`productId, storeId, url, price, listPrice, checkedAt, sourceUrl`), 21 produk ber-offer.

`with baseline 0` adalah keadaan yang benar, bukan cacat: tidak ada baseline 90 hari yang bisa
diverifikasi, jadi `median90`/`low90`/`low90Date` tetap `null` dan sinyal jatuh ke `routine`.

## 8. URL toko pernah dibuka & mengarah ke produk benar — SEBAGIAN

Format URL: **22/22 benar**.

```
offers: 22  bad: 0
per store: {"amazon":7,"walmart":13,"uniqlo":1,"coach":1}
amazon  → https://www.amazon.com/<slug>/dp/<ASIN 10>       OK ×7
walmart → https://www.walmart.com/ip/<slug>/<id ≥6 digit>   OK ×13
uniqlo  → https://www.uniqlo.com/us/en/products/…           OK ×1
coach   → https://www.coach.com/products/…                  OK ×1
```

Bukti halaman pernah diambil: **7/22** — 2 berkas di `evidence/` (ada di repo), 5 jejak lama hilang.

| Offer | Toko | Berkas | Harga yang tercatat di halaman |
|---|---|---|---|
| o32 | Walmart | `evidence/o32-walmart-sonos-era-100.txt` (118.576 B) | $179.00, was $219.00 — "Sold and shipped by Walmart.com" |
| o33 | Walmart | `evidence/o33-walmart-airpods-pro-3.txt` (157.521 B) | $149.00, was $249.00 — "Sold and shipped by Walmart.com", badge Black Friday Deal |

Jejak lama yang tercatat tetapi **sudah tidak ada di disk** (dulu ditulis ke `/tmp`, tmpfs 512 MB,
terhapus saat `/tmp` dibersihkan): o03, o22, o26, o29, o31.

**15 offer tanpa jejak tersimpan**: o01, o05, o07, o09, o10, o11, o13, o14, o15, o16, o17, o18,
o19, o20, o21. Ini keterbatasan penyimpanan bukti, bukan bukti halaman tidak pernah dibuka — tetapi
juga bukan bukti bahwa halaman pernah dibuka. Karena itu statusnya SEBAGIAN, bukan LOLOS.
URL lama tidak dibuka ulang; bukti baru hanya dibuat untuk offer baru.

## 9. Screenshot — LOLOS

Empat file di `screenshots/`, semuanya diambil ulang 28 Nov 2026 07:26–07:27 WIB
(28 Nov 00:26–00:27 UTC) terhadap commit `22ff4fe` — situs final dengan teks sinyal kartu bentuk pendek:

```
shot-1-desktop-grid.png        1280x800    215.7 KiB (220.828 B)   ASCII   OK
shot-2-desktop-filtered.png    1280x800    141.0 KiB (144.387 B)   ASCII   OK
shot-3-detail.png              1280x1080   140.5 KiB (143.921 B)   ASCII   OK
shot-4-mobile.png              390x844      84.4 KiB  (86.442 B)   ASCII   OK
count: 4    tiap file ≤ 256 KiB (262.144 B)    total 595.578 B
```

Syarat bentuk: 3–4 file (4), nama ASCII (ya), sisi pendek ≥ 360 (800/800/1080/390),
sisi panjang ≤ 1280 (1280/1280/1280/844), tiap file ≤ 256 KiB (terbesar 215,7 KiB). Semua terpenuhi.

Catatan retake: shot-1, shot-2, dan shot-4 keluar **identik byte-per-byte** dengan file sebelumnya
(220.828 / 144.387 / 86.442 B) karena render halaman deterministik pada build yang sama; shot-3
berubah 143.775 → **143.921 B**. Keempatnya tetap ditulis ulang (mtime 00:26–00:27 UTC), jadi tidak
ada file lama yang tersisa.

Isi tiap gambar, diperiksa dari DOM halaman yang sama pada viewport yang sama (geometri + teks yang
benar-benar dirender):

| File | URL | Hasil ukur DOM |
|---|---|---|
| shot-1 | `#/?sort=score` | 22 kartu dirender, **12 kartu penuh** di 1280×800, `cardHeight` 170, `firstCardTop` 275, 4 kolom, `overflowX: false`; **0/22 teks sinyal terpotong** |
| shot-2 | `#/?q=sony` | "3 deal dari 22", 3 kartu (DualSense ×2, WH-1000XM6), grid `392px 392px 392px 0px`, tepi kanan kartu 1229 vs grid 1230 → tidak ada sel beige kosong |
| shot-3 | `#/p/p26` | `bodyView: "product"`, `.lead`/`.toolbar`/`#chips` `display:none` (tanpa hero berulang), `$54.00` dicoret `$74.99`, tabel 2 toko, `docHeight` 1080 = viewport |
| shot-4 | `#/?sort=score` @390×844 | 1 kolom (`360px`), **2 kartu penuh**, `cardHeight` 155, chip wrap tanpa overflow, `scrollW` 390 = `clientW` 390 |

Kartu di shot-1 memuat semua field wajib: merek (`PHILIPS HUE`), nama, spesifikasi, `$259.99 $149.49 -43%`,
sinyal `ROUTINE · No verified 90-day baseline` (utuh, tidak terpotong), toko + jam cek
(`Amazon Dicek 27 Nov 15:13 WIB`), dan tombol `Lihat di Amazon`.

Uji potong teks di keempat lebar, pada build final (`scrollWidth > clientWidth` pada `.card .sig`):

```
1280x800   22 kartu, 12 penuh, box 270 = need 270, clipped 0, scrollW 1280 = clientW 1280
390x844    22 kartu,  2 penuh, box 336 = need 336, clipped 0, scrollW 390 = clientW 390
360x844    22 kartu,  2 penuh, box 306 = need 306, clipped 0, scrollW 360 = clientW 360
768x800    22 kartu,  6 penuh, box 339 = need 339, clipped 0, scrollW 768 = clientW 768
```

## 10. `dossier.json` regenerasi identik byte-per-byte — LOLOS

```
$ MAKEFUN_OUTPUT_DIR=out/b1 node main.ts
main: app/ and screenshots/ copied to out/b1, dossier.json written (860449 bytes)
$ MAKEFUN_OUTPUT_DIR=out/b2 node main.ts
main: app/ and screenshots/ copied to out/b2, dossier.json written (860449 bytes)
$ cmp out/b1/dossier.json out/b2/dossier.json
IDENTICAL byte-for-byte
$ sha256sum out/b1/dossier.json out/b2/dossier.json
a9a8eee0e7d5e88898708cb54a9670beeeb8eec1c9b28f595b8e820129d28f8d  out/b1/dossier.json
a9a8eee0e7d5e88898708cb54a9670beeeb8eec1c9b28f595b8e820129d28f8d  out/b2/dossier.json
```

Dossier tidak diedit dengan tangan; keduanya keluaran `main.ts` → `buildDossier`, dibangun **sesudah**
retake keempat screenshot 07:26–07:27 WIB, jadi isinya cocok dengan `screenshots/` yang sekarang.

Isi dossier sehat dan di dalam batas:

```
schema        makefun/dossier/v1
images        4 (cover + 3), semuanya image/png, 220.828 / 144.387 / 143.921 / 86.442 B
              tiap gambar ≤ 262.144 B → OK
              sha256 tiap gambar sama dengan file di screenshots/ (dicek ulang dari base64):
                shot-1 f56345f0…  shot-2 9f0ca4ea…  shot-3 50e508cb…  shot-4 7a7c2c6f…
text          64.087 byte UTF-8, batas 163.840 B → OK
              memuat 22 offer dan kedua bentuk teks sinyal (pendek untuk kartu, penuh untuk detail)
total file    860.449 byte
app/ copy     identik dengan repo (diff -r bersih)
screenshots/  identik dengan repo (diff -r bersih)
```

Naik 196 byte dari dossier p17 (860.253 B) semata karena shot-3 yang baru (143.921 vs 143.775 B).

Catatan: build memakai `MAKEFUN_OUTPUT_DIR` supaya dua hasil bisa dibandingkan tanpa menyentuh `/output`.
`out/` ada di `.gitignore` dan **tidak** ikut commit — hanya bukti lokal.

## 11. Vendor byte-identik — LOLOS

```
$ sha256sum vendor/makefun-frontend.ts
4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240  vendor/makefun-frontend.ts
```

Sama persis dengan hash yang diwajibkan. `kit.json` tidak ada di repo ini (kit aslinya di
`/home/hatch/workspace/make-fun/kit/…`, di luar repo), jadi pembandingnya hash di brief.

## 12. `main.ts` jalan bersih — LOLOS (dengan catatan versi Node)

```
$ MAKEFUN_OUTPUT_DIR=out/b1 node main.ts ; echo rc=$?
main: app/ and screenshots/ copied to out/b1, dossier.json written (860449 bytes)
rc=0
$ node --version
v24.22.1
```

RENCANA menyebut Node 22; VM ini hanya punya **Node v24.22.1**. Build bersih di versi itu, dan `main.ts`
hanya memakai stdlib (`node:fs`, `node:path`, `node:crypto`) sehingga tidak ada API yang berubah
perilaku antara 22 dan 24.

## 13. Transkrip — GAGAL (sub-syarat system prompt)

Empat dari lima sub-syarat terpenuhi; satu tidak.

```
$ ~/.qwen/projects/-home-hatch-workspace-make-fun-black-friday/chats/*.jsonl
3 file, 6.759 record          (dihitung 28 Nov 2026 00:32 UTC; sesi masih menulis)
assistant turn: 1.000 (uuid unik 1.000, tanpa duplikat)
rentang: 2026-11-27T06:39:14Z → 2026-11-28T00:32:38Z  (semua di window 27–29 Nov 2026)
tool call: run_shell_command 646, edit 142, read_file 129, write_file 44, grep_search 26,
           tool_call 19, glob 1, tool_search 1, notebook_edit 1
baris kode ditulis agent: 3.652 (write_file) + 1.785 (edit/new_string) = 5.437 baris
total baris app/: 1.158 (html + css + js)
```

Rasio jauh di atas target 30%: agent menulis seluruh `app/` (1.158 baris) plus `scripts/`, `main.ts`,
`serve.ts`; sebagian baris terhitung dua kali karena file ditulis lalu diedit.

**Sub-syarat yang gagal — "system prompt terunggah".** Transkrip **tidak merekam system prompt**:

```
record type: system → 4.690
  ui_telemetry              4.432
  attribution_snapshot        239
  memory_catalog_snapshot      15
  chat_compression              4
record dengan field systemPrompt: 0
```

Tidak ada satu pun record yang memuat teks system prompt, dan tidak ada file system prompt terpisah di
direktori chat (hanya `.title.json` 310 byte berisi judul sesi).

Rujukan temuan p13 (`SYSTEM_PROMPT.md`, `prompts/p13_submit_help.txt`):

- **Cara upload jelas**: `makefun submit --system-prompt <file>` (repeatable), terlihat di
  `prompts/p13_submit_help.txt` baris 35 — `[--context <file>...] [--system-prompt <file>...] [--harness <name>]`.
- **Teksnya tidak ditemukan di mana pun**: Qwen Code 0.28.6 menyusun system prompt saat runtime;
  `QWEN_SYSTEM_MD` tidak diset dan `~/.qwen/system.md` tidak ada, jadi tidak ada blok verbatim di disk.
- `SYSTEM_PROMPT.md` **tidak boleh** dipakai sebagai `--system-prompt`: isinya catatan riset, dan file yang
  hanya menjelaskan alasan penahanan dihitung sebagai "tidak ada" oleh `transcripts_run_record`.

Konsekuensinya: entry yang dikirim tanpa file system prompt akan ditolak. Item ini **GAGAL** sampai teks
prompt benar-benar tersedia, dan teksnya tidak boleh ditebak atau direkonstruksi dari ingatan.

## 14. Repo publik + lisensi OSI — LOLOS (dengan catatan)

```
$ head -3 LICENSE
MIT License

Copyright (c) 2026 auroranightseeu
$ git remote -v
origin  https://github.com/auroranightseeu/black-friday-deal-finder-01 (fetch)
origin  https://github.com/auroranightseeu/black-friday-deal-finder-01 (push)
```

- LICENSE MIT ada di repo (OSI-approved), pemegang hak `auroranightseeu`.
- Remote `origin` menunjuk ke repo yang benar.

**Catatan:** dua sub-syarat tidak bisa dibuktikan dari checkout lokal — status **publik** repo dan
**tanggal pembuatan setelah kompetisi dibuka** adalah properti sisi GitHub. Yang tertulis di sini:
sesuai catatan pembuatan (publik, dibuat via API 27 Nov 2026). Tidak diverifikasi ulang dari sini, dan
tidak ada push pada run ini.

---

## Perubahan pada run ini (p19)

Tidak ada perubahan data produk/offer, harga, maupun kode situs. Yang berubah hanya file gambar dan
angka dokumentasi:

- **Keempat screenshot di-retake** dari commit `22ff4fe` (07:26–07:27 WIB). Koreksi dari user: file
  06:19 WIB diambil sebelum perbaikan teks kartu selesai, jadi tidak mewakili situs sekarang.
  Hasilnya: shot-1/2/4 identik byte-per-byte (render deterministik), shot-3 berubah
  143.775 → 143.921 B. Keempatnya ditulis ulang, bukan disalin.
- **Dossier dibangun ulang sesudah retake**: `a9a8eee0…`, 860.449 B (dari 860.253 B), dua build identik.
- Tidak ada perubahan pada `app/js/signals.js`, `app/js/render.js`, `style.css`, atau data.

Konteks dari run sebelumnya (p17) yang masih berlaku: kartu mencetak `o.signal.short`
(**"Routine · No verified 90-day baseline"**) dan halaman detail tetap mencetak `o.signal.evidence`
(kalimat penuh). Alasan: kartu memakai satu baris `nowrap` 270 px di kolom 293,75 px sedangkan kalimat
penuh butuh 620 px. Terukur **0/22 terpotong** di 360/390/768/1280, tinggi kartu tetap 170 px, dan
layar pertama 1280×800 tetap menampilkan **12 kartu penuh**.

## Masalah tersisa (bukan gate)

1. **15/22 offer tanpa jejak fetch tersimpan** — lihat item 8; jejak lama hilang bersama `/tmp`.
2. **0 baseline 90 hari** untuk semua 22 offer → semua sinyal `routine`. Konsekuensi aturan "jangan
   mengarang": CamelCamelCamel ber-CAPTCHA dan Keepa butuh login.
3. **9 dari 30 produk katalog tanpa offer** — tercatat di `DATA_SKIPPED.md`.
4. **System prompt belum tersedia sebagai file** — lihat item 13; ini penghalang submit yang sebenarnya.
5. **Node 24, bukan 22** seperti tertulis di RENCANA — lihat item 12.
