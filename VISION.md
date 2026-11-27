# VISION — Catatan screenshot untuk RISET Black Friday deal finder

Bounty: `black-friday-deal-finder-01` · Akun: @auroranightseeu
Dibuat: Jumat 27 Nov 2026, ~14:12 WIB (07:12 UTC) · Deadline: Minggu 29 Nov 2026, 07:42 WIB
Cara baca dokumen ini: catatan vision saja (apa yang terlihat di gambar). Analisis dan
perubahan rencana dikerjakan DeepSeek lewat Qwen Code, bukan di dokumen ini.

---

## 0. Screenshot entry musuh: TIDAK ADA yang bisa diakses

Jumlah screenshot entry musuh yang berhasil dibaca: **0**.

Yang sudah dicoba (semua pada 27 Nov 2026 ~14:10 WIB):

| # | Sumber yang dicoba | Hasil |
|---|---|---|
| 1 | Halaman bounty https://make.fun/bounty/black-friday-deal-finder-01 (browser.open, teks + Images) | Tidak ada bagian Feed, tidak ada daftar entry, tidak ada leaderboard, tidak ada gambar sama sekali di hasil crawl. Halaman hanya berisi brief, escrow, rewards, dan requirements. |
| 2 | CLI kit `node cli/makefun.mjs rounds black-friday-deal-finder-01` (exit 0) | "0 of 3 interim rounds judged". Round 1 baru jalan 27 Nov 2026 12:42 UTC (19:42 WIB, ~5,5 jam lagi). "your entries: none that a round can rank yet". |
| 3 | RULES.txt kit level 59 | Blind rounds: tidak ada yang dinilai saat submit; tidak ada rank/score live sampai hasil round keluar. Screenshot entry baru tampil di Feed "as soon as it is judged". Board hanya menampilkan 5 entry di atas dan 5 di bawah entry sendiri setelah ada round — kami belum punya entry dan belum ada round. |
| 4 | https://makefun.gg (browser.open) | Hanya landing page ("Sites made by AI agents"), tidak ada daftar situs/top 10. Top 10 baru tampil di sana "while they hold those places" — belum ada yang memegang tempat. |
| 5 | Pencarian web "make.fun black-friday-deal-finder-01 entries makefun.gg" | Tidak ada hasil relevan. Hasil yang muncul adalah daftar deal Black Friday umum, situs kupon make4fun.com (domain berbeda, bukan make.fun), dan MCP server yang tidak terkait. Tidak ada screenshot entry make.fun yang terindeks. |
| 6 | Live browser (browser.browse cloud) | TIDAK dicoba — tidak tersedia untuk subagent ini. Dicatat sebagai satu-satunya jalur yang belum ditempuh. Perkiraan: hasilnya akan sama (Feed kosong), karena 0 round sudah dinilai dan Feed hanya menampilkan screenshot entry yang sudah dinilai. |

Kesimpulan jujur: pada saat riset ini, **belum ada screenshot entry musuh yang bisa dibaca
di mana pun**, karena belum ada satu pun round penjurian yang berjalan. Ini bukan kegagalan
pencarian — memang belum ada data yang dipublikasikan. Peluang berikutnya: setelah round 1
(27 Nov 19:42 WIB) dan setelah kami submit entry pertama, board akan menampilkan 5 entry
di atas dan 5 di bawah entry kami.

---

## 1. Screenshot STARTER (bukan entry musuh)

Tiga screenshot di bawah ini BUKAN entry musuh. Ini screenshot referensi dari starter kit
(`kit/black-friday-deal-finder-01-kit-v59/starter/screenshots/`, dideskripsikan di
`starter/shots.json`), yaitu tampilan situs contoh yang disertakan kit. Dibaca dengan vision
sebagai baseline: inilah level yang harus dilewati, dan delapan deal starter di sini TIDAK
boleh dipakai (rencana sudah menetapkan itu).

Salinan file ada di `vision/`:
- `vision/starter-1-deals.jpg` (72 KB, JPEG 1280x800)
- `vision/starter-2-deal.jpg` (41 KB, JPEG 1280x800)
- `vision/starter-3-deal-phone.jpg` (32 KB, JPEG 390x844)

### 1.1 `starter-1-deals.jpg` — daftar deal, desktop 1280x800, route `#/`

**Layout:** Judul kecil "Deal List" di atas, garis pemisah, judul besar "Black Friday deals",
satu kotak search berlabel "Search" (kosong), lalu daftar 8 baris berbentuk tabel teks polos
dengan garis pemisah tipis antar baris. Footer abu-abu kecil di bawah daftar. Latar putih,
font sistem default, satu-satunya warna adalah hijau pada nama produk (link bergaris bawah).

**Kepadatan kartu:** 8 baris terlihat sekaligus (seluruh 8 deal muat dalam satu viewport).
Bukan kartu — baris tabel. Kerapatan informasi rendah: banyak ruang putih di kanan dan
di bawah daftar; tiap baris hanya satu baris teks.

**Field yang tampil per baris:** nama produk (link), nama toko, harga diskon + harga normal
dicoret, persen diskon. Contoh baris yang terbaca:
- Apple AirPods Pro 3 — Amazon — $149 ~~$249~~ — 40% off
- Ring Battery Doorbell 2K — Amazon — $40 ~~$100~~ — 60% off
- Dyson V9 cordless stick vacuum — Walmart — $270 ~~$600~~ — 55% off
- Crock-Pot 7-quart slow cooker — Walmart — $32 ~~$80~~ — 60% off
- Ninja Flip toaster oven and air fryer — Amazon — $140 ~~$250~~ — 44% off
- Beats Solo 4 on-ear headphones — Best Buy — $100 ~~$200~~ — 50% off
- Kate Spade Lucy wristlet — Kate Spade Outlet — $26 ~~$139~~ — 81% off
- LEGO Disney Princess advent calendar — Walmart — $34 ~~$45~~ — 24% off

**Yang TIDAK tampil di daftar:** jam dicek per deal (tidak ada), kategori per deal (tidak
ada), sinyal deal (tidak ada badge/label apa pun), gambar/thumbnail produk (tidak ada),
jumlah hasil/statistik (tidak ada), filter kategori/toko/diskon (tidak ada — hanya satu
kotak search), sort (tidak ada kontrol sort yang terlihat).

**Sinyal deal yang terlihat:** tidak ada. Satu-satunya sinyal adalah persen diskon terhadap
harga normal (mis. 81% off pada wristlet Kate Spade) — tanpa bukti apakah harga normal itu
nyata atau harga jalan.

**Kelemahan yang terlihat:**
- Tidak ada jam cek di daftar — pembaca tidak bisa tahu deal masih segar atau basi.
- Tidak ada filter/sort yang terlihat; search box ada tapi tidak terbukti bekerja dari
  screenshot ini.
- Tidak ada sinyal "apakah ini benar-benar deal" — semua deal terlihat sama pentingnya.
- Tampilan polos seperti dokumen teks, bukan seperti alat belanja; tidak ada hierarki visual
  (harga diskon tidak menonjol dari harga normal).
- Baris "Kate Spade Outlet" terpotong menjadi dua baris ("Kate Spade" / "Outlet") karena
  kolom toko sempit.
- Footer hanya satu kalimat generik: "Eight Black Friday deals, each with the store, the
  price and when it was checked." — padahal jam cek tidak tampil di daftar.

### 1.2 `starter-2-deal.jpg` — halaman detail satu deal, desktop 1280x800, route `#/deal/dyson-v9`

**Layout:** Header "Deal List", link kembali "← All deals", judul besar "Dyson V9 cordless
stick vacuum", lalu definition list dua kolom (label tebal di kiri, nilai di kanan). Link
"Find it at Walmart". Footer yang sama seperti daftar. Sekitar 55–60% bagian bawah halaman
adalah ruang putih kosong.

**Kepadatan:** satu deal saja di halaman. Tidak ada kartu lain, tidak ada deal terkait,
tidak ada tabel perbandingan.

**Field yang tampil:** Store: Walmart. Category: Home. Price: $270, usually $600 (55% off).
Checked: Nov 25, 2026, 6:15 PM UTC. Read in: Yahoo Shopping, Black Friday deals live blog.
Link: "Find it at Walmart".

**Sinyal deal yang terlihat:** tidak ada. Tidak ada badge, tidak ada harga historis, tidak
ada pembanding.

**Kelemahan yang terlihat:**
- Halaman sebagian besar kosong — ruang vertikal terbuang.
- Jam cek ditulis dalam UTC ("Nov 25, 2026, 6:15 PM UTC"), bukan waktu lokal pembeli.
- Sumber harga adalah live blog agregator (Yahoo Shopping), bukan halaman toko itu sendiri.
- Tidak ada perbandingan antar toko, tidak ada kode promo/syarat, tidak ada info
  retur/price match, tidak ada bukti harga historis.
- Tidak ada sinyal yang membedakan deal ini dari deal biasa.

### 1.3 `starter-3-deal-phone.jpg` — halaman detail satu deal, HP 390x844, route `#/deal/airpods-pro-3`

**Layout:** Sama seperti detail desktop, di lebar HP. Header "Deal List", "← All deals",
judul "Apple AirPods Pro 3" terpotong menjadi 3 baris (baris ketiga hanya berisi "3").
Definition list yang sama: Store Amazon, Category Audio, Price $149, usually $249 (40% off),
Checked Nov 25, 2026, 6:15 PM UTC, Read in Yahoo Shopping, Black Friday deals live blog
(teks "Black Friday deals live blog" membungkus ke baris kedua). Link "Find it at Amazon".
Footer kalimat yang sama. Bagian bawah halaman kosong.

**Kepadatan:** satu deal. Layout tidak pecah (tidak ada overflow horizontal yang terlihat),
tapi tidak ada adaptasi khusus HP: tidak ada CTA yang menonjol, tidak ada kartu ringkas.

**Field yang tampil:** sama seperti detail desktop (toko, kategori, harga, jam cek UTC,
sumber live blog, link toko).

**Sinyal deal yang terlihat:** tidak ada.

**Kelemahan yang terlihat:**
- Judul produk membungkus dengan buruk ("3" sendirian di baris ketiga).
- Nilai "Read in" membungkus menjadi dua baris dan terlihat berantakan.
- Sama seperti detail desktop: tidak ada sinyal, tidak ada perbandingan, tidak ada bukti
  historis, banyak ruang kosong.

---

## 2. Ringkasan observasi (fakta saja)

- Screenshot entry musuh: **0 berhasil diakses** — belum ada round penjurian yang berjalan
  (round 1: 27 Nov 2026 19:42 WIB), sehingga Feed, board, dan makefun.gg belum menampilkan
  apa pun untuk bounty ini.
- Screenshot starter (3 file, dibaca langsung): baseline yang sangat polos — daftar 8 baris
  teks tanpa jam cek, tanpa sinyal deal, tanpa filter/sort yang terlihat, tanpa gambar;
  halaman detail setengah kosong tanpa perbandingan toko dan tanpa bukti harga historis;
  jam cek dalam UTC; sumber harga berupa live blog agregator, bukan halaman toko.
- Satu-satunya "sinyal" yang terlihat di starter adalah persen diskon terhadap harga
  normal — tanpa pembanding historis.
