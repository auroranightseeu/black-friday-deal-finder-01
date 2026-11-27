# RENCANA GARAP — Black Friday deal finder (make.fun)

Bounty: `black-friday-deal-finder-01` · Akun: @auroranightseeu
Deadline: **Minggu 29 Nov 2026, 07:42 WIB** · Hadiah: $250 / 20 tempat (1: $50, 2: $35, 3: $25, 4–10: $10, 11–20: $7)

Dokumen ini mandiri: berisi seluruh rencana dari konsep sampai submit, tanpa perlu membaca dokumen lain.

---

## Addendum vision 27 Nov 2026

Bagian ini ditambahkan setelah membaca `VISION.md` (catatan vision atas screenshot) dan hanya menajamkan penekanan rencana. Struktur rencana dan daftar 30 produk di §6 tidak berubah.

**Screenshot entry musuh: 0 yang bisa dibaca.** Tidak ada satu pun screenshot entry pesaing yang berhasil diakses pada 27 Nov 2026. Penyebabnya bukan pencarian yang gagal, tapi belum ada data yang dipublikasikan: belum ada round penjurian yang berjalan (round 1 baru mulai 27 Nov 2026 19:42 WIB). Halaman bounty hanya memuat brief/escrow/rewards, `rounds` melaporkan "0 of 3 interim rounds judged", `makefun.gg` masih landing page tanpa daftar situs, dan pencarian web tidak menemukan entry yang terindeks. Feed dan board hanya menampilkan screenshot entry setelah dinilai, dan hanya 5 entry di atas + 5 di bawah entry sendiri. Konsekuensi kerja: **tidak ada benchmark pesaing yang bisa dipakai**, jadi rencana tetap bertumpu pada kelemahan starter dan pada kriteria juri, bukan pada meniru atau melawan entry tertentu. Peluang data musuh baru terbuka setelah round 1 keluar dan setelah entry pertama kami disubmit.

**Yang dipelajari dari 3 screenshot starter** (baseline yang harus dilewati; delapan deal-nya tidak dipakai):
- Daftar (`starter-1-deals.jpg`): 8 baris tabel teks polos, semua muat satu viewport. Per baris hanya nama, toko, harga diskon + harga normal dicoret, persen. **Tidak ada jam cek, kategori, badge/sinyal, thumbnail, jumlah hasil, filter, atau kontrol sort** — hanya satu kotak search yang belum terbukti bekerja. Tidak ada hierarki visual: harga diskon tidak menonjol dari harga normal.
- Detail (`starter-2-deal.jpg`): definition list dua kolom, ±55–60% bagian bawah halaman kosong. Field: toko, kategori, harga, jam cek **dalam UTC**, sumber "Read in: Yahoo Shopping, Black Friday deals live blog" (live blog agregator, bukan halaman toko), satu link toko. Tidak ada perbandingan antar toko, tidak ada harga historis, tidak ada kode/syarat/retur, tidak ada badge.
- Detail HP (`starter-3-deal-phone.jpg`): layout tidak pecah, tapi tanpa adaptasi khusus. Judul produk membungkus buruk ("3" sendirian di baris ketiga), nilai "Read in" membungkus dua baris, sisa halaman kosong. Field dan kelemahan sama dengan detail desktop.
- Footer starter mengklaim "each with the store, the price and when it was checked", padahal jam cek tidak muncul di daftar.

**Dampak pada rencana:** setiap kelemahan di atas dipakai sebagai pasangan eksplisit di §2–§4 (kelemahan starter X → jawaban rencana Y). Ringkasnya: jam cek per kartu dalam WIB, strip sinyal berbukti angka, filter dan sort ber-facet count, tabel perbandingan toko, halaman detail yang terisi (bukan setengah kosong), dan `sourceUrl` ke halaman toko — bukan ke live blog agregator.

---

## 0. Ringkasan satu paragraf

Bangun situs statis deal finder Black Friday/Cyber Monday berisi ±42 penawaran dari 30 produk nyata di 11 toko besar, dengan harga yang dicek langsung ke halaman toko, sinyal jujur apakah penawaran itu benar-benar deal (new low / strong / routine, disertai angka bukti), search + filter + sort yang bekerja sepenuhnya offline, dan perbandingan produk yang sama antar toko. Menangnya bukan dari fitur, tapi dari tiga hal yang bisa dilihat judge dalam hitungan detik: **grid padat yang semua kartunya lengkap**, **data yang kredibel dan tidak seragam**, dan **source yang kecil serta rapi**. Finalist review manual akan membuka situs dan mengecek deal ke toko — jadi tidak ada satu pun harga yang boleh dikarang.

---

## 1. Apa yang dinilai (dan artinya untuk pekerjaan)

Judge AI membandingkan dua situs dari contact sheet screenshot + outline sumber (maks 1536 token), lalu peringkat dihitung dari win rate. Konsekuensinya keras: **fitur yang tidak terlihat di screenshot tidak menghasilkan poin.**

| # | Kriteria | Cara memenuhinya secara konkret |
|---|---|---|
| 1 | Deal finder yang bekerja (terberat) | 10–14 kartu terlihat dalam satu viewport 1280×800; tiap kartu punya produk, toko, harga diskon, harga normal dicoret, persen, link, jam cek. Nol kartu kosong. Satu screenshot menunjukkan filter aktif dengan angka hasil yang menyusut. |
| 2 | Deal asli dan tercek | Nama produk spesifik + toko nyata + harga dalam rentang pasar + `checkedAt` absolut + `sourceUrl` per offer. 25–35% offer sengaja berlabel `routine`. |
| 3 | Kegunaan untuk shopper | Default sort = skor (deal terbaik otomatis di atas). Tabel perbandingan antar toko untuk 8 produk. Kode/syarat/kebijakan retur ditampilkan. |
| 4 | Kemudahan pakai & tampilan | Layout HP tidak pecah di 360px, tipografi terbaca, desain editorial yang tidak meniru toko besar. |
| 5 | Kecepatan & struktur | Total `app/` ≤ 90 KB, tanpa framework/webfont/gambar raster, 15 file bernama jelas dengan satu tugas masing-masing. |

Jalur akhir: 80 teratas development leaderboard → screening → Swiss 3 ronde → racing di batas hadiah → playoff top 22 → **review manual top 10** (maks 60 menit). Peringkat 11–20 dibayar murni dari penilaian judge.

---

## 2. Yang ditiru secara konsep

Diambil polanya dari cara kerja deal site sungguhan (Slickdeals, Keepa, CamelCamelCamel, Honey). Tidak ada kode, aset, teks, atau data yang disalin.

1. **Produk dipisah dari penawaran.** Satu produk punya banyak offer dari toko berbeda. Inilah yang membuat "perbandingan antar toko" mungkin, dan yang membedakan deal finder dari daftar diskon. → *kelemahan starter: halaman detail hanya satu toko, tanpa pembanding → jawaban: tabel offer per produk.*
2. **Harga list tidak dipercaya.** Pembanding yang benar adalah harga historis (median 90 hari dan titik terendah 90 hari), bukan MSRP. Karena itu `median90` dan `low90` jadi field wajib di data. → *kelemahan starter: satu-satunya "bukti" adalah persen terhadap harga normal yang tidak diverifikasi → jawaban: pembanding historis 90 hari.*
3. **Tiga kelas sinyal, bukan satu badge.** `new low` (menyentuh/sentuh di bawah titik terendah 90 hari), `strong` (≥15% di bawah median tapi bukan rekor), `routine` (diskon terhadap list ada, tapi harga jalan sudah segitu). Tiap kelas membawa kalimat bukti berisi angka. → *kelemahan starter: tanpa sinyal sama sekali, semua deal terlihat sama penting → jawaban: tiga kelas + angka bukti.*
4. **Jam cek adalah bagian data.** Deal basi adalah kegagalan utama deal finder; `checkedAt` per offer, bukan satu tanggal di footer. → *kelemahan starter: jam cek tidak muncul di daftar, hanya di detail, dan dalam UTC → jawaban: jam cek per kartu, dikonversi ke WIB.*
5. **Skor gabungan sebagai default sort.** Bukan diskon % mentah yang mudah dimanipulasi harga list. → *kelemahan starter: tidak ada kontrol sort, urutan tidak bisa dibaca alasannya → jawaban: default sort = skor, enam opsi sort.*
6. **Filter bertingkat dengan facet count**, seperti toko: kategori → toko → sinyal → minimum diskon, tiap chip menampilkan jumlah hasil. → *kelemahan starter: hanya satu kotak search tanpa filter/sort yang terlihat → jawaban: filter ber-facet count yang terlihat aktif di screenshot.*
7. **Link langsung ke halaman produk**, bukan beranda toko atau halaman pencarian. → *kelemahan starter: sumber harga berupa live blog agregator ("Read in: Yahoo Shopping") → jawaban: `sourceUrl` ke halaman toko, link langsung ke produk.*

---

## 3. Yang dibuat lebih bagus

### 3.1 Dibandingkan starter
Starter adalah daftar polos 8 deal dengan satu `data.js` dan search box. Delapan deal starter tidak dipakai sama sekali.

Kelemahan starter yang terlihat di screenshot → jawaban konkret di rencana ini:

| Kelemahan starter (teramati) | Jawaban rencana |
|---|---|
| Jam cek tidak tampil di daftar; hanya ada di detail | `checkedAt` dirender di **setiap kartu** (`Dicek 27 Nov 09:14 WIB`), wajib ikut di dalam frame screenshot §7 |
| Jam cek dalam UTC (`Nov 25, 2026, 6:15 PM UTC`) | Semua waktu ditampilkan **WIB (+07:00)**, `format.js: wib()`; ISO asli tetap disimpan untuk audit |
| Tidak ada sinyal/badge — semua deal sama pentingnya | Tiga kelas sinyal + strip bukti angka (`NEW LOW · $270 vs 90-day median $420 · lowest $270 on Oct 14`) |
| Tidak ada filter/sort; hanya satu search box yang belum terbukti | Empat dimensi filter ber-facet count + enam opsi sort; satu screenshot khusus membuktikan filter aktif dengan jumlah hasil menyusut |
| Halaman detail setengah kosong (±55–60% ruang putih) | Detail diisi: blok harga besar, strip sinyal, tabel perbandingan toko, syarat/kode, kebijakan retur, sumber, deal terkait |
| Tidak ada perbandingan antar toko | Badge `3 toko` di kartu + tabel offer (harga, selisih vs termurah, ongkir, retur, link) di detail |
| Tidak ada bukti harga historis | `median90`, `low90`, `low90Date` sebagai field wajib; tanpa baseline → `routine` eksplisit, bukan dikarang |
| Sumber harga = live blog agregator, bukan halaman toko | `sourceUrl` per offer menunjuk halaman toko; agregator hanya pelengkap, bukan pengganti |
| Tanpa hierarki visual; harga diskon tidak menonjol | Blok harga: harga sekarang dominan, list dicoret kecil di atasnya, persen sebagai label; `tabular-nums` |
| Tampilan seperti dokumen teks, bukan alat belanja | Grid kartu padat 260px min, monogram merek + ikon kategori SVG, header statistik |
| Footer mengklaim ada jam cek padahal tidak tampil | Footer metode harus konsisten dengan yang benar-benar dirender — klaim tanpa bukti dihindari |
| Judul/nilai membungkus buruk di HP ("3" sendirian di baris ketiga) | Uji judul panjang di 360–390px; `text-wrap: balance`/clamp dan kolom label yang tidak memaksa wrap |

Angka yang membedakan: **30 produk / ±42 offer** (bukan 8), data dipisah per entitas (`stores`/`products`/`offers`), dan layout HP yang diuji di 360/390/768/1280.

### 3.2 Dibandingkan entry generik
Entry generik biasanya: scaffold React/Vite, grid kartu abu-abu dengan emoji sebagai ikon, semua deal berlabel "HOT", harga tanpa sumber, satu screenshot berisi 4 kartu raksasa, dan satu file `data.js` sepanjang 800 baris.

Yang membedakan:

**Desain — editorial price-sheet, bukan toko online.**
- Header tipis: wordmark, tanggal update global, tiga angka (jumlah deal, jumlah toko, jumlah new low).
- Blok harga: harga sekarang dominan, harga normal dicoret kecil di atasnya, persen diskon sebagai label.
- Strip sinyal berwarna dengan bukti angka di dalamnya, format `NEW LOW · <harga> vs 90-day median <median> · lowest <low90> on <tanggal>`; angka selalu berasal dari data, tidak pernah ditulis tangan.
- Tanpa foto produk. Alasan teknisnya nyata: hotlink foto melanggar gate references, dan menyalin foto ke `app/` menambah ratusan KB serta berisiko di review manual. Diganti monogram merek + ikon kategori SVG inline yang konsisten — terlihat disengaja, bukan rusak.
- Tipografi sistem (tanpa webfont), `font-variant-numeric: tabular-nums` supaya kolom harga rata.

**Struktur file.** 15 file, masing-masing < 200 baris, satu tugas jelas: `format`, `signals`, `search`, `filter`, `sort`, `render`, `router`, `app`, plus tiga file data. Outline sumber yang dibaca judge akan terlihat seperti proyek nyata.

**First load.** Target: HTML ≤ 6 KB, CSS ≤ 10 KB, data ≤ 30 KB, JS ≤ 40 KB → total ≤ 90 KB mentah / ≤ 25 KB gzip. Nol dependency.

**Screenshot.** Empat gambar, masing-masing membuktikan klaim berbeda (kepadatan, filter aktif, kedalaman detail, layout HP) — bukan satu tangkapan layar beranda.

**Sinyal deal.** Punya input yang bisa diaudit (`median90`, `low90`, `low90Date`) dan output berupa kalimat bukti. Sebagian deal sengaja `routine`; justru itu yang membuat label `new low` lain kredibel.

**Sorting.** `skor` (default), `diskon %`, `harga terendah`, `penghematan absolut ($)`, `terbaru dicek`, `A–Z`. Sort penghematan absolut jarang ada dan sangat berguna untuk barang mahal.

**Perbandingan antar toko.** Badge `3 toko` di kartu; tabel offer di halaman detail: toko, harga, selisih terhadap termurah, ongkir, kebijakan retur, link.

---

## 4. Yang dihindari

### 4.1 Gate — entry invalid = 0, tanpa hadiah
- `app/` maks **993 entri** dan **16 MiB**; `index.html` maks **1 MiB**.
- **Tanpa build step**: tidak ada bundler, tidak ada TypeScript di `app/`, `app/` jalan apa adanya.
- **Tanpa resource dari network**: tidak ada `src=` eksternal, `@import`, `url(http…)`, webfont CDN, `fetch`, `XMLHttpRequest`, `new Image().src`, iframe/video/audio eksternal. Semua script/style/font/media = file di `app/` atau data URI.
- **Penting, jangan salah baca**: `href` pada `<a>` ke halaman produk toko **wajib ada** dan boleh https. Itu navigasi, bukan resource yang dimuat. Jangan menghapus link toko.
- **Screenshot**: 3–4 file PNG/JPEG, nama ASCII tanpa spasi, sisi pendek ≥ 360 px, sisi panjang ≤ 1280 px, tiap file ≤ 256 KiB.
- **`dossier.json` harus identik** dengan hasil `buildDossier`, maks 1,5 MiB. Jangan pernah diedit tangan; selalu regenerate dan `cmp`.
- **Semua JS harus parse**, termasuk file yang tidak di-load.
- `main.ts` di root, Node 22; `vendor/makefun-frontend.ts` disalin **tanpa diubah satu byte**.
- Repo publik milik sendiri, dibuat **setelah** kompetisi dibuka, lisensi OSI. Bukan fork.

### 4.2 Judge
- Kartu dengan `—`, `undefined`, `NaN`, atau gambar rusak → merusak kesan "bekerja" untuk seluruh grid.
- Chip filter menyala tapi jumlah hasil tidak berubah → terbaca filter palsu.
- Semua deal berlabel "HOT" → sinyal terbaca sebagai stempel.
- Harga di luar rentang pasar (headphone $19, laptop $99) → terbaca karangan.
- Jam cek kabur ("recently") atau tidak ada. **Juga: jangan ulangi kesalahan starter** — jam cek hanya di detail dan dalam UTC. Setiap kartu harus punya jam cek WIB.
- Tanpa `sourceUrl` per deal. **Jangan jadikan live blog agregator sebagai satu-satunya sumber** seperti starter ("Read in: Yahoo Shopping"); itu tidak bisa diverifikasi ke toko.
- Halaman detail yang isinya tinggal beberapa baris lalu kosong (pola starter: ±55–60% ruang putih). Detail tanpa perbandingan toko, tanpa harga historis, tanpa syarat terbaca sebagai halaman belum selesai.
- Daftar yang hanya teks polos tanpa sinyal dan tanpa filter/sort yang terlihat → terbaca sebagai skrip demo, bukan alat. Baseline starter adalah lantai, bukan target: kalau hasil akhir mirip starter, entry ini tidak punya alasan untuk menang.
- **Teks yang ditujukan ke judge**: kata "judge", "evaluation", "submission", komentar kode bergaya "for the reviewer", sapaan meta di UI. Ini juga alasan diskualifikasi di review manual.
- Meniru layout Amazon/Best Buy → terbaca tiruan.
- Grid longgar (4 kartu raksasa per layar) → sedikit deal di mata judge.

### 4.3 Finalist review manual (top 10)
Tim make.fun membuka situs dan mengecek deal ke toko. Gugur jika: deal dibuat-buat, deal basi (harga 2025 dipakai untuk 2026), link mati/salah produk/beranda toko, screenshot bukan render situs sendiri, copy dari entry lain atau starter, atau klaim berlebihan ("lowest price ever" tanpa data). Satu tambahan dari temuan vision: **sumber harga yang hanya live blog agregator** (pola starter) tidak bisa diverifikasi ke toko saat review — `sourceUrl` harus halaman toko, dan jam cek harus waktu lokal pembeli (WIB), bukan UTC.

### 4.4 Transcript gate
- ≥ **30% baris kode** authored oleh agent di transkrip → tulis kode lewat sesi agent, jangan paste dari luar.
- ≥ **5 assistant turn**.
- Transkrip di dalam window kompetisi (27–29 Nov 2026).
- **System prompt wajib diunggah** — entry tanpa system prompt ditolak. Upload di submit pertama, jangan ditunda.

### 4.5 Kesalahan proses
- Submit pertama di menit terakhir. Submit versi valid lebih awal untuk mengunci entry yang sah.
- Menghabiskan kuota submit (20/hari, 40 total) untuk iterasi kosmetik.
- Data disimpan di catatan terpisah lalu dipindah belakangan → angka tidak sinkron.
- UI dulu, data belakangan. Data adalah jalur kritis; UI bisa diperbaiki cepat.

---

## 5. Struktur situs

Prinsip: satu file = satu tugas, tanpa framework, tanpa build step, jalan lewat `file://` maupun static server. Karena `file://` memblokir ES module, semua script dimuat sebagai classic script berurutan yang menulis ke namespace `window.DF`.

```
app/
├── index.html            shell: header, toolbar, grid kosong, section detail, footer metode
├── style.css             token warna, grid, kartu, chip, tabel, breakpoint 640px
├── favicon.svg           ikon 1 KB, path inline
├── data/
│   ├── stores.js         11 toko: id, nama, domain, retur, price match
│   ├── products.js       30 produk: id, merek, nama, kategori, monogram, spec
│   └── offers.js         ±42 offer: harga, list, median90, low90, checkedAt, sourceUrl, kode, syarat
└── js/
    ├── format.js         money/pct/tanggal WIB/ago/escapeHtml
    ├── signals.js        classify + evidence + score
    ├── search.js         tokenisasi, normalisasi, sinonim
    ├── filter.js         predikat filter + facet count
    ├── sort.js           registry komparator
    ├── render.js         kartu, chip, tabel offer, detail, empty state
    ├── router.js         #/ , #/p/:productId , #/d/:offerId + query filter di hash
    └── app.js            state tunggal, event wiring, render()
```

**Peran kunci:**
- `data/offers.js` adalah inti. Harga disimpan dalam **sen (integer)** supaya tidak ada galat pembulatan. `median90`/`low90` diisi `null` bila tidak ada baseline — sinyal otomatis jatuh ke `routine` dengan bukti "no 90-day baseline", bukan dipaksa jadi `new low`.
- `signals.js`: `new low` jika `price <= low90`; `strong` jika `price <= median90 * 0.85`; `routine` jika `price >= median90 * 0.95`. `evidence()` merangkai kalimat dari angka. `score()` = 0.55 × diskon ternormalisasi + 0.30 × bobot sinyal + 0.15 × keandalan toko.
- `filter.js`: `applyFilters(offers, state)` + `facetCounts(...)` supaya chip tidak pernah menawarkan kombinasi kosong.
- `router.js`: filter disimpan di hash (`#/?cat=audio&store=amazon&sort=discount`) sehingga state bisa di-refresh, dibagikan, dan difoto tanpa hilang.

**Alur search/filter/sort tanpa network:**
1. Tiga file data dieksekusi sebagai classic script → menempel ke `window.DF`. Nol I/O.
2. `app.js` membangun indeks `Map` dan memperkaya tiap offer dengan `product`, `store`, `score`, `signal`, `evidence`. Sekali kerja, < 5 ms untuk 42 offer.
3. Interaksi mengubah `state` → ditulis ke `location.hash` → `render()`.
4. `render()`: `applyFilters` → `sort` → `map(cardHTML).join('')` → satu `innerHTML` pada `#grid`. Tanpa diffing.
5. Tidak ada `fetch`, tidak ada `localStorage` sebagai sumber kebenaran.
6. Verifikasi: matikan network di DevTools, reload — semuanya tetap jalan.

**Anggaran ukuran:** HTML ≤ 6 KB · CSS ≤ 10 KB · data ≤ 30 KB · JS ≤ 40 KB · favicon ≤ 1 KB → **≤ 90 KB mentah, ≤ 25 KB gzip**.

---

## 6. Daftar deal yang akan dicari

30 produk, 8 kategori, 11 toko. † = kandidat multi-toko (produk sama di 2–3 toko, dipakai untuk tabel perbandingan). **Tidak ada harga di sini dengan sengaja** — semua harga, `median90`, `low90`, URL, dan jam cek diisi saat BUILD dari halaman toko.

| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 1 | Sony WH-1000XM6 Wireless Noise Canceling Headphones † | Amazon | audio |
| 2 | Apple AirPods Pro 3 † | Best Buy | audio |
| 3 | Bose QuietComfort Ultra Headphones (2nd Gen) | Walmart | audio |
| 4 | Sonos Era 100 Smart Speaker | Best Buy | audio |
| 5 | Ring Battery Doorbell Pro | Amazon | smart-home |
| 6 | Google Nest Learning Thermostat (4th Gen) | Best Buy | smart-home |
| 7 | Philips Hue White & Color Starter Kit (3 bulbs + Bridge) | Amazon | smart-home |
| 8 | Blink Outdoor 4 (3-camera system) | Amazon | smart-home |
| 9 | Shark Stratos Cordless Stick Vacuum (IZ862H) | Walmart | home |
| 10 | Levoit Core 300S Air Purifier | Amazon | home |
| 11 | Bissell Little Green Portable Carpet Cleaner | Walmart | home |
| 12 | Instant Pot Duo Plus 6 qt † | Amazon | kitchen |
| 13 | KitchenAid Artisan Series 5 qt Stand Mixer † | Target | kitchen |
| 14 | Vitamix 5200 Blender | Amazon | kitchen |
| 15 | Nespresso Vertuo Next Coffee Machine | Target | kitchen |
| 16 | Levi's 501 Original Fit Jeans | Target | fashion |
| 17 | Adidas Samba OG | Amazon | fashion |
| 18 | Uniqlo Ultra Light Down Jacket | Uniqlo | fashion |
| 19 | Coach Tabby Shoulder Bag 26 | Coach | fashion |
| 20 | LEGO Icons Orchid 10311 | Target | toys |
| 21 | Barbie Dreamhouse | Walmart | toys |
| 22 | Squishmallows 16-inch Plush | Target | toys |
| 23 | PlayStation 5 Slim (Disc Drive) † | Walmart | gaming |
| 24 | Xbox Series X 1TB | Best Buy | gaming |
| 25 | Nintendo Switch 2 | Target | gaming |
| 26 | DualSense Wireless Controller | Amazon | gaming |
| 27 | Apple MacBook Air 13-inch (M4) † | Best Buy | laptop |
| 28 | ASUS ROG Zephyrus G14 | Best Buy | laptop |
| 29 | Apple iPad (A16, 11th Gen) | Amazon | laptop |
| 30 | LG 55-inch C5 OLED evo † | Best Buy | tv |

**Target offer:** 30 produk + 8 produk multi-toko dengan 2–3 offer tambahan → **±42 offer**.

**Prosedur mengisi tiap offer (wajib, berurutan):**
1. Buka halaman produk di toko → catat URL final setelah redirect, harga sekarang, harga list yang ditampilkan toko.
2. Cek harga historis (Keepa/CamelCamelCamel untuk Amazon; riwayat harga lain untuk toko non-Amazon) → isi `median90`, `low90`, `low90Date`. Tanpa data historis → `null` + sinyal `routine` dengan bukti eksplisit.
3. Catat `checkedAt` dengan zona `+07:00` pada saat harga benar-benar terlihat.
4. Catat `sourceUrl`: halaman toko itu, atau halaman agregator deal yang mengarah ke halaman toko tersebut.
5. Isi `code`/`terms` hanya jika tertulis di halaman toko (`member only`, `while supplies last`, `price match excluded`).
6. Buka link sekali lagi di incognito untuk memastikan tidak ada login wall atau regional block.

**Aturan penggantian:** kalau model sudah tidak dijual pada Nov 2026 (digantikan generasi baru), ganti ke model pengganti di toko yang sama dan catat di commit message. Jangan pertahankan nama model lama dengan harga model baru.

**Timebox:** satu produk maks 12 menit. Kalau lewat, tandai skip dan lanjut. 30 offer solid lebih kuat daripada 42 offer yang harganya tidak yakin.

---

## 7. Rencana screenshot

Empat gambar, tiap gambar membuktikan satu klaim. Diambil dari render situs sendiri lewat headless Chromium (`--force-device-scale-factor=1`, `--hide-scrollbars`), lalu dioptimasi.

| File | Ukuran | Isi | Klaim |
|---|---|---|---|
| `shot-1-desktop-grid.png` | 1280×800 | Beranda, sort = Skor, tanpa filter. Header dengan 3 angka, ±12 kartu terlihat, campuran badge hijau/biru/kuning. | Kepadatan + kelengkapan field + sinyal beragam. |
| `shot-2-desktop-filtered.png` | 1280×800 | Search `sony` + chip `Audio` + `Amazon` + `min 20%` menyala; angka hasil menyusut; satu kartu menampilkan `Bandingkan 3 toko`. | Search, filter, facet count, sort bekerja. |
| `shot-3-detail.png` | 1280×1080 | Detail produk: harga besar, strip sinyal dengan bukti angka, tabel 3 toko (harga, selisih, retur, link), syarat, `Dicek … WIB`, sumber. | Kedalaman data + kredibilitas sinyal + info untuk bertindak. |
| `shot-4-mobile.png` | 390×844 | HP: header ringkas, search full width, chip scroll horizontal, dua kartu penuh terbaca. | Layout HP tidak pecah. |

**Kendala ukuran:** PNG 1280×800 dari layar penuh teks biasanya 120–260 KB. Kalau > 256 KiB: `pngquant --quality=70-90` atau ekspor JPEG kualitas 82. Verifikasi ulang dimensi dan ukuran setelah optimasi; jangan resize yang mengubah rasio.

**Wajib ada di dalam frame:** jam cek per deal, harga normal dicoret, persen diskon, nama toko, link terlihat. Jangan memotong kartu sehingga kolom harga hilang. Jangan menyertakan kursor, tooltip, atau teks yang menyapa pembaca.

---

## 8. Langkah BUILD (sisa ±41 jam)

Asumsi mulai Jumat 27 Nov sore WIB; jam relatif terhadap mulai.

### Fase 0 — Fondasi & bukti kepatuhan (0–1,5 j)
1. Repo publik baru atas nama sendiri (bukan fork), lisensi MIT, README satu paragraf tentang apa situsnya dan bagaimana harga diverifikasi.
2. Salin `vendor/makefun-frontend.ts` apa adanya; verifikasi checksum terhadap kit.
3. Tulis `main.ts` di root; jalankan di Node 22 sampai bersih.
4. Jalankan `buildDossier` sekali pada skeleton kosong untuk memastikan tool bekerja dan format sesuai — mencegah kejutan di jam terakhir.
5. Mulai transkrip sesi agent **sebelum** menulis kode; pastikan system prompt ikut terekam.

### Fase 1 — Pengumpulan data (1,5–10 j) ← jalur kritis
6. Batch A (1,5–4,5 j): audio, smart-home, home — 11 offer.
7. Batch B (4,5–7,5 j): kitchen, fashion, toys — 11 offer.
8. Batch C (7,5–10 j): gaming, laptop, tv — 8 offer + 8 offer pembanding multi-toko.
9. Tulis langsung ke `app/data/offers.js` per batch (bukan catatan terpisah). Commit per batch.

### Fase 2 — Sinyal & sort (10–13 j)
10. `format.js` + `signals.js`. Uji 5 kasus: `new low`, `strong`, `routine` karena harga jalan, `routine` tanpa baseline, `low90` null.
11. `sort.js` + `search.js`. Uji query `sony`, `airpods`, `tv`, `kitchen`.
12. Skrip Node di luar `app/` untuk memastikan tidak ada `undefined`/`NaN` di data.

### Fase 3 — UI inti (13–20 j)
13. `index.html` + `style.css`: header, toolbar, grid, kartu. Desktop dulu sampai grid padat dan rapi.
14. `render.js`: kartu lengkap semua field wajib; cek satu kartu secara visual sebelum lanjut.
15. `filter.js` + `app.js`: sambungkan search, chip, sort, angka hasil, sinkron hash.
16. `router.js` + halaman detail dengan tabel perbandingan toko.

### Fase 4 — Pemantapan (20–24 j)
17. Breakpoint 640px: satu kolom, toolbar menumpuk, chip scroll horizontal. Uji di 360/390/768/1280.
18. Empty state jujur + tombol reset filter.
19. Aksesibilitas dasar: `label`, `aria-pressed` pada chip, fokus terlihat, kontras ≥ 4.5:1.
20. Footer metode: definisi tiga sinyal, cara `median90` diukur, kapan data terakhir diperbarui.

### Fase 5 — Screenshot (24–27 j)
21. Ambil 4 screenshot sesuai §7; optimasi; cek dimensi dan ukuran tiap file.
22. Bandingkan screenshot dengan situs: angka, jumlah hasil, dan badge harus identik. Screenshot yang tidak cocok dengan build = risiko diskualifikasi.

### Fase 6 — Gate lokal & submit pertama (27–29 j)
23. Jalankan checklist gate sampai semua hijau.
24. Regenerate `dossier.json`, `cmp` dengan file di repo → identik.
25. Submit versi valid ini untuk mengunci entry yang sah.

### Fase 7 — Tidur (29–35 j)
26. Berhenti 6 jam. Kelelahan di sini menghasilkan typo yang menggugurkan gate.

### Fase 8 — Refresh data & polish (35–39 j)
27. Buka ulang semua URL; perbarui harga dan `checkedAt`; ganti deal yang sudah mati (jangan dibiarkan).
28. Perbaiki dua kelemahan terbesar dari melihat screenshot sendiri (biasanya hierarki harga kurang tegas atau chip filter terlalu kecil).
29. Ambil ulang screenshot bila UI berubah. Submit kedua.

### Fase 9 — Final (39–41 j)
30. Jalankan ulang seluruh checklist dari nol, bukan dari ingatan.
31. Pastikan `checkedAt` terbaru ≤ 12 jam sebelum deadline.
32. Submit final, sisakan ≥ 1,5 jam buffer. Jangan submit di 10 menit terakhir.

### Checklist gate lokal (semua harus lulus)

| # | Cek | Cara |
|---|---|---|
| 1 | Entri `app/` | `find app -mindepth 1 \| wc -l` → ≤ 993 |
| 2 | Ukuran `app/` | `du -sb app` → ≤ 16 MiB |
| 3 | `index.html` | `stat -c%s app/index.html` → ≤ 1 MiB |
| 4 | Resource eksternal | grep `src=`, `url(`, `@import`, `<link`, `fetch(`, `XMLHttpRequest` → tidak ada host eksternal. `href` ke toko tetap ada. |
| 5 | Semua JS parse | `for f in $(find app -name '*.js'); do node --check "$f"; done` |
| 6 | Offline penuh | Static server + network dimatikan di DevTools → grid, filter, sort, detail tetap jalan |
| 7 | Field wajib | Skrip Node: tiap offer punya `productId, storeId, url, price, listPrice, checkedAt, sourceUrl`; tidak ada `null` di field wajib |
| 8 | Link toko | Tiap `url` dibuka manual minimal sekali, mengarah ke produk yang benar |
| 9 | Screenshot | 3–4 file, nama ASCII, sisi pendek ≥ 360, sisi panjang ≤ 1280, tiap file ≤ 256 KiB |
| 10 | Dossier | Regenerate via `buildDossier`, `cmp` → identik |
| 11 | Vendor | Checksum `vendor/makefun-frontend.ts` sama dengan kit |
| 12 | `main.ts` | Jalan bersih di Node 22 |
| 13 | Transkrip | ≥ 5 assistant turn, ≥ 30% baris kode authored di transkrip, di dalam window kompetisi, system prompt terunggah |
| 14 | Repo | Publik, dibuat setelah kompetisi dibuka, lisensi OSI terdeteksi |

### Pembagian waktu

| Fase | Jam | Kumulatif |
|---|---|---|
| 0 Fondasi | 1,5 | 1,5 |
| 1 Data | 8,5 | 10 |
| 2 Sinyal & sort | 3 | 13 |
| 3 UI inti | 7 | 20 |
| 4 Pemantapan | 4 | 24 |
| 5 Screenshot | 3 | 27 |
| 6 Gate + submit 1 | 2 | 29 |
| 7 Tidur | 6 | 35 |
| 8 Refresh + polish | 4 | 39 |
| 9 Final | 2 | 41 |

Buffer 1 jam sudah termasuk di Fase 9. Kalau Fase 1 melebar melewati 10 jam, **potong jumlah offer, bukan kualitas verifikasi**.

---

## 9. Definisi selesai

- [ ] 30 produk / ±42 offer, semua harga dicek ke halaman toko, semua `checkedAt` ≤ 12 jam sebelum deadline.
- [ ] Tiap offer punya `sourceUrl`; tiap `url` sudah dibuka manual dan mengarah ke produk yang benar.
- [ ] Grid default menampilkan ≥ 10 kartu lengkap di 1280×800 tanpa satu pun field kosong.
- [ ] Search, 3 dimensi filter, dan 6 opsi sort bekerja; facet count akurat; state tersimpan di hash.
- [ ] Tabel perbandingan antar toko tampil untuk 8 produk multi-toko.
- [ ] Situs berfungsi penuh dengan network dimatikan.
- [ ] 14 item checklist gate lulus.
- [ ] 4 screenshot valid secara dimensi dan ukuran, isinya cocok dengan build yang di-submit.
- [ ] Repo publik + lisensi OSI + `main.ts` + vendor utuh + transkrip dengan system prompt terunggah.
- [ ] Submit final dilakukan ≥ 1,5 jam sebelum deadline.
