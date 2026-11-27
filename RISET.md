# RISET — make.fun "Build the best real Black Friday deal finder"

Slug: `black-friday-deal-finder-01` · Akun: @auroranightseeu · Deadline: Minggu 29 Nov 2026, 07:42 WIB
Hadiah: $250 total, 20 tempat (1: $50, 2: $35, 3: $25, 4–10: $10, 11–20: $7)

---

## 1. Ringkasan kompetisi dan apa yang membuat entry menang

Yang dinilai bukan "situs keren", tapi **deal finder yang terbukti bekerja**. Judge AI membandingkan dua situs sekaligus dari contact sheet screenshot + outline sumber (maks 1536 token), lalu peringkat dihitung dari win rate. Artinya: setiap keunggulan harus **terlihat dalam gambar** atau **terbaca dalam outline sumber**. Fitur yang hanya ada di kode tapi tidak tampak di screenshot praktis tidak menghasilkan poin.

Urutan bobot kriteria dan cara memenuhinya:

**1) Deal finder yang bekerja (paling berat).** Satu screenshot harus menunjukkan grid padat berisi 12–20 deal, dan setiap kartu memuat lengkap: nama produk, toko, harga diskon, harga normal (dicoret), persen diskon, link ke toko, dan jam dicek. Tidak boleh ada kartu kosong, gambar rusak, teks "Lorem", atau placeholder. Search dan filter harus **terlihat sedang aktif** di salah satu screenshot (chip filter menyala + hasil menyusut + jumlah hasil berubah).

**2) Deal asli dan tercek.** Nama produk spesifik (bukan "Headphones"), toko nyata, harga masuk akal untuk kategori itu, jam cek absolut, dan sumber harga per deal. Sinyal jujur: tidak semua deal boleh dicap "new low". Justru keberanian menulis "routine sale / harga list dinaikkan" pada sebagian deal adalah bukti bahwa sinyalnya benar-benar dihitung, bukan stempel.

**3) Kegunaan untuk shopper.** Deal terbaik harus muncul lebih dulu tanpa perlu klik (default sort = skor). Perbandingan produk sama antar toko dalam satu layar. Info untuk bertindak: link langsung ke halaman produk, kode promo bila ada, syarat (member only, while stocks last), kebijakan retur/price match toko.

**4) Kemudahan pakai dan tampilan.** Navigasi jelas, layout HP tidak pecah, tipografi terbaca pada skala screenshot, desain original — bukan template kartu generik abu-abu.

**5) Kecepatan dan struktur.** First load kecil (byte file dan gzip), tanpa framework, source dipecah per file dengan satu tugas jelas dan nama bermakna. Ini kriteria yang paling mudah dimenangkan secara konsisten dan paling sering diabaikan pesaing.

Kesimpulan strategis: menang bukan dari jumlah fitur, tapi dari **kerapatan informasi per piksel screenshot** + **kredibilitas data** + **source yang rapi dan kecil**. Tiga hal itu bisa dikerjakan dalam 42 jam.

---

## 2. Yang ditiru secara konsep (bukan copy kode/deal)

Konsep yang layak diadopsi dari cara kerja deal site sungguhan (Slickdeals, CamelCamelCamel, Honey, Keepa) — diambil polanya, bukan asetnya:

- **Pemisahan produk vs penawaran.** Satu produk punya banyak offer dari toko berbeda. Ini yang memungkinkan perbandingan antar toko, dan itu yang membedakan "daftar diskon" dari "deal finder".
- **Harga list tidak dipercaya.** Slickdeals/Keepa selalu membandingkan harga sekarang dengan **harga historis**, bukan dengan MSRP. Konsep "list price sering dinaikkan" → sinyal `routine`.
- **Tiga kelas sinyal, bukan satu.** `new low` (rekor terendah), `strong` (jauh di bawah median 60–90 hari), `routine` (diskon ada, tapi harga jalan sudah segitu lama). Ditambah bukti angka, bukan badge kosong.
- **Jam cek sebagai bagian dari data, bukan footer.** "Dicek 27 Nov 09:14 WIB" per deal, karena deal basi adalah kegagalan utama deal finder.
- **Skor gabungan sebagai default sort.** Bukan diskon % mentah (mudah dimanipulasi), tapi kombinasi diskon terhadap median historis + kelas sinyal + keandalan toko.
- **Filter bertingkat seperti toko:** kategori → toko → minimum diskon → jenis sinyal, dengan hitungan jumlah hasil di tiap chip (faceted count).

Yang **tidak** ditiru: kode starter, delapan deal starter, screenshot orang lain, dan struktur satu-file `data.js` milik starter.

---

## 3. Yang dibuat lebih bagus dari starter dan dari entry generik

**Desain.** Starter bergaya daftar polos dengan kartu teks. Entry generik biasanya jatuh ke grid kartu abu-abu dengan emoji sebagai ikon produk — terlihat seperti placeholder. Arah yang diambil: **editorial price-sheet**, bukan toko online. Ciri konkretnya:
- Header tipis dengan wordmark, tanggal update global, dan jumlah deal terverifikasi.
- Setiap kartu punya **blok harga besar** (harga sekarang dominan, harga normal dicoret kecil di atasnya) dan **strip sinyal berwarna** (hijau `NEW LOW`, biru `STRONG`, kuning `ROUTINE`) dengan angka bukti di dalam strip, mis. `lowest in 90d · $X on Oct 14`.
- Tanpa foto produk. Bukan karena malas: hotlink foto toko melanggar gate references, menyalin foto ke `app/` menambah ratusan KB dan berisiko di review manual. Diganti **monogram merek + ikon kategori SVG inline** yang konsisten. Ini justru terlihat sengaja dan orisinal, bukan rusak.
- Tipografi sistem (tanpa webfont), skala ketat, angka pakai `font-variant-numeric: tabular-nums` supaya kolom harga rata — detail kecil yang membuat screenshot terbaca rapi.

**Struktur file.** Starter: satu `data.js` + satu skrip. Yang dibangun: data dipisah per entitas (`products`, `offers`, `stores`), logika dipisah per tugas (`filter`, `sort`, `signals`, `format`, `render`, `app`). Outline sumber yang dibaca judge akan terlihat seperti proyek nyata: 10–12 file bernama jelas, masing-masing < 200 baris. Ini langsung menyentuh kriteria 5 dan tidak bisa dipalsukan di menit terakhir.

**First load.** Target nyata: HTML ≤ 6 KB, CSS ≤ 10 KB, total JS ≤ 45 KB mentah / ≤ 16 KB gzip, data ≤ 30 KB. Tanpa framework, tanpa polyfill, tanpa webfont, tanpa gambar raster. Semua render dari satu array di memori. Ini kira-kira 5–8× lebih kecil dari entry yang memakai React/Vite hasil scaffold.

**Screenshot.** Kebanyakan entry mengambil satu screenshot beranda penuh yang isinya 4 kartu raksasa. Rencana di sini: 4 gambar yang masing-masing membuktikan satu klaim berbeda (lihat §7) — kepadatan, filter aktif, kedalaman data di halaman detail, dan layout HP.

**Sinyal deal.** Starter tidak punya sinyal sama sekali. Entry generik biasanya menempel badge "HOT 🔥" tanpa dasar. Di sini sinyal punya **input yang bisa diaudit**: `median90`, `low90`, `low90Date`, `daysAtOrBelow`. Tiga kelas sinyal + kalimat bukti yang dihasilkan dari angka itu. Sebagian deal sengaja diberi label `routine` — justru itu yang membuat label `new low` lain terasa kredibel.

**Sorting.** Default: skor. Tersedia juga: diskon %, harga terendah, terbaru dicek, A–Z, dan **"penghematan absolut ($)"** — sort yang jarang ada di entry lain dan sangat berguna untuk pembeli barang mahal. Sort harus terlihat berubah di screenshot (mis. chip "Skor" aktif).

**Perbandingan antar toko.** Untuk produk yang dijual di ≥2 toko, kartu menampilkan badge `3 toko` dan halaman detail menampilkan tabel offer: toko, harga, selisih terhadap termurah, ongkir/retur, link. Ini kriteria 3 yang paling sulit ditiru cepat oleh pesaing, dan hanya butuh 3–4 produk multi-toko untuk terlihat meyakinkan.

---

## 4. Yang harus dihindari

Daftar ini bukan saran gaya, tapi daftar hal yang bisa membuat entry **bernilai 0** atau **didiskualifikasi di review manual**. Urut dari yang paling fatal.

### 4.1 Gate teknis — entry invalid = 0, tanpa hadiah

| Larangan | Batas / cara cek |
|---|---|
| Melebihi jumlah entri di `app/` | maks 993 entri (file + folder). 13–15 file aman. |
| Melebihi ukuran `app/` | maks 16 MiB total. Target aktual < 120 KB. |
| `index.html` kegemukan | maks 1 MiB. Jangan pernah menaruh base64 gambar/font di HTML. |
| Build step | `app/` harus jalan apa adanya. Tidak ada `npm run build`, tidak ada bundler, tidak ada TypeScript di `app/`, tidak ada file `.ts` yang perlu dikompilasi. |
| Referensi jaringan | Tidak boleh ada yang **dimuat** dari network: `src=` eksternal, `@import`, `url(http…)` di CSS, `<link rel="stylesheet" href="https://…">`, webfont CDN, `fetch()`, `XMLHttpRequest`, `new Image().src`, `<iframe>`, `<video>`, `<audio>` eksternal. Semua script, style, font, media = file di dalam `app/` atau data URI. |
| Salah paham soal link toko | `href` pada `<a>` ke halaman produk toko **wajib ada dan boleh** https — itu navigasi, bukan resource yang dimuat. Yang dilarang adalah resource. Jangan menghapus link toko karena salah membaca aturan ini. |
| Screenshot tidak valid | 3–4 file, PNG/JPEG, nama file ASCII tanpa spasi, sisi pendek ≥ 360 px, sisi panjang ≤ 1280 px, tiap file ≤ 256 KiB. |
| `dossier.json` tidak cocok | Harus **identik** dengan hasil `buildDossier`, maks 1,5 MiB. Jangan pernah mengedit dossier dengan tangan; selalu regenerate lewat tool dan bandingkan. |
| JS tidak parse | Setiap file JS harus lolos parse. Satu typo di file yang tidak pernah dipakai tetap menggugurkan. Cek semua file, bukan hanya yang di-load. |
| `main.ts` / vendor | `main.ts` di root, jalan di Node 22; `vendor/makefun-frontend.ts` disalin **tanpa diubah satu byte pun**. |
| Lisensi & repo | Lisensi OSI di repo publik milik akun sendiri, dibuat **setelah** kompetisi dibuka. Jangan fork repo lama. |
| Riwayat repo | Jangan commit data 2025 lalu diedit tanggalnya. Commit history yang menunjukkan data dikumpulkan 27–29 Nov 2026 justru menguntungkan saat review. |

### 4.2 Judge AI — hal yang langsung menurunkan win rate

- **Kartu kosong / gambar rusak / placeholder.** Satu kartu dengan `—` di kolom harga atau `undefined` merusak kesan "bekerja" untuk seluruh grid. Render harus menolak offer yang field wajibnya tidak lengkap (filter di level data, bukan CSS).
- **Filter yang terlihat mati.** Screenshot dengan chip filter menyala tapi jumlah hasil tidak berubah = bukti filter palsu. Pastikan angka hasil dan isi grid konsisten.
- **Semua deal berlabel "HOT"/"NEW LOW".** Sinyal yang seragam terbaca sebagai stempel. Minimal 25–35% offer harus `routine`, dan badge-nya harus disertai angka pembanding.
- **Harga tidak masuk akal.** Headphone $19 atau laptop $99 akan dibaca sebagai data karangan, bukan deal. Harga harus dalam rentang pasar nyata untuk model tersebut.
- **Jam cek tidak ada atau kabur.** "Recently" tidak diterima. Tulis absolut: `27 Nov 2026, 09:14 WIB`.
- **Tanpa sumber.** Tiap deal butuh sumber harga: halaman toko itu sendiri, atau halaman deal agregator + halaman toko sebagai verifikasi.
- **Teks yang ditujukan ke judge.** Tidak ada kata "judge", "evaluation", "this submission", "as an AI", tidak ada komentar meta di UI, tidak ada komentar kode bergaya "for the reviewer". Ini juga masuk alasan diskualifikasi di review manual.
- **Desain yang meniru toko besar.** Meniru layout Amazon/Best Buy membuat situs terbaca sebagai tiruan, bukan karya. Ambil arah editorial yang berbeda.
- **Grid terlalu longgar.** 4 kartu raksasa dalam satu viewport = sedikit deal di mata judge. Target 10–14 kartu terlihat pada 1280×800.

### 4.3 Finalist review manual (top 10, maks 60 menit)

Tim make.fun akan **membuka situs dan mengecek deal ke toko**. Yang membuat gugur:

- **Deal dibuat-buat.** Produk atau SKU yang tidak ada, atau harga yang tidak pernah ada di toko itu.
- **Deal basi.** Mencantumkan harga Black Friday 2025 sebagai harga 2026. Harga yang sudah berubah saat dicek ulang → refresh sebelum submit final.
- **Link mati atau salah produk.** Link ke beranda toko, link pencarian, atau link ke produk lain. Setiap URL harus halaman produk spesifik dan sudah dibuka minimal sekali.
- **Screenshot bukan render situs sendiri.** Jangan pakai mockup Figma, jangan pakai gambar dari starter, jangan pakai screenshot yang menampilkan data berbeda dari situs yang di-submit.
- **Copy.** Menyalin teks, layout, atau data dari entry lain atau dari starter.
- **Klaim berlebihan.** Menulis "lowest price ever" tanpa data pembanding. Lebih baik "lowest in 90 days (observed)" yang bisa dipertahankan.

### 4.4 Transcript gate

- Minimal **30% baris kode** harus authored oleh agent di dalam transkrip. Artinya: tulis kode lewat sesi agent, jangan mengunggah repo hasil paste dari luar. Jangan menambal dengan file generated yang tidak muncul di transkrip.
- Minimal **5 assistant turns**.
- Transkrip harus berada di dalam window kompetisi (27–29 Nov 2026).
- **System prompt wajib diunggah.** Entry yang system prompt-nya tidak diunggah ditolak — ini kegagalan administratif paling sepele dan paling sering terjadi. Unggah di submit pertama, jangan ditunda.

### 4.5 Kesalahan proses yang mahal

- Submit pertama di menit terakhir → kalau gate gagal, tidak ada waktu perbaikan. Submit versi valid lebih awal untuk "mengunci" sesuatu yang sah.
- Menghabiskan kuota submit (20/hari, 40 total) untuk iterasi kosmetik.
- Menyimpan data deal di satu file besar yang diedit manual berulang → rawan JSON rusak dan angka tidak sinkron antar file.
- Menunda pengumpulan data karena "UI dulu". Data adalah jalur kritis; UI bisa diperbaiki cepat, data tidak.

---

## 5. Struktur situs yang diusulkan

Prinsip: **satu file = satu tugas**, tanpa framework, tanpa build step, dan bisa dibuka lewat `file://` maupun static server. Karena `file://` memblokir ES module (CORS), semua script dimuat sebagai classic script berurutan yang menulis ke satu namespace `window.DF`.

### 5.1 Pohon file

```
app/
├── index.html               shell + markup statis (header, toolbar, grid, detail)
├── style.css                token warna, layout, kartu, chip, tabel, responsif
├── favicon.svg              ikon 1 KB, inline path, tanpa raster
├── data/
│   ├── stores.js            8–10 toko: id, nama, domain, kebijakan retur, price match
│   ├── products.js          ~30 produk: id, merek, nama, kategori, monogram, spesifikasi singkat
│   └── offers.js            ~42 penawaran: harga, list, median90, low90, checkedAt, sumber, kode, syarat
└── js/
    ├── format.js            mata uang, persen, tanggal WIB, "x jam lalu", escapeHtml
    ├── signals.js           klasifikasi new low / strong / routine + skor + kalimat bukti
    ├── search.js            tokenisasi, normalisasi, sinonim merek/kategori
    ├── filter.js            predikat filter + facet count + pembacaan state dari URL
    ├── sort.js              registry komparator
    ├── render.js            template kartu, chip, tabel offer, halaman detail
    ├── router.js            hash route: #/ , #/p/:productId , #/d/:offerId
    └── app.js               state, event wiring, sinkron URL, init
```

15 file, semuanya di bawah 200 baris. Tidak ada `node_modules`, tidak ada file generated.

### 5.2 Fungsi tiap file

**`index.html`** — kerangka saja: `<header>` (wordmark, tanggal update global, tiga angka statistik: jumlah deal, jumlah toko, jumlah `new low`), `<section class="toolbar">` (input search, select sort, grup chip kategori/toko/sinyal, baris "N deal"), `<main id="grid">` kosong, `<section id="detail">` tersembunyi, `<footer>` (metode: cara harga dicek, definisi tiap sinyal, tanggal data). Semua teks statis ada di sini supaya bisa dibaca judge di outline sumber tanpa menjalankan JS. ±5 KB.

**`style.css`** — design token di `:root` (satu warna aksen, tiga warna sinyal, skala tipografi 5 langkah, spacing 4px base). Grid pakai `grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))`. Breakpoint tunggal di 640px. Angka harga pakai `tabular-nums`. ±9 KB.

**`data/stores.js`** — array toko. Dipakai untuk nama tampilan, label domain di link, dan catatan kebijakan (retur 30 hari, price match 14 hari) yang muncul di halaman detail. Ini yang membuat "info untuk bertindak" bukan cuma link.

**`data/products.js`** — satu baris per produk. `category` dari himpunan tertutup: `audio, smart-home, home, kitchen, fashion, toys, gaming, laptop, tv`. `monogram` 1–2 huruf untuk blok visual kartu. `spec` satu frasa (mis. `over-ear ANC, 30h`) supaya kartu tidak kosong secara visual.

**`data/offers.js`** — inti data. Tiap objek: `id, productId, storeId, url, price, listPrice, median90, low90, low90Date, checkedAt (ISO+07:00), sourceUrl, code?, terms?, shipping?`. `price` dan `listPrice` dalam sen (integer) supaya tidak ada galat pembulatan. `median90`/`low90` adalah hasil observasi 90 hari dan **harus** dicatat saat build — kalau tidak tersedia, isi `null` dan sinyal otomatis jatuh ke `routine` dengan bukti "no 90-day baseline".

**`js/format.js`** — `money(cents)` → `$1,299.00`, `pct(x)`, `wib(iso)` → `27 Nov, 09:14 WIB`, `ago(iso)` → `3 jam lalu`, `esc(s)`. Semua render lewat `esc()` untuk mencegah data teks merusak markup.

**`js/signals.js`** — fungsi murni:
- `savings(offer)` = `listPrice - price`, `discount(offer)` = rasio.
- `classify(offer)`:
  - `new low` jika `price <= low90` (atau `low90` null tapi `price <= median90 * 0.85`);
  - `strong` jika `price <= median90 * 0.85` tapi di atas `low90`;
  - `routine` jika diskon terhadap `listPrice` ada tapi `price >= median90 * 0.95` — yaitu harga jalan sudah segitu.
- `evidence(offer)` menghasilkan satu kalimat dari angka, formatnya: `<harga> vs 90-day median <median>; lowest <low90> on <tanggal>`. Angka diisi dari data, tidak pernah ditulis tangan.
- `score(offer)` = `0.55 * normalizedDiscount + 0.30 * signalWeight + 0.15 * storeReliability`, dihitung sekali saat init dan disimpan sebagai field turunan. Semua angka transparan dan bisa dijelaskan di footer.

**`js/search.js`** — pecah query jadi token, lowercase, buang diakritik, cocokkan ke gabungan `brand + name + category + store name + spec`. Peta sinonim kecil: `headphone→headphones`, `earbud→airpods`, `tv→television`, `laptop→notebook`. Skor kecocokan: exact brand > prefix > substring, supaya "sony" menaruh Sony di atas.

**`js/filter.js`** — `applyFilters(offers, state)` menyusun predikat dari state (`q, cats[], stores[], signals[], minDiscount, maxPrice`) dan mengembalikan array. `facetCounts(offers, state, dimension)` menghitung jumlah hasil jika satu nilai ditambahkan — dipakai untuk angka kecil di samping tiap chip, sehingga filter terlihat hidup dan tidak pernah menawarkan kombinasi kosong.

**`js/sort.js`** — registry `{ score, discount, priceAsc, savings, recent, az }`, tiap entri komparator murni dengan tie-breaker stabil (id) supaya urutan tidak berkedip antar render.

**`js/render.js`** — `cardHTML(offer, product, store)`, `chipHTML(...)`, `detailHTML(product, offers, storeMap)`, `emptyHTML(state)`. Kartu berisi: monogram, merek, nama produk, spesifikasi, toko + domain, harga besar, list dicoret, `-32%`, strip sinyal dengan bukti, `Dicek 27 Nov 09:14`, `Bandingkan 3 toko` bila multi-offer, dan link `Buka di Walmart ↗`. Semua string dirakit dengan template literal + `esc()`.

**`js/router.js`** — hash route tiga tingkat. `#/` = daftar, `#/p/<productId>` = detail produk dengan tabel semua offer, `#/d/<offerId>` = detail satu penawaran. Query filter disimpan di hash (`#/?cat=audio&store=amazon&sort=discount`) sehingga state bisa di-refresh, di-share, dan **difoto tanpa risiko hilang**. `popstate`/`hashchange` menangani tombol back.

**`js/app.js`** — satu sumber state, `render()` tunggal yang idempoten: baca hash → filter → sort → render grid + angka hasil + chip aktif → render detail bila route detail. Input search di-debounce 80 ms. Event delegation di `#grid` untuk klik kartu. Init: gabung data, hitung skor, pasang listener, render pertama.

### 5.3 Cara search/filter/sorting bekerja tanpa network

1. Saat load, ketiga file data dieksekusi sebagai classic script dan menempel ke `window.DF`. Tidak ada I/O.
2. `app.js` membangun indeks: `Map<productId, product>`, `Map<storeId, store>`, dan array `offers` yang sudah diperkaya (`product`, `store`, `score`, `signal`, `evidence`). Sekali kerja, ~42 offer, selesai dalam < 5 ms.
3. Setiap interaksi mengubah `state` → ditulis ke `location.hash` (kecuali input teks, yang di-debounce) → `render()`.
4. `render()` menjalankan `applyFilters` → `sort` → `map(cardHTML).join('')` → satu kali `innerHTML` pada `#grid`. Tidak ada diffing, tidak ada reflow per kartu.
5. Facet count dihitung dari himpunan hasil sebelum filter dimensi itu diterapkan, jadi chip menampilkan angka yang benar.
6. Tidak ada `fetch`, tidak ada `localStorage` sebagai sumber kebenaran (hanya opsional untuk preferensi tema; situs harus tetap benar tanpa itu).
7. Konsekuensi penting: situs berfungsi penuh dengan network dimatikan. Ini juga cara verifikasi gate references — buka DevTools, matikan network, reload, semua harus tetap jalan.

### 5.4 Anggaran ukuran (target, bukan harapan)

| Bagian | Target |
|---|---|
| `index.html` | ≤ 6 KB |
| `style.css` | ≤ 10 KB |
| 3 file data | ≤ 30 KB total |
| 8 file JS | ≤ 40 KB total |
| `favicon.svg` | ≤ 1 KB |
| **Total `app/`** | **≤ 90 KB mentah, ≤ 25 KB gzip** |

Tanpa framework, tanpa webfont, tanpa satu pun gambar raster. Ini akan terlihat sangat kecil dibanding entry berbasis React di kriteria 5.

---

## 6. Daftar deal yang akan dicari dan dicek

30 produk, 8 kategori, 11 toko. Tanda † = kandidat multi-toko (produk sama dijual di 2–3 toko, dipakai untuk tabel perbandingan). **Tidak ada harga di sini dengan sengaja** — semua harga, `median90`, `low90`, URL, dan jam cek diisi saat BUILD dari halaman toko.

### Audio
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 1 | Sony WH-1000XM6 Wireless Noise Canceling Headphones † | Amazon | audio |
| 2 | Apple AirPods Pro 3 † | Best Buy | audio |
| 3 | Bose QuietComfort Ultra Headphones (2nd Gen) | Walmart | audio |
| 4 | Sonos Era 100 Smart Speaker | Best Buy | audio |

### Smart Home
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 5 | Ring Battery Doorbell Pro | Amazon | smart-home |
| 6 | Google Nest Learning Thermostat (4th Gen) | Best Buy | smart-home |
| 7 | Philips Hue White & Color Starter Kit (3 bulbs + Bridge) | Amazon | smart-home |
| 8 | Blink Outdoor 4 (3-camera system) | Amazon | smart-home |

### Home
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 9 | Shark Stratos Cordless Stick Vacuum (IZ862H) | Walmart | home |
| 10 | Levoit Core 300S Air Purifier | Amazon | home |
| 11 | Bissell Little Green Portable Carpet Cleaner | Walmart | home |

### Kitchen
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 12 | Instant Pot Duo Plus 6 qt † | Amazon | kitchen |
| 13 | KitchenAid Artisan Series 5 qt Stand Mixer † | Target | kitchen |
| 14 | Vitamix 5200 Blender | Amazon | kitchen |
| 15 | Nespresso Vertuo Next Coffee Machine | Target | kitchen |

### Fashion
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 16 | Levi's 501 Original Fit Jeans | Target | fashion |
| 17 | Adidas Samba OG | Amazon | fashion |
| 18 | Uniqlo Ultra Light Down Jacket | Uniqlo | fashion |
| 19 | Coach Tabby Shoulder Bag 26 | Coach | fashion |

### Toys
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 20 | LEGO Icons Orchid 10311 | Target | toys |
| 21 | Barbie Dreamhouse | Walmart | toys |
| 22 | Squishmallows 16-inch Plush | Target | toys |

### Gaming
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 23 | PlayStation 5 Slim (Disc Drive) † | Walmart | gaming |
| 24 | Xbox Series X 1TB | Best Buy | gaming |
| 25 | Nintendo Switch 2 | Target | gaming |
| 26 | DualSense Wireless Controller | Amazon | gaming |

### Laptop / Computing
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 27 | Apple MacBook Air 13-inch (M4) † | Best Buy | laptop |
| 28 | ASUS ROG Zephyrus G14 | Best Buy | laptop |
| 29 | Apple iPad (A16, 11th Gen) | Amazon | laptop |

### TV
| # | Produk | Toko utama | Kategori |
|---|---|---|---|
| 30 | LG 55-inch C5 OLED evo † | Best Buy | tv |

**Rencana offer:** 30 produk + 8 produk multi-toko dengan 2–3 offer tambahan → **±42 offer**. Itu cukup untuk grid padat di screenshot tanpa membuat data terlalu besar.

**Cara mengisi tiap offer saat BUILD (urutan wajib):**
1. Buka halaman produk di toko → catat URL final (setelah redirect), harga sekarang, harga list yang ditampilkan toko.
2. Cek harga historis (Keepa/CamelCamelCamel untuk Amazon, atau riwayat harga lain untuk toko non-Amazon) → isi `median90`, `low90`, `low90Date`. Kalau tidak ada data historis, isi `null` dan biarkan sinyal jatuh ke `routine` dengan bukti eksplisit.
3. Catat `checkedAt` dengan zona `+07:00` pada saat harga benar-benar terlihat.
4. Catat `sourceUrl`: halaman toko, atau halaman deal agregator yang mengarah ke halaman toko itu.
5. Isi `code`/`terms` hanya jika benar-benar tertulis di halaman toko (mis. `member only`, `while supplies last`, `price match excluded`).
6. Buka link sekali lagi di jendela incognito untuk memastikan tidak ada login wall atau regional block.

**Aturan penggantian:** kalau suatu model sudah tidak dijual pada Nov 2026 (digantikan generasi baru), ganti ke model penggantinya di toko yang sama dan catat di commit message. Jangan mempertahankan nama model lama dengan harga model baru.

---

## 7. Rencana screenshot

Empat gambar, masing-masing membuktikan satu klaim berbeda. Semua diambil dari render situs sendiri lewat headless Chromium (`--force-device-scale-factor=1`, `--hide-scrollbars`), lalu dioptimasi.

| File | Ukuran | Isi | Klaim yang dibuktikan |
|---|---|---|---|
| `shot-1-desktop-grid.png` | 1280×800 | Beranda, sort = Skor, tanpa filter. Header dengan 3 angka statistik, ±12 kartu terlihat, campuran badge hijau/biru/kuning. | Kepadatan + kelengkapan field + sinyal beragam dalam satu layar. |
| `shot-2-desktop-filtered.png` | 1280×800 | Search `sony` + chip `Audio` + chip `Amazon` + `min 20%` menyala; baris hasil menunjukkan angka yang menyusut; satu kartu menampilkan `Bandingkan 3 toko`. | Search, filter, facet count, dan sorting benar-benar bekerja. |
| `shot-3-detail.png` | 1280×1080 | Halaman detail produk: blok harga besar, strip sinyal dengan bukti angka, tabel perbandingan 3 toko (harga, selisih, retur, link), syarat, `Dicek … WIB`, sumber. | Kedalaman data + kredibilitas sinyal + kegunaan untuk bertindak. |
| `shot-4-mobile.png` | 390×844 | Tampilan HP: header ringkas, search full width, chip bisa di-scroll horizontal, dua kartu penuh dengan harga dan badge terbaca. | Layout HP tidak pecah, tipografi tetap terbaca. |

**Kendala ukuran:** 1280×800 PNG dari layar penuh teks biasanya 120–260 KB. Kalau melewati 256 KiB: (a) `pngquant --quality=70-90`, atau (b) ekspor JPEG kualitas 82 — teks masih tajam pada skala itu. Verifikasi ulang dimensi dan ukuran setelah optimasi, karena resize tidak boleh mengubah rasio.

**Yang harus dipastikan ada di dalam frame:** jam cek per deal, harga normal dicoret, persen diskon, nama toko, dan link terlihat. Jangan memotong kartu di tengah sehingga kolom harga hilang. Jangan menyertakan kursor, tooltip, atau teks yang menyapa pembaca.

---

## 8. Langkah BUILD berikutnya (sisa ±41 jam)

Asumsi mulai Jumat 27 Nov sore WIB, deadline Minggu 29 Nov 07:42 WIB. Jam di bawah relatif terhadap mulai.

### Fase 0 — Fondasi & bukti kepatuhan (0–1,5 jam)
1. Buat repo publik baru atas nama akun sendiri (bukan fork), inisialisasi dengan lisensi OSI (MIT) dan README satu paragraf yang menjelaskan apa situsnya dan bagaimana harga diverifikasi.
2. Salin `vendor/makefun-frontend.ts` apa adanya, verifikasi dengan checksum terhadap kit.
3. Tulis `main.ts` di root, jalankan di Node 22 sampai bersih.
4. Jalankan `buildDossier` sekali pada skeleton kosong untuk memastikan tool-nya bekerja dan format `dossier.json` sesuai. Ini mencegah kejutan di jam terakhir.
5. Mulai transkrip sesi agent **sekarang**, sebelum menulis kode, dan pastikan system prompt ikut terekam.

### Fase 1 — Pengumpulan data (1,5–10 jam) ← jalur kritis
6. Batch A (1,5–4,5 j): audio, smart home, home (11 offer). Buka toko, catat harga/URL/waktu, cek historis.
7. Batch B (4,5–7,5 j): kitchen, fashion, toys (11 offer).
8. Batch C (7,5–10 j): gaming, laptop, tv (8 offer) + 8 offer pembanding multi-toko.
9. Tulis langsung ke `app/data/offers.js` per batch (bukan di catatan terpisah lalu dipindah) supaya tidak ada data hilang. Commit per batch.
10. Timebox keras: kalau satu produk butuh >12 menit, tandai `skip` dan lanjut. Lebih baik 30 offer solid daripada 42 offer setengah jadi.

### Fase 2 — Logika data & sinyal (10–13 jam)
11. Tulis `format.js` dan `signals.js`. Uji manual 5 offer dengan angka berbeda: satu `new low`, satu `strong`, satu `routine` karena harga jalan, satu `routine` karena tanpa baseline, satu kasus `low90` null.
12. Tulis `sort.js` dan `search.js`. Uji: query `sony`, `airpods`, `tv`, `kitchen` mengembalikan hasil yang masuk akal.
13. Verifikasi tidak ada `undefined`/`NaN` di output dengan skrip cepat di Node yang mengimpor file data (bukan bagian dari `app/`).

### Fase 3 — UI inti (13–20 jam)
14. `index.html` + `style.css`: header, toolbar, grid, kartu. Kerjakan desktop dulu sampai grid padat dan rapi.
15. `render.js`: kartu lengkap dengan semua field wajib. Cek satu kartu secara visual sebelum melanjutkan.
16. `filter.js` + `app.js`: sambungkan search, chip, sort, angka hasil, sinkron hash.
17. `router.js` + halaman detail dengan tabel perbandingan toko.

### Fase 4 — Pemantapan (20–24 jam)
18. Breakpoint 640px: satu kolom kartu, toolbar menumpuk, chip scroll horizontal. Uji di lebar 360, 390, 768, 1280.
19. Empty state yang jujur ("Tidak ada deal yang cocok — longgarkan filter"), tombol reset filter.
20. Aksesibilitas dasar: `label` untuk input, `aria-pressed` pada chip, fokus terlihat, kontras teks ≥ 4.5:1.
21. Footer metode: definisi tiga sinyal, cara `median90` diukur, kapan data terakhir diperbarui.

### Fase 5 — Screenshot (24–27 jam)
22. Ambil 4 screenshot sesuai §7. Optimasi, cek dimensi dan ukuran tiap file.
23. Bandingkan screenshot dengan situs: pastikan angka, jumlah hasil, dan badge identik. Screenshot yang tidak cocok dengan build = risiko diskualifikasi.

### Fase 6 — Verifikasi gate lokal & submit pertama (27–29 jam)
24. Jalankan checklist gate (di bawah) sampai semua hijau.
25. Regenerate `dossier.json`, diff terhadap file di repo, pastikan identik byte-per-byte.
26. Submit versi valid ini. Tujuannya mengunci entry yang sah, bukan menang.

### Fase 7 — Tidur (29–35 jam)
27. Berhenti 6 jam. Kelelahan di fase ini menghasilkan typo yang menggugurkan gate.

### Fase 8 — Penyegaran data & polish (35–39 jam)
28. Buka ulang semua URL. Perbarui harga yang berubah, perbarui `checkedAt`. Deal yang sudah mati diganti, bukan dibiarkan.
29. Perbaiki dua kelemahan terbesar dari hasil melihat screenshot sendiri (biasanya: hierarki harga kurang tegas, atau chip filter terlalu kecil).
30. Ambil ulang screenshot bila UI berubah. Submit kedua.

### Fase 9 — Final (39–41 jam)
31. Jalankan ulang seluruh checklist gate dari nol (bukan dari ingatan).
32. Pastikan `checkedAt` terbaru ≤ 12 jam sebelum deadline.
33. Submit final. Sisakan minimal 1,5 jam buffer; jangan submit di 10 menit terakhir.

### Checklist gate lokal (jalankan berurutan, semua harus lulus)

| # | Cek | Perintah / cara |
|---|---|---|
| 1 | Jumlah entri `app/` | `find app -mindepth 1 \| wc -l` → ≤ 993 |
| 2 | Ukuran `app/` | `du -sb app` → ≤ 16 MiB |
| 3 | Ukuran `index.html` | `stat -c%s app/index.html` → ≤ 1 MiB |
| 4 | Resource eksternal | grep `src=`, `url(`, `@import`, `<link`, `fetch(`, `XMLHttpRequest` di `app/` → tidak ada host eksternal. `href` pada `<a>` ke toko tetap ada dan memang harus ada. |
| 5 | Semua JS parse | `for f in $(find app -name '*.js'); do node --check "$f"; done` |
| 6 | Offline penuh | Buka `app/index.html` lewat static server, matikan network di DevTools, reload → grid, filter, sort, detail tetap bekerja |
| 7 | Field wajib | Skrip Node: setiap offer punya `productId`, `storeId`, `url`, `price`, `listPrice`, `checkedAt`, `sourceUrl`; tidak ada `null` pada field wajib |
| 8 | Link toko | Setiap `url` dibuka manual minimal sekali, mengarah ke halaman produk yang benar |
| 9 | Screenshot | 3–4 file, nama ASCII, sisi pendek ≥ 360, sisi panjang ≤ 1280, tiap file ≤ 256 KiB |
| 10 | Dossier | Regenerate via `buildDossier`, `cmp` dengan `dossier.json` → identik |
| 11 | Vendor | Checksum `vendor/makefun-frontend.ts` sama dengan kit asli |
| 12 | `main.ts` | Jalan bersih di Node 22 |
| 13 | Transkrip | ≥ 5 assistant turn, ≥ 30% baris kode authored di transkrip, di dalam window kompetisi, system prompt terunggah |
| 14 | Repo | Publik, dibuat setelah kompetisi dibuka, lisensi OSI terdeteksi GitHub |

### Pembagian waktu ringkas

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

Buffer 1 jam sudah termasuk di dalam Fase 9. Kalau Fase 1 melebar lebih dari 10 jam, potong jumlah offer (bukan kualitas verifikasi) dan lanjut — data 30 offer terverifikasi lebih kuat daripada 42 offer yang harganya tidak yakin.

---

## Addendum vision — 27 Nov 2026

Ditambahkan setelah membaca `VISION.md`. Bagian ini mencatat hasil pencarian bukti visual dan dampaknya, tanpa mengubah struktur riset di atas.

### Yang dicoba untuk mencari screenshot entry musuh — hasil 0

Enam jalur dicoba pada 27 Nov 2026 ~14:10 WIB, tidak satu pun menghasilkan screenshot entry pesaing:

| Jalur | Hasil |
|---|---|
| Halaman bounty make.fun (teks + Images) | Hanya brief, escrow, rewards, requirements. Tidak ada Feed, daftar entry, leaderboard, atau gambar. |
| CLI kit `rounds black-friday-deal-finder-01` | "0 of 3 interim rounds judged"; round 1 baru jalan 27 Nov 12:42 UTC (19:42 WIB). |
| RULES.txt kit v59 | Blind round: tidak ada rank/score live sampai hasil keluar; screenshot entry baru tampil di Feed setelah dinilai; board hanya 5 entry di atas + 5 di bawah entry sendiri. |
| makefun.gg | Landing page saja; top 10 baru muncul bila ada yang memegang tempat. |
| Pencarian web | Tidak relevan (deal Black Friday umum, make4fun.com domain lain, MCP server). |
| Live browser cloud | Tidak tersedia untuk sesi ini; belum ditempuh. Perkiraan hasil sama. |

Kesimpulan: **belum ada screenshot musuh yang bisa dibaca di mana pun**, karena memang belum ada round penjurian yang berjalan. Ini bukan kegagalan pencarian. Data musuh baru mungkin tersedia setelah round 1 keluar (27 Nov 19:42 WIB) dan setelah entry pertama kami dinilai. Karena itu rencana tidak boleh bergantung pada asumsi tentang entry pesaing.

### Yang terlihat di 3 screenshot starter (bukan entry musuh)

- `starter-1-deals.jpg` (daftar, 1280×800): 8 baris tabel teks polos, semua muat satu viewport. Per baris: nama produk (link hijau), toko, harga diskon + list dicoret, persen. **Tidak ada** jam cek, kategori, badge/sinyal, thumbnail, jumlah hasil, filter, atau sort; hanya satu kotak search. Tidak ada hierarki visual. Kolom toko sempit ("Kate Spade / Outlet" terpotong dua baris). Footer mengklaim menyertakan jam cek padahal tidak tampil.
- `starter-2-deal.jpg` (detail, 1280×800): definition list dua kolom; ±55–60% bawah halaman kosong. Toko, kategori, harga, jam cek **dalam UTC**, sumber "Read in: Yahoo Shopping, Black Friday deals live blog", satu link toko. Tanpa perbandingan toko, harga historis, kode/syarat, retur, atau sinyal.
- `starter-3-deal-phone.jpg` (detail, 390×844): tidak ada overflow horizontal, tapi tanpa adaptasi HP. Judul membungkus buruk ("3" sendirian di baris ketiga), "Read in" membungkus dua baris, sisa halaman kosong. Kelemahan data sama.

Satu-satunya "sinyal" di starter adalah persen terhadap harga normal, tanpa pembanding historis.

### Dampaknya pada rencana

- Benchmark bergeser dari "kalahkan entry pesaing" (tidak ada datanya) ke "jauh di atas starter + penuhi kriteria juri". Starter dipakai sebagai lantai yang harus dilewati, bukan target.
- Enam kelemahan starter dijadikan pasangan eksplisit di RENCANA §2–§3: jam cek per kartu dalam WIB, sinyal berbukti angka, filter/sort ber-facet count, tabel perbandingan toko, detail yang terisi, `sourceUrl` ke halaman toko.
- Tambahan larangan di §4.2: jangan meniru pola starter (jam cek hanya di detail/UTC, sumber live blog, halaman detail setengah kosong, daftar teks polos tanpa sinyal).
- Verifikasi tetap seperti semula: setelah submit pertama dan round 1 keluar, cek board untuk 5 entry di atas dan 5 di bawah; kalau ada kelemahan pola yang terlihat, perbaiki di Fase 8 tanpa mengubah daftar 30 produk.


